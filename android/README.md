# ExactPDFEdit for Android

A small native app (`MainActivity.java`) around the same editor as the website. The editor is packed inside
the APK, so opening, editing and saving PDFs works without internet or the website. Only the optional account
(Supabase) goes online. No analytics or ads are included.

| Part | What it does |
|---|---|
| `bundle-web.mjs` | Copies the editor from the repository root into the app; Gradle runs it on every build |
| `web/native.js` | Page side: saving, sharing, PDFs from other apps, Back button |
| `web/fonts*` | Interface and signature fonts (online on the website, bundled here) |
| `app/src/main/java/.../MainActivity.java` | Web view, Downloads, share sheet, file picker |

## Build

Needs Node, JDK 17+ and the Android SDK (platform 36).

```
cd android
./gradlew assembleDebug      # app/build/outputs/apk/debug
./gradlew assembleRelease    # needs keystore.properties, see app/build.gradle
```

The release key is **not** in this public repository. Every update must be signed with the same key, or phones
refuse to install it over the old version. Raise `versionCode` and `versionName` in `app/build.gradle` for each release.

After changing the website's editor, build again to ship the change in the app.
