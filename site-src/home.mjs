// Home page in English, Arabic and Turkish.
import { esc, prefix, dropZone } from "./layout.mjs";
import DE from "./i18n/de.mjs";
import ES from "./i18n/es.mjs";
import FR from "./i18n/fr.mjs";

const I = {
  check: '<svg class="i" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>',
  pen: '<svg class="i" viewBox="0 0 24 24"><path d="M4 20l4-1 11-11-3-3L5 16z"/></svg>',
  move: '<svg class="i" viewBox="0 0 24 24"><path d="M12 3v18M3 12h18M8 7l4-4 4 4M8 17l4 4 4-4"/></svg>',
  box: '<svg class="i" viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="1"/><path d="M8 9h8M8 13h6"/></svg>',
  img: '<svg class="i" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 8"/></svg>',
  page: '<svg class="i" viewBox="0 0 24 24"><path d="M14 3H6v18h12V7zM14 3v4h4M12 11v6M9 14h6"/></svg>',
  undo: '<svg class="i" viewBox="0 0 24 24"><path d="M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3"/></svg>',
  sign: '<svg class="i" viewBox="0 0 24 24"><path d="M3 17c3 0 4-9 6-9s0 9 2 9 2-4 4-4 1 3 3 3 2-1 3-1"/><path d="M3 21h18"/></svg>',
  cloud: '<svg class="i" viewBox="0 0 24 24"><path d="M7 18a5 5 0 01-.6-10A6 6 0 0118 9a4.5 4.5 0 01-1 9z"/><path d="M12 11v6M9.5 13.5L12 11l2.5 2.5"/></svg>',
  phone: '<svg class="i" viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>',
  lock: '<svg class="i" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
  user: '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/></svg>',
  bin: '<svg class="i" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
};

const C = {
  en: {
    title: "ExactPDFEdit: edit PDF text free, keep the original font",
    desc: "Edit the existing text in any PDF for free. Click a line, retype it, and keep the original font, size and colour. Works in your browser; your file is never uploaded.",
    h1: "Edit the text already in your PDF",
    lede: "Click any line and retype it. ExactPDFEdit keeps the original font, size, colour and position whenever the file allows it, so your change looks like it was always there.",
    sample: "Try a sample invoice",
    facts: ["No sign-up needed", "Your file never leaves your browser", "No watermark"],
    scene: "Preview of the editor retyping the due date on an invoice, with the original font kept",
    paper: { title: "INVOICE", co: "Northwind Studio<br>Invoice no. 2047", billed: "Billed to: Harbor &amp; Pine Ltd.", lines: ["Due date: 14 January 2027", "Due date: 28 February 2027", "Due date: 3 March 2027"], th: ["Description", "Amount"], rows: [["Website design", "$1,240.00"], ["Brand guidelines", "$860.00"], ["Hosting, 12 months", "$180.00"]], total: ["Total", "$2,280.00"], extra: '<div class="ar">شكراً لتعاملكم معنا</div>', dir: "ltr" },
    insp: { h: "Selected text", font: "Font", fromFile: "(from your file)", size: "Size", colour: "Colour", align: "Align", left: "Left", ok: "Original font kept. Every letter you typed is in the file.", fontName: "TimesNewRomanPSMT" },
    tb: ["Edit", "Add text", "Sign", "Undo", "Download PDF"],
    fh: "Fix the PDF you have, not a copy of it",
    fl: "Many free editors put a white box over the old words and type new ones on top in a different font. ExactPDFEdit removes the old text from the file and writes the new text the way the original was written.",
    feats: [
      ["pen", "Retype existing text", "Click a line, change a name, a date or a price, press Enter. The original font is reused when it has every letter you typed."],
      ["move", "Move and restyle", "Drag any line where you want it. Change its size, colour, bold, italic, alignment or font from the side panel."],
      ["box", "Text boxes that wrap", "Draw a box and type a paragraph. Resize it later and the text wraps again to fit."],
      ["img", "Full control of images", "Add PNG or JPG images. Move, resize, rotate, flip, fade, replace, send to back or delete any image in the file."],
      ["page", "Add and remove pages", "Insert a blank page after any page, or delete the pages you don't need."],
      ["undo", "Undo everything", "Undo and redo every step with the keyboard shortcuts you already know, on Windows and Mac."],
      ["sign", "Sign documents", "Draw, type or upload your signature and drop it anywhere on the page. Save it once and reuse it on every PDF."],
      ["cloud", "Save and come back later", "With a free account, keep your PDFs and pick up where you left off on any device."],
      ["phone", "Works on your phone", "Tap a line to retype it, pinch to zoom, and drag with your finger. No app to install."],
    ],
    sh: "Three steps, about a minute",
    steps: [["Open", "Drop your PDF on the page", "Or choose it from your device. It opens in your browser; nothing is sent anywhere."], ["Edit", "Click a line and type", 'Press Enter to keep the change, Esc to cancel. <kbd>Ctrl</kbd>+<kbd>Z</kbd> undoes it (<kbd>⌘</kbd>+<kbd>Z</kbd> on Mac).'], ["Download", "Save the edited PDF", "You get a normal PDF with real, selectable text that opens in any reader."]],
    lh: "Write in the world's most used languages",
    ll: "Right-to-left scripts, joined letters and accents are handled for you. The font for a language downloads only when you type in it, so the editor stays quick.",
    ph: "Your PDF never leaves your device",
    pl: "The whole editor runs inside your browser tab. There is no upload step to edit, so there is nothing for us to store, read or lose.",
    priv: [["lock", "No upload", "Opening, editing and saving all happen on your computer or phone."], ["user", "No account needed", "Edit and download without signing up. An account is optional, only for saving signatures and files."], ["bin", "Nothing kept unless you ask", "Your file lives only in the tab's memory, unless you press Save to keep it in your account."]],
    toolsH: "Popular tools",
    gh: "Good to know", gl: "We would rather tell you the limits up front.",
    limits: ["Edits are one line at a time. Changing a line does not reflow the rest of the paragraph.", "Scanned pages are pictures of text, so there is no text to edit in them yet.", "Rotated text can't be edited yet.", "Very large files depend on your device's memory."],
    faq: [
      ["Is ExactPDFEdit really free?", "Yes. Editing, signing and downloading are free, with no watermark and no sign-up."],
      ["Why did a line change to a different font?", "Most PDFs only carry the letters they actually use. If you type a letter that the file's font doesn't include, that line switches to the closest matching font (a Times, Arial or Courier lookalike) and the editor tells you so. Everything else on the page keeps its original font."],
      ["Is the old text really removed?", "Yes. The old words are deleted from the page, not hidden under a white box, so they can't be copied or found by search afterwards."],
      ["Can I edit Arabic, Hebrew, Chinese or Hindi?", "Yes. Right-to-left text, joined Arabic letters and complex scripts like Devanagari and Bengali are shaped correctly, and you can mix them with English and numbers on one line."],
      ["Which browsers work?", "Recent versions of Chrome, Edge, Firefox and Safari, on computers, phones and tablets. The editing engine is about 10 MB and downloads once."],
      ["Do you keep a copy of my file?", 'No. The file stays in your browser tab and is gone when you close it. Only if you sign in and press Save is it stored in your private account, where you can delete it at any time. See the <a href="/privacy">privacy policy</a>.'],
      ["Do I need an account?", "No. Editing, signing and downloading work without one. A free account only adds saved signatures and saved files."],
    ],
    ch: "Change the first line in under a minute", cl: "Open a PDF, click the text you want to fix, and type.",
  },
  ar: {
    title: "ExactPDFEdit: تعديل نص PDF مجانًا مع الحفاظ على الخط الأصلي",
    desc: "عدّل النص الموجود في أي ملف PDF مجانًا. انقر على السطر وأعد كتابته مع الحفاظ على الخط والحجم واللون الأصلي. يعمل في متصفحك، ولا يُرفع ملفك أبدًا.",
    h1: "عدّل النص الموجود في ملف PDF كما هو",
    lede: "انقر على أي سطر وأعد كتابته. يحافظ ExactPDFEdit على الخط والحجم واللون والموضع الأصلي كلما سمح الملف بذلك، فيبدو تعديلك وكأنه كان هناك منذ البداية.",
    sample: "جرّب فاتورة نموذجية",
    facts: ["بدون تسجيل", "ملفك لا يغادر متصفحك", "بدون علامة مائية"],
    scene: "معاينة للمحرّر وهو يعيد كتابة تاريخ الاستحقاق في فاتورة عربية مع الحفاظ على الخط الأصلي",
    paper: { title: "فاتورة", co: "استوديو النخيل<br>فاتورة رقم ٢٠٤٧", billed: "إلى: شركة الأرز للتجارة", lines: ["تاريخ الاستحقاق: ١٤ يناير ٢٠٢٧", "تاريخ الاستحقاق: ٢٨ فبراير ٢٠٢٧", "تاريخ الاستحقاق: ٣ مارس ٢٠٢٧"], th: ["الوصف", "المبلغ"], rows: [["تصميم موقع إلكتروني", "١٬٢٤٠ $"], ["دليل الهوية البصرية", "٨٦٠ $"], ["استضافة لمدة ١٢ شهرًا", "١٨٠ $"]], total: ["الإجمالي", "٢٬٢٨٠ $"], extra: '<div class="ar">Thank you for your business</div>', dir: "rtl" },
    insp: { h: "النص المحدد", font: "الخط", fromFile: "(من ملفك)", size: "الحجم", colour: "اللون", align: "المحاذاة", left: "يمين", ok: "تم الحفاظ على الخط الأصلي. كل حرف كتبته موجود في الملف.", fontName: "Arial-BoldMT" },
    tb: ["Edit", "Add text", "Sign", "Undo", "Download PDF"],
    fh: "عدّل ملفك نفسه، لا نسخة عنه",
    fl: "كثير من المحررات المجانية تضع مربعًا أبيض فوق الكلمات القديمة وتكتب فوقه بخط مختلف. أما ExactPDFEdit فيحذف النص القديم من الملف فعلًا، ويكتب النص الجديد بالطريقة نفسها التي كُتب بها الأصل.",
    feats: [
      ["pen", "أعد كتابة النص الموجود", "انقر على السطر، غيّر اسمًا أو تاريخًا أو سعرًا، ثم اضغط Enter. يُعاد استخدام الخط الأصلي إذا كان يحتوي على كل الحروف التي كتبتها."],
      ["move", "انقل النص وغيّر شكله", "اسحب أي سطر إلى المكان الذي تريده، وغيّر حجمه ولونه والخط العريض والمائل والمحاذاة والخط من اللوحة الجانبية."],
      ["box", "مربعات نص بالتفاف تلقائي", "ارسم مربعًا واكتب فقرة. غيّر حجمه لاحقًا وسيلتف النص من جديد ليناسبه."],
      ["img", "تحكّم كامل بالصور", "أضف صور PNG أو JPG. انقل أي صورة في الملف أو غيّر حجمها أو دوّرها أو اقلبها أو اجعلها شفافة أو استبدلها أو احذفها."],
      ["page", "أضف الصفحات واحذفها", "أدرج صفحة فارغة بعد أي صفحة، أو احذف الصفحات التي لا تحتاجها."],
      ["undo", "تراجع عن أي خطوة", "تراجع وأعد كل خطوة باختصارات لوحة المفاتيح التي تعرفها، على ويندوز وماك."],
      ["sign", "وقّع المستندات", "ارسم توقيعك أو اكتبه أو ارفع صورته وضعه في أي مكان من الصفحة. احفظه مرة واحدة واستخدمه في كل ملف."],
      ["cloud", "احفظ وارجع لاحقًا", "بحساب مجاني، احتفظ بملفاتك وأكمل من حيث توقفت على أي جهاز."],
      ["phone", "يعمل على هاتفك", "المس السطر لتعيد كتابته، وكبّر بإصبعين، واسحب بإصبعك. بدون تثبيت أي تطبيق."],
    ],
    sh: "ثلاث خطوات، في دقيقة تقريبًا",
    steps: [["افتح", "أفلت ملف PDF في الصفحة", "أو اختره من جهازك. يُفتح في متصفحك، ولا يُرسل إلى أي مكان."], ["عدّل", "انقر على السطر واكتب", 'اضغط Enter لاعتماد التعديل وEsc للإلغاء. <kbd>Ctrl</kbd>+<kbd>Z</kbd> للتراجع (<kbd>⌘</kbd>+<kbd>Z</kbd> على ماك).'], ["نزّل", "احفظ الملف بعد التعديل", "تحصل على ملف PDF عادي بنص حقيقي قابل للتحديد، يفتح في أي قارئ."]],
    lh: "اكتب بأكثر لغات العالم استخدامًا",
    ll: "الكتابة من اليمين إلى اليسار والحروف المتصلة وعلامات التشكيل كلها تُعالج تلقائيًا. خط كل لغة لا يُنزّل إلا عندما تكتب بها، فيبقى المحرّر سريعًا.",
    ph: "ملفك لا يغادر جهازك",
    pl: "المحرّر كله يعمل داخل تبويب المتصفح. لا توجد خطوة رفع للتعديل، فلا يوجد ما نخزّنه أو نقرؤه أو نفقده.",
    priv: [["lock", "بدون رفع", "الفتح والتعديل والحفظ كلها تتم على حاسوبك أو هاتفك."], ["user", "لا حاجة لحساب", "عدّل ونزّل بدون تسجيل. الحساب اختياري، فقط لحفظ التوقيعات والملفات."], ["bin", "لا نحتفظ بشيء إلا إذا طلبت", "ملفك موجود فقط في ذاكرة التبويب، إلا إذا ضغطت «حفظ» ليُحفظ في حسابك."]],
    toolsH: "أدوات شائعة",
    gh: "من الجيد أن تعرف", gl: "نفضّل أن نخبرك بالحدود من البداية.",
    limits: ["التعديل يكون سطرًا بسطر، وتغيير سطر لا يعيد ترتيب بقية الفقرة.", "الصفحات الممسوحة ضوئيًا هي صور للنص، فلا يوجد فيها نص قابل للتعديل حاليًا.", "لا يمكن تعديل النص المائل بزاوية حاليًا.", "الملفات الكبيرة جدًا تعتمد على ذاكرة جهازك."],
    faq: [
      ["هل ExactPDFEdit مجاني فعلًا؟", "نعم. التعديل والتوقيع والتنزيل مجانية، بدون علامة مائية وبدون تسجيل."],
      ["هل يدعم الملفات العربية؟", "نعم، وهذه من أهم مزاياه. الحروف العربية تُكتب متصلة ومن اليمين إلى اليسار بشكل صحيح، ويمكنك خلط العربية بالإنجليزية والأرقام في السطر نفسه."],
      ["لماذا تغيّر خط أحد الأسطر؟", "معظم ملفات PDF تحتوي فقط على الحروف المستخدمة فيها. إذا كتبت حرفًا غير موجود في خط الملف، يتحول ذلك السطر إلى أقرب خط مطابق ويخبرك المحرّر بذلك. أما الكلمات العربية الجديدة فتُكتب بخط نوتو نسخ أو نوتو سانس العربي حسب شكل الأصل. باقي الصفحة يحتفظ بخطه الأصلي."],
      ["هل يُحذف النص القديم فعلًا؟", "نعم. الكلمات القديمة تُحذف من الصفحة ولا تُخفى تحت مربع أبيض، فلا يمكن نسخها أو العثور عليها بالبحث بعد ذلك."],
      ["ما المتصفحات المدعومة؟", "الإصدارات الحديثة من Chrome وEdge وFirefox وSafari، على الحاسوب والهاتف والجهاز اللوحي. محرّك التعديل حجمه نحو ١٠ ميغابايت ويُنزّل مرة واحدة."],
      ["هل تحتفظون بنسخة من ملفي؟", 'لا. الملف يبقى في تبويب المتصفح ويختفي عند إغلاقه. فقط إذا سجّلت دخولك وضغطت «حفظ» يُخزّن في حسابك الخاص، ويمكنك حذفه في أي وقت. راجع <a href="/privacy">سياسة الخصوصية</a>.'],
      ["هل أحتاج إلى حساب؟", "لا. التعديل والتوقيع والتنزيل تعمل بدون حساب. الحساب المجاني يضيف فقط حفظ التوقيعات والملفات."],
    ],
    ch: "غيّر أول سطر في أقل من دقيقة", cl: "افتح ملف PDF، انقر على النص الذي تريد تصحيحه، واكتب.",
  },
  tr: {
    title: "ExactPDFEdit: PDF metnini ücretsiz düzenleyin, orijinal yazı tipi korunur",
    desc: "Herhangi bir PDF'deki mevcut metni ücretsiz düzenleyin. Bir satıra tıklayın, yeniden yazın; orijinal yazı tipi, boyut ve renk korunur. Tarayıcınızda çalışır, dosyanız asla yüklenmez.",
    h1: "PDF'nizdeki mevcut metni düzenleyin",
    lede: "Herhangi bir satıra tıklayın ve yeniden yazın. ExactPDFEdit, dosya izin verdiği sürece orijinal yazı tipini, boyutu, rengi ve konumu korur; değişikliğiniz hep oradaymış gibi görünür.",
    sample: "Örnek faturayı deneyin",
    facts: ["Kayıt gerekmez", "Dosyanız tarayıcınızdan çıkmaz", "Filigran yok"],
    scene: "Düzenleyicinin bir faturadaki son ödeme tarihini orijinal yazı tipiyle yeniden yazdığı önizleme",
    paper: { title: "FATURA", co: "Anadolu Tasarım<br>Fatura no. 2047", billed: "Sayın: Ege Lojistik A.Ş.", lines: ["Son ödeme tarihi: 14 Ocak 2027", "Son ödeme tarihi: 28 Şubat 2027", "Son ödeme tarihi: 3 Mart 2027"], th: ["Açıklama", "Tutar"], rows: [["Web sitesi tasarımı", "₺41.240,00"], ["Kurumsal kimlik rehberi", "₺28.600,00"], ["Barındırma, 12 ay", "₺6.180,00"]], total: ["Toplam", "₺76.020,00"], extra: '<div class="ar">شكراً لتعاملكم معنا</div>', dir: "ltr" },
    insp: { h: "Seçili metin", font: "Yazı tipi", fromFile: "(dosyanızdan)", size: "Boyut", colour: "Renk", align: "Hizalama", left: "Sol", ok: "Orijinal yazı tipi korundu. Yazdığınız her harf dosyada var.", fontName: "TimesNewRomanPSMT" },
    tb: ["Edit", "Add text", "Sign", "Undo", "Download PDF"],
    fh: "Kopyasını değil, elinizdeki PDF'yi düzeltin",
    fl: "Birçok ücretsiz düzenleyici eski kelimelerin üstüne beyaz bir kutu koyar ve yenilerini farklı bir yazı tipiyle üstüne yazar. ExactPDFEdit ise eski metni dosyadan gerçekten siler ve yeni metni orijinalin yazıldığı şekilde yazar.",
    feats: [
      ["pen", "Mevcut metni yeniden yazın", "Bir satıra tıklayın; bir adı, tarihi ya da fiyatı değiştirin ve Enter'a basın. Yazdığınız tüm harfler dosyadaysa orijinal yazı tipi kullanılır."],
      ["move", "Taşıyın ve biçimlendirin", "Herhangi bir satırı istediğiniz yere sürükleyin. Boyutunu, rengini, kalın, italik, hizalama ve yazı tipini yan panelden değiştirin."],
      ["box", "Kaydırmalı metin kutuları", "Bir kutu çizin ve paragraf yazın. Sonradan boyutunu değiştirin, metin yeniden sığacak şekilde kayar."],
      ["img", "Görseller üzerinde tam kontrol", "PNG veya JPG ekleyin. Dosyadaki herhangi bir görseli taşıyın, boyutlandırın, döndürün, çevirin, saydamlaştırın, değiştirin veya silin."],
      ["page", "Sayfa ekleyin ve silin", "Herhangi bir sayfanın arkasına boş sayfa ekleyin veya ihtiyacınız olmayan sayfaları silin."],
      ["undo", "Her şeyi geri alın", "Bildiğiniz klavye kısayollarıyla her adımı geri alın ve yineleyin; Windows'ta da Mac'te de."],
      ["sign", "Belgeleri imzalayın", "İmzanızı çizin, yazın ya da yükleyin ve sayfada istediğiniz yere bırakın. Bir kez kaydedin, her PDF'de kullanın."],
      ["cloud", "Kaydedin, sonra devam edin", "Ücretsiz bir hesapla PDF'lerinizi saklayın ve herhangi bir cihazda kaldığınız yerden devam edin."],
      ["phone", "Telefonunuzda çalışır", "Yeniden yazmak için satıra dokunun, iki parmakla yakınlaştırın, parmağınızla sürükleyin. Uygulama kurmanız gerekmez."],
    ],
    sh: "Üç adım, yaklaşık bir dakika",
    steps: [["Açın", "PDF'nizi sayfaya bırakın", "Ya da cihazınızdan seçin. Tarayıcınızda açılır; hiçbir yere gönderilmez."], ["Düzenleyin", "Satıra tıklayın ve yazın", 'Değişikliği kaydetmek için Enter, iptal için Esc. <kbd>Ctrl</kbd>+<kbd>Z</kbd> geri alır (Mac\'te <kbd>⌘</kbd>+<kbd>Z</kbd>).'], ["İndirin", "Düzenlenmiş PDF'yi kaydedin", "Her okuyucuda açılan, gerçek ve seçilebilir metin içeren normal bir PDF elde edersiniz."]],
    lh: "Dünyanın en çok kullanılan dillerinde yazın",
    ll: "Sağdan sola yazılar, bitişik harfler ve aksanlar sizin için halledilir. Türkçe karakterler (ğ, ş, ı, İ) sorunsuz çalışır. Bir dilin yazı tipi yalnızca o dilde yazdığınızda indirilir, böylece düzenleyici hızlı kalır.",
    ph: "PDF'niz cihazınızdan çıkmaz",
    pl: "Düzenleyicinin tamamı tarayıcı sekmenizde çalışır. Düzenlemek için yükleme adımı yoktur; saklayacağımız, okuyacağımız ya da kaybedeceğimiz bir şey olmaz.",
    priv: [["lock", "Yükleme yok", "Açma, düzenleme ve kaydetme bilgisayarınızda veya telefonunuzda gerçekleşir."], ["user", "Hesap gerekmez", "Kayıt olmadan düzenleyin ve indirin. Hesap isteğe bağlıdır; yalnızca imza ve dosya kaydetmek için."], ["bin", "İstemedikçe hiçbir şey saklanmaz", "Dosyanız yalnızca sekmenin belleğinde durur; hesabınıza saklamak için Kaydet'e basmadığınız sürece."]],
    toolsH: "Popüler araçlar",
    gh: "Bilmekte fayda var", gl: "Sınırları baştan söylemeyi tercih ederiz.",
    limits: ["Düzenlemeler satır satır yapılır. Bir satırı değiştirmek paragrafın geri kalanını yeniden akıtmaz.", "Taranmış sayfalar metnin resmidir; bu yüzden şimdilik düzenlenecek metin içermezler.", "Döndürülmüş metin henüz düzenlenemez.", "Çok büyük dosyalar cihazınızın belleğine bağlıdır."],
    faq: [
      ["ExactPDFEdit gerçekten ücretsiz mi?", "Evet. Düzenleme, imzalama ve indirme ücretsizdir; filigran ve kayıt yoktur."],
      ["Türkçe karakterler bozulur mu?", "Hayır. İ, ı, Ğ, ğ, Ş, ş, Ç, ç, Ö, ö, Ü, ü ve ₺ doğru yazılır. Dosyanın yazı tipinde bu harfler yoksa satır, aynı genişlikteki en yakın yazı tipine (Arial, Times veya Courier benzeri) geçer ve düzenleyici bunu size söyler."],
      ["Eski metin gerçekten siliniyor mu?", "Evet. Eski kelimeler beyaz bir kutunun altına gizlenmez, sayfadan silinir; sonradan kopyalanamaz veya aramayla bulunamaz."],
      ["Arapça, Çince veya Hintçe düzenleyebilir miyim?", "Evet. Sağdan sola metin, bitişik Arapça harfler ve Devanagari gibi karmaşık yazılar doğru şekillendirilir; bunları aynı satırda Türkçe ve rakamlarla karıştırabilirsiniz."],
      ["Hangi tarayıcılar çalışır?", "Chrome, Edge, Firefox ve Safari'nin güncel sürümleri; bilgisayar, telefon ve tablette. Düzenleme motoru yaklaşık 10 MB'tır ve bir kez indirilir."],
      ["Dosyamın bir kopyasını saklıyor musunuz?", 'Hayır. Dosya tarayıcı sekmenizde kalır ve kapattığınızda gider. Yalnızca giriş yapıp Kaydet\'e basarsanız özel hesabınızda saklanır ve istediğiniz zaman silebilirsiniz. <a href="/privacy">Gizlilik politikasına</a> bakın.'],
      ["Hesaba ihtiyacım var mı?", "Hayır. Düzenleme, imzalama ve indirme hesapsız çalışır. Ücretsiz hesap yalnızca imza ve dosya kaydetmeyi ekler."],
    ],
    ch: "İlk satırı bir dakikadan kısa sürede değiştirin", cl: "Bir PDF açın, düzeltmek istediğiniz metne tıklayın ve yazın.",
  },
};
C.de = DE.home;
C.es = ES.home;
C.fr = FR.home;

const LANG_TILES = [["Hello", "English"], ["Hola", "Español"], ["مرحبا", "العربية", 1], ["你好", "中文"], ["नमस्ते", "हिन्दी"], ["Bonjour", "Français"], ["Olá", "Português"], ["নমস্কার", "বাংলা"], ["Привет", "Русский"], ["こんにちは", "日本語"], ["Merhaba", "Türkçe"], ["안녕하세요", "한국어"], ["Hallo", "Deutsch"], ["Xin chào", "Tiếng Việt"], ["سلام", "فارسی", 1], ["สวัสดี", "ไทย"], ["Γεια σας", "Ελληνικά"], ["שלום", "עברית"], ["Ciao", "Italiano"], ["السلام علیکم", "اردو", 1]];

export const homeMeta = (lang) => ({ title: C[lang].title, description: C[lang].desc });

export function homeBody(lang, tools) {
  const c = C[lang], p = c.paper, P = prefix(lang);
  const order = lang === "ar" ? [2, 0, 1, 3] : lang === "tr" ? [10, 0, 2, 1] : lang === "de" ? [12, 0, 2, 1] : lang === "es" ? [1, 0, 2, 3] : lang === "fr" ? [5, 0, 2, 1] : [0, 1, 2, 3];
  const tiles = [...order.map((i) => LANG_TILES[i]), ...LANG_TILES.filter((_, i) => !order.includes(i))];
  return `
<main>
<section class="hero">
  <div class="wrap">
    <h1>${esc(c.h1)}</h1>
    <p class="lede">${esc(c.lede)}</p>
    ${dropZone(lang)}
    <div class="ctas" style="margin-top:14px"><a class="btn" href="/editor#sample">${esc(c.sample)}</a></div>
    <ul class="facts">${c.facts.map((f) => `<li>${I.check}${esc(f)}</li>`).join("")}</ul>
    <div class="scene" role="img" aria-label="${esc(c.scene)}">
      <div class="tb" aria-hidden="true">
        <span class="mk">T</span>
        <span class="pill on">${I.pen}<span class="lbl">${c.tb[0]}</span></span>
        <span class="pill"><svg class="i" viewBox="0 0 24 24"><path d="M5 6V4h14v2M12 4v16M9 20h6"/></svg><span class="lbl">${c.tb[1]}</span></span>
        <span class="pill">${I.sign}<span class="lbl">${c.tb[2]}</span></span>
        <span class="pill">${I.undo}<span class="lbl">${c.tb[3]}</span></span>
        <span class="dl">${c.tb[4]}</span>
      </div>
      <div class="desk" aria-hidden="true">
        <div class="paperwrap">
          <div class="paper" dir="${p.dir}">
            <div class="head"><div class="t">${p.title}</div><div class="co">${p.co}</div></div>
            <span class="ln">${p.billed}</span>
            <span class="ln sel" id="demo" data-lines="${esc(JSON.stringify(p.lines))}">${esc(p.lines[0])}</span>
            <table><thead><tr><th>${p.th[0]}</th><th>${p.th[1]}</th></tr></thead>
              <tbody>${p.rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</tbody></table>
            <div class="tot"><span>${p.total[0]}</span><span>${p.total[1]}</span></div>
            ${p.extra}
          </div>
        </div>
        <aside class="insp" dir="${lang === "ar" ? "rtl" : "ltr"}">
          <h4>${esc(c.insp.h)}</h4>
          <dl>
            <dt>${esc(c.insp.font)}</dt><dd><span dir="ltr">${c.insp.fontName}</span> <span class="muted">${esc(c.insp.fromFile)}</span></dd>
            <dt>${esc(c.insp.size)}</dt><dd dir="ltr">11 pt</dd>
            <dt>${esc(c.insp.colour)}</dt><dd><span class="sw"></span><span dir="ltr">#1B1C1E</span></dd>
            <dt>${esc(c.insp.align)}</dt><dd>${esc(c.insp.left)}</dd>
          </dl>
          <div class="row"><span class="on">Aa</span><span>B</span><span style="font-style:italic">I</span></div>
          <div class="ok">${esc(c.insp.ok)}</div>
        </aside>
      </div>
    </div>
  </div>
</section>

<section class="band" id="features">
  <div class="wrap">
    <div class="sec-head"><h2>${esc(c.fh)}</h2><p class="lede">${esc(c.fl)}</p></div>
    <div class="feats">${c.feats.map(([ic, h, t]) => `<div class="feat"><div class="ic">${I[ic]}</div><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join("\n")}</div>
  </div>
</section>

<section class="band alt" id="how">
  <div class="wrap">
    <div class="sec-head"><h2>${esc(c.sh)}</h2></div>
    <div class="steps">${c.steps.map(([k, h, t]) => `<div class="step"><div class="k">${esc(k)}</div><h3>${esc(h)}</h3><p>${t}</p></div>`).join("")}</div>
  </div>
</section>

<section class="band" id="languages">
  <div class="wrap">
    <div class="sec-head"><h2>${esc(c.lh)}</h2><p class="lede">${esc(c.ll)}</p></div>
    <ul class="langs">${tiles.map(([w, n, rtl]) => `<li${rtl ? ' class="rtl"' : ""}><b>${w}</b><small>${n}</small></li>`).join("")}</ul>
  </div>
</section>

<section class="band alt" id="privacy">
  <div class="wrap priv">
    <div>
      <h2>${esc(c.ph)}</h2>
      <p class="lede" style="margin-top:14px">${esc(c.pl)}</p>
      <ul>${c.priv.map(([ic, h, t]) => `<li><span class="ic">${I[ic]}</span><div><h3>${esc(h)}</h3><p>${esc(t)}</p></div></li>`).join("")}</ul>
    </div>
    <div class="device" aria-hidden="true">
      <svg viewBox="0 0 400 300">
        <rect x="30" y="24" width="340" height="212" rx="14" fill="var(--bar)" stroke="var(--line)" stroke-width="2"/>
        <rect x="50" y="44" width="300" height="172" rx="4" fill="var(--band)"/>
        <rect x="150" y="56" width="104" height="146" rx="2" fill="#fff"/>
        <g stroke="#c9c6bf" stroke-width="5" stroke-linecap="round"><path d="M166 78h60M166 94h72M166 140h66M166 156h46M166 172h60"/></g>
        <rect x="160" y="108" width="84" height="18" rx="2" fill="none" stroke="#d33a2c" stroke-width="2.5"/>
        <path d="M168 117h44" stroke="#1b1c1e" stroke-width="5" stroke-linecap="round"/>
        <path d="M216 111v12" stroke="#d33a2c" stroke-width="2"/>
        <path d="M140 236l-14 18h148l-14-18z" fill="var(--bar)" stroke="var(--line)" stroke-width="2"/>
        <path d="M10 254h380" stroke="var(--line)" stroke-width="2"/>
        <circle cx="330" cy="62" r="26" fill="#d33a2c"/>
        <rect x="320" y="60" width="20" height="15" rx="3" fill="none" stroke="#fff" stroke-width="2.5"/>
        <path d="M324 60v-5a6 6 0 0112 0v5" fill="none" stroke="#fff" stroke-width="2.5"/>
      </svg>
    </div>
  </div>
</section>

<section class="band" id="tools">
  <div class="wrap">
    <div class="sec-head"><h2>${esc(c.toolsH)}</h2></div>
    <ul class="related">${tools.map((t) => `<li><a href="${P}/${t.slug}">${esc(t.t[lang])}</a></li>`).join("")}</ul>
  </div>
</section>

<section class="band alt" id="faq">
  <div class="wrap two">
    <div>
      <h2>${esc(c.gh)}</h2>
      <p class="lede" style="margin-top:14px">${esc(c.gl)}</p>
      <ul class="limits">${c.limits.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
    </div>
    <div>${c.faq.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${a}</p></details>`).join("\n")}</div>
  </div>
</section>

<section class="band cta">
  <div class="wrap">
    <h2>${esc(c.ch)}</h2>
    <p>${esc(c.cl)}</p>
    <a class="btn big" href="/editor">${esc(UIopen[lang])}</a>
  </div>
</section>
</main>`;
}
const UIopen = { en: "Open the editor", ar: "افتح المحرّر", tr: "Düzenleyiciyi aç", de: DE.open, es: ES.open, fr: FR.open };

export const homeFaq = (lang) => C[lang].faq;

export const demoScript = `<script>
{
  const el = document.getElementById("demo");
  const lines = el ? JSON.parse(el.dataset.lines) : [];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let i = 0;
  async function loop() {
    for (;;) {
      await wait(2200);
      const from = [...lines[i]], to = [...lines[(i + 1) % lines.length]];
      let p = 0; while (p < from.length && from[p] === to[p]) p++;
      for (let n = from.length; n >= p; n--) { el.textContent = from.slice(0, n).join(""); await wait(45); }
      for (let n = p + 1; n <= to.length; n++) { el.textContent = to.slice(0, n).join(""); await wait(85); }
      i = (i + 1) % lines.length;
    }
  }
  if (el && !reduce) loop();
}
</script>`;
