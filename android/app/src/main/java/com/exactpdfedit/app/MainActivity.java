package com.exactpdfedit.app;

import android.app.AlertDialog;
import android.app.DownloadManager;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.res.AssetManager;
import android.database.Cursor;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.provider.OpenableColumns;
import android.util.Base64;
import android.view.ViewGroup;
import android.webkit.JsResult;
import android.webkit.MimeTypeMap;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import androidx.activity.ComponentActivity;
import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.core.content.FileProvider;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.JavaScriptReplyProxy;
import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;

import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Shows the ExactPDFEdit editor, which is packed inside the app (assets/www), in a web view.
 * The pages are answered from the app under the site's own address, so nothing is fetched from the
 * website and accounts (Supabase) work as they do there. Files go in and out through Android.
 */
public class MainActivity extends ComponentActivity {
    private static final String HOST = "www.exactpdfedit.com";
    private static final String ORIGIN = "https://" + HOST;
    private static final Set<String> APP_PAGES = Set.of("/editor", "/account", "/files", "/privacy", "/terms", "/licenses", "/imprint");
    /** The editor's styles use CSS light-dark(), which the web view has from this version on. */
    private static final int MIN_WEBVIEW = 123;

    private static final class Shared {
        final File file; final String name, type;
        Shared(File file, String name, String type) { this.file = file; this.name = name; this.type = type; }
    }
    /** A file the page is handing over, piece by piece. */
    private static final class Outgoing {
        final File file; final String name, type;
        Outgoing(File file, String name, String type) { this.file = file; this.name = name; this.type = type; }
    }

    private final ExecutorService io = Executors.newSingleThreadExecutor();
    private final Map<String, Outgoing> outgoing = new HashMap<>(); // used on the io thread only
    private FrameLayout root;
    private WebView web;
    private Shared incoming; // guarded by this
    private ValueCallback<Uri[]> fileCallback;
    private Outgoing saveAs;          // Android 9 and older: waiting for the person to pick a place
    private Reply saveAsReply;
    private long lastCrash;

    private final ActivityResultLauncher<Intent> pickFiles = registerForActivityResult(
            new ActivityResultContracts.StartActivityForResult(), r -> {
                ValueCallback<Uri[]> cb = fileCallback;
                fileCallback = null;
                if (cb == null) return;
                List<Uri> uris = new ArrayList<>();
                Intent d = r.getData();
                if (r.getResultCode() == RESULT_OK && d != null) {
                    if (d.getClipData() != null) for (int i = 0; i < d.getClipData().getItemCount(); i++) uris.add(d.getClipData().getItemAt(i).getUri());
                    else if (d.getData() != null) uris.add(d.getData());
                }
                cb.onReceiveValue(uris.isEmpty() ? null : uris.toArray(new Uri[0]));
            });

    private final ActivityResultLauncher<Intent> pickSavePlace = registerForActivityResult(
            new ActivityResultContracts.StartActivityForResult(), r -> {
                Outgoing o = saveAs; Reply reply = saveAsReply;
                saveAs = null; saveAsReply = null;
                if (o == null || reply == null) return;
                Uri to = r.getResultCode() == RESULT_OK && r.getData() != null ? r.getData().getData() : null;
                if (to == null) { reply.ok(json("cancelled", true)); return; }
                io.execute(() -> {
                    try {
                        copyTo(o.file, to);
                        reply.ok(json("uri", to.toString(), "name", o.name, "type", o.type, "downloads", false));
                    } catch (Exception e) { reply.fail(e); }
                });
            });

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        if (Build.VERSION.SDK_INT >= 29) getWindow().setNavigationBarContrastEnforced(false); // no grey strip behind the buttons
        root = new FrameLayout(this);
        setContentView(root);
        ViewCompat.setOnApplyWindowInsetsListener(root, (v, in) -> {
            Insets b = in.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout() | WindowInsetsCompat.Type.ime());
            v.setPadding(b.left, b.top, b.right, b.bottom);
            return WindowInsetsCompat.CONSUMED;
        });
        setLight(false);
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override public void handleOnBackPressed() { back(); }
        });
        if (!webViewIsRecent()) return;
        makeWebView();
        if (state == null) {
            io.execute(() -> { clear(new File(getCacheDir(), "out")); clear(new File(getCacheDir(), "in")); });
            take(getIntent());
        }
        web.loadUrl(ORIGIN + "/editor");
    }

    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        take(intent);
    }

    @Override protected void onDestroy() {
        if (web != null) { root.removeView(web); web.destroy(); web = null; }
        io.shutdown();
        super.onDestroy();
    }

    // ---------- web view ----------

    private boolean webViewIsRecent() {
        PackageInfo p = WebViewCompat.getCurrentWebViewPackage(this);
        int major = 0;
        try { if (p != null && p.versionName != null) major = Integer.parseInt(p.versionName.split("\\.")[0]); } catch (NumberFormatException ignored) { }
        if (major >= MIN_WEBVIEW && WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) return true;
        String pkg = p != null ? p.packageName : "com.google.android.webview";
        new AlertDialog.Builder(this).setMessage(R.string.old_webview).setCancelable(false)
                .setPositiveButton(R.string.update, (d, w) -> { open(new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=" + pkg))); finish(); })
                .setNegativeButton(android.R.string.cancel, (d, w) -> finish()).show();
        return false;
    }

    private void makeWebView() {
        web = new WebView(this);
        web.setBackgroundColor(Color.TRANSPARENT);
        root.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100); // the editor measures its own layout; large system text would break it
        WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0);
        WebViewCompat.addWebMessageListener(web, "EPENative", Collections.singleton(ORIGIN),
                (view, message, origin, mainFrame, reply) -> { if (mainFrame && message.getData() != null) onPageMessage(message.getData(), reply); });
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new Chrome());
    }

    private final class Client extends WebViewClient {
        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest q) {
            Uri u = q.getUrl();
            if (!HOST.equals(u.getHost())) return null; // accounts: goes to Supabase
            String path = u.getPath() == null ? "/" : u.getPath();
            if (path.equals("/__native/incoming")) return incomingResponse();
            if (APP_PAGES.contains(path)) path += ".html";
            return asset(path.substring(1));
        }

        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest q) {
            if (!q.isForMainFrame()) return false;
            Uri u = q.getUrl();
            if (HOST.equals(u.getHost())) {
                String path = u.getPath() == null ? "/" : u.getPath();
                if (path.endsWith(".html")) path = path.substring(0, path.length() - 5);
                if (APP_PAGES.contains(path)) return false;
                if (path.matches("/(index|(ar|tr|de|es|fr)/?)?")) { v.loadUrl(ORIGIN + "/editor"); return true; } // the app's home is the editor
            } else if (u.getHost() != null && u.getHost().endsWith(".supabase.co") && u.getQueryParameter("download") != null && Build.VERSION.SDK_INT >= 29) {
                download(u);
                return true;
            }
            open(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE));
            return true;
        }

        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            // The page ran out of memory. Start it again; the editor offers to continue the last file.
            root.removeView(v);
            v.destroy();
            web = null;
            long now = android.os.SystemClock.elapsedRealtime();
            boolean again = lastCrash != 0 && now - lastCrash < 30000; // don't restart over and over
            lastCrash = now;
            if (again) {
                new AlertDialog.Builder(MainActivity.this).setMessage(R.string.crashed).setCancelable(false)
                        .setPositiveButton(android.R.string.ok, (x, w) -> finish()).show();
                return true;
            }
            makeWebView();
            web.loadUrl(ORIGIN + "/editor");
            return true;
        }
    }

    private final class Chrome extends WebChromeClient {
        @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
            if (fileCallback != null) fileCallback.onReceiveValue(null);
            fileCallback = cb;
            List<String> types = new ArrayList<>();
            for (String group : p.getAcceptTypes()) for (String a : group.split(",")) {
                a = a.trim();
                String t = a.startsWith(".") ? MimeTypeMap.getSingleton().getMimeTypeFromExtension(a.substring(1).toLowerCase(Locale.ROOT)) : a;
                if (t != null && t.contains("/") && !types.contains(t)) types.add(t);
            }
            Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType(types.size() == 1 ? types.get(0) : "*/*")
                    .putExtra(Intent.EXTRA_ALLOW_MULTIPLE, p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
            if (types.size() > 1) i.putExtra(Intent.EXTRA_MIME_TYPES, types.toArray(new String[0]));
            try { pickFiles.launch(i); } catch (ActivityNotFoundException e) { fileCallback = null; return false; }
            return true;
        }

        @Override public boolean onJsConfirm(WebView v, String url, String message, JsResult r) { return ask(message, android.R.string.ok, r); }
        @Override public boolean onJsBeforeUnload(WebView v, String url, String message, JsResult r) { return ask(getString(R.string.leave), R.string.leave_yes, r); }

        private boolean ask(String message, int yes, JsResult r) {
            if (isFinishing()) { r.cancel(); return true; }
            new AlertDialog.Builder(MainActivity.this).setMessage(message)
                    .setPositiveButton(yes, (d, w) -> r.confirm())
                    .setNegativeButton(android.R.string.cancel, (d, w) -> r.cancel())
                    .setOnCancelListener(d -> r.cancel()).show();
            return true;
        }
    }

    /** A file packed in the app. Never falls through to the internet. */
    private WebResourceResponse asset(String path) {
        InputStream in = null;
        if (!path.contains("..")) {
            try { in = getAssets().open("www/" + path + (path.endsWith(".gz") ? ".bin" : ""), AssetManager.ACCESS_STREAMING); } catch (IOException ignored) { }
        }
        if (in == null) return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new HashMap<>(), new ByteArrayInputStream(new byte[0]));
        String ext = path.substring(path.lastIndexOf('.') + 1), type, enc = null;
        switch (ext) {
            case "html": type = "text/html"; enc = "utf-8"; break;
            case "js": case "mjs": type = "text/javascript"; enc = "utf-8"; break;
            case "css": type = "text/css"; enc = "utf-8"; break;
            case "json": type = "application/json"; enc = "utf-8"; break;
            case "svg": type = "image/svg+xml"; enc = "utf-8"; break;
            case "wasm": type = "application/wasm"; break;
            case "png": type = "image/png"; break;
            case "ico": type = "image/x-icon"; break;
            case "ttf": type = "font/ttf"; break;
            case "woff2": type = "font/woff2"; break;
            case "pdf": type = "application/pdf"; break;
            default: type = "application/octet-stream";
        }
        Map<String, String> h = new HashMap<>();
        h.put("Cache-Control", "no-store"); // already on the phone; an app update must show at once
        return new WebResourceResponse(type, enc, 200, "OK", h, in);
    }

    private void setLight(boolean light) {
        int c = light ? Color.WHITE : 0xFF26282B; // the editor's toolbar colour
        root.setBackgroundColor(c);
        WindowInsetsControllerCompat w = WindowCompat.getInsetsController(getWindow(), root);
        w.setAppearanceLightStatusBars(light);
        w.setAppearanceLightNavigationBars(light);
    }

    private void back() {
        if (web == null) { finish(); return; }
        web.evaluateJavascript("!!(window.EPEApp && EPEApp.back())", r -> {
            if ("true".equals(r) || web == null) return;
            if (web.canGoBack()) web.goBack(); else moveTaskToBack(true); // keeps the open PDF as it is
        });
    }

    // ---------- files coming in from other apps ----------

    private void take(Intent i) {
        if (i == null || (i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0) return;
        Uri u = null;
        if (Intent.ACTION_VIEW.equals(i.getAction())) u = i.getData();
        else if (Intent.ACTION_SEND.equals(i.getAction())) u = i.getParcelableExtra(Intent.EXTRA_STREAM);
        if (u == null || !ContentResolver.SCHEME_CONTENT.equals(u.getScheme())) return;
        final Uri uri = u;
        // Another app must not make us read our own private files back to it.
        if ((getPackageName() + ".files").equals(uri.getAuthority())) return;
        io.execute(() -> {
            try {
                String type = getContentResolver().getType(uri);
                if (type == null) type = i.getType() == null ? "" : i.getType();
                String name = displayName(uri);
                if (name == null) name = type.startsWith("image/") ? "image" : "document.pdf";
                File f = newFile("in");
                try (InputStream in = getContentResolver().openInputStream(uri); OutputStream out = new FileOutputStream(f)) {
                    if (in == null) throw new IOException("empty");
                    copy(in, out);
                }
                Shared old;
                synchronized (this) { old = incoming; incoming = new Shared(f, name, type); }
                if (old != null) old.file.delete();
                runOnUiThread(() -> { if (web != null) web.evaluateJavascript("window.EPEApp && EPEApp.incoming()", null); });
            } catch (Exception e) {
                android.util.Log.w("ExactPDFEdit", "Could not read the incoming file", e);
                runOnUiThread(() -> { if (!isFinishing()) new AlertDialog.Builder(this).setMessage(R.string.cant_open).setPositiveButton(android.R.string.ok, null).show(); });
            }
        });
    }

    private WebResourceResponse incomingResponse() {
        Shared s;
        synchronized (this) { s = incoming; incoming = null; }
        Map<String, String> h = new HashMap<>();
        h.put("Cache-Control", "no-store");
        if (s != null) {
            try {
                InputStream in = new FileInputStream(s.file);
                s.file.delete(); // stays readable until the stream closes
                h.put("x-name", Uri.encode(s.name));
                h.put("x-type", s.type);
                return new WebResourceResponse("application/octet-stream", null, 200, "OK", h, in);
            } catch (IOException ignored) { }
        }
        return new WebResourceResponse("text/plain", "utf-8", 204, "No Content", h, new ByteArrayInputStream(new byte[0]));
    }

    private String displayName(Uri u) {
        try (Cursor c = getContentResolver().query(u, new String[]{OpenableColumns.DISPLAY_NAME}, null, null, null)) {
            if (c != null && c.moveToFirst()) return c.getString(0);
        } catch (Exception ignored) { }
        return null;
    }

    // ---------- messages from the page (assets/www/app/native.js) ----------

    private final class Reply {
        final JavaScriptReplyProxy to; final int id;
        Reply(JavaScriptReplyProxy to, int id) { this.to = to; this.id = id; }
        void ok(JSONObject o) {
            runOnUiThread(() -> {
                if (web == null) return;
                try { to.postMessage(o.put("id", id).toString()); } catch (Exception ignored) { }
            });
        }
        void fail(Exception e) { ok(json("error", e.getMessage() == null ? e.getClass().getSimpleName() : e.getMessage())); }
    }

    private void onPageMessage(String data, JavaScriptReplyProxy proxy) {
        final JSONObject m;
        final Reply reply;
        try { m = new JSONObject(data); reply = new Reply(proxy, m.getInt("id")); } catch (Exception e) { return; }
        String cmd = m.optString("cmd");
        try {
            switch (cmd) {
                case "theme": setLight(m.optBoolean("light")); reply.ok(new JSONObject()); return;
                case "copy":
                    getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText("text", m.getString("text")));
                    reply.ok(new JSONObject()); return;
                case "view": case "shareSaved": {
                    Uri u = Uri.parse(m.getString("uri"));
                    boolean view = cmd.equals("view");
                    Intent i = view ? new Intent(Intent.ACTION_VIEW).setDataAndType(u, m.getString("type")) : sendIntent(u, m.getString("type"));
                    i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    Intent c = Intent.createChooser(i, null);
                    // "Open" is for looking at the result somewhere else, not for opening it here again
                    if (view) c.putExtra(Intent.EXTRA_EXCLUDE_COMPONENTS, new android.content.ComponentName[]{getComponentName()});
                    startActivity(c);
                    reply.ok(new JSONObject()); return;
                }
                default: io.execute(() -> { try { fileMessage(cmd, m, reply); } catch (Exception e) { reply.fail(e); } });
            }
        } catch (Exception e) { reply.fail(e); }
    }

    private void fileMessage(String cmd, JSONObject m, Reply reply) throws Exception {
        if (cmd.equals("begin")) {
            String key = UUID.randomUUID().toString();
            outgoing.put(key, new Outgoing(newFile("out"), safeName(m.getString("name")), m.getString("type").split(";")[0]));
            reply.ok(json("file", key));
            return;
        }
        String key = m.getString("file");
        Outgoing o = outgoing.get(key);
        if (o == null) throw new IOException("unknown file");
        switch (cmd) {
            case "piece":
                try (OutputStream out = new FileOutputStream(o.file, true)) { out.write(Base64.decode(m.getString("data"), Base64.DEFAULT)); }
                reply.ok(new JSONObject());
                break;
            case "share": {
                outgoing.remove(key);
                // the receiving app sees the file's name, so give it its own folder
                File dir = new File(getCacheDir(), "out/" + UUID.randomUUID()), named = new File(dir, o.name);
                if (!dir.mkdirs() || !o.file.renameTo(named)) throw new IOException("cache");
                Uri u = FileProvider.getUriForFile(this, getPackageName() + ".files", named);
                runOnUiThread(() -> {
                    try { startActivity(Intent.createChooser(sendIntent(u, o.type), null)); reply.ok(new JSONObject()); } catch (Exception e) { reply.fail(e); }
                });
                break;
            }
            case "save":
                outgoing.remove(key);
                if (Build.VERSION.SDK_INT >= 29) saveToDownloads(o, reply);
                else runOnUiThread(() -> {
                    saveAs = o; saveAsReply = reply;
                    try {
                        pickSavePlace.launch(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(o.type).putExtra(Intent.EXTRA_TITLE, o.name));
                    } catch (Exception e) { saveAs = null; saveAsReply = null; reply.fail(e); }
                });
                break;
            default: throw new IOException("unknown command");
        }
    }

    @androidx.annotation.RequiresApi(29)
    private void saveToDownloads(Outgoing o, Reply reply) throws Exception {
        ContentResolver cr = getContentResolver();
        ContentValues v = new ContentValues();
        v.put(MediaStore.Downloads.DISPLAY_NAME, o.name);
        v.put(MediaStore.Downloads.MIME_TYPE, o.type);
        v.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
        v.put(MediaStore.Downloads.IS_PENDING, 1);
        Uri to = cr.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
        if (to == null) throw new IOException("Downloads");
        try { copyTo(o.file, to); } catch (Exception e) { cr.delete(to, null, null); throw e; }
        ContentValues done = new ContentValues();
        done.put(MediaStore.Downloads.IS_PENDING, 0);
        cr.update(to, done, null, null);
        String name = displayName(to); // Android adds (1) when the name is taken
        reply.ok(json("uri", to.toString(), "name", name == null ? o.name : name, "type", o.type, "downloads", true));
    }

    /** "Download" on the My files page: a signed link that Android's download manager fetches. */
    private void download(Uri u) {
        String name = safeName(u.getQueryParameter("download"));
        getSystemService(DownloadManager.class).enqueue(new DownloadManager.Request(u)
                .setMimeType("application/pdf")
                .setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
                .setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, name));
        android.widget.Toast.makeText(this, getString(R.string.downloading, name), android.widget.Toast.LENGTH_LONG).show();
    }

    // ---------- helpers ----------

    private static Intent sendIntent(Uri u, String type) {
        Intent i = new Intent(Intent.ACTION_SEND).setType(type).putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        i.setClipData(ClipData.newRawUri(null, u));
        return i;
    }

    private void open(Intent i) { try { startActivity(i); } catch (ActivityNotFoundException ignored) { } }

    private File newFile(String dir) throws IOException {
        File d = new File(getCacheDir(), dir);
        if (!d.isDirectory() && !d.mkdirs()) throw new IOException("cache");
        return File.createTempFile("epe", null, d); // the prefix needs 3 letters or more
    }

    /** A name without folders or characters Android's storage refuses, short enough for it too. */
    static String safeName(String n) {
        n = n == null ? "" : n.replaceAll("[\\\\/:*?\"<>|\\x00-\\x1f]", "_").trim();
        while (n.startsWith(".")) n = n.substring(1);
        if (n.isEmpty()) n = "document.pdf";
        if (n.length() > 100) { int dot = n.lastIndexOf('.'); String ext = dot > 0 && n.length() - dot <= 6 ? n.substring(dot) : ""; n = n.substring(0, 100 - ext.length()) + ext; }
        return n;
    }

    private void copyTo(File from, Uri to) throws IOException {
        try (InputStream in = new FileInputStream(from); OutputStream out = getContentResolver().openOutputStream(to)) {
            if (out == null) throw new IOException("no output");
            copy(in, out);
        }
        from.delete();
    }

    private static void copy(InputStream in, OutputStream out) throws IOException {
        byte[] b = new byte[65536];
        for (int n; (n = in.read(b)) > 0; ) out.write(b, 0, n);
    }

    private static void clear(File dir) {
        File[] fs = dir.listFiles();
        if (fs != null) for (File f : fs) { if (f.isDirectory()) clear(f); f.delete(); }
    }

    private static JSONObject json(Object... kv) {
        JSONObject o = new JSONObject();
        try { for (int i = 0; i < kv.length; i += 2) o.put((String) kv[i], kv[i + 1]); } catch (Exception ignored) { }
        return o;
    }
}
