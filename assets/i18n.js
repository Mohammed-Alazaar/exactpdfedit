// [English, Arabic, Turkish, German, Spanish]. Keep {placeholders} as they are.
var EPE_STRINGS = [
// ---- editor header and tools
["Open a PDF", "افتح ملف PDF", "PDF aç", "PDF öffnen", "Abrir un PDF"],
["Open PDF", "فتح PDF", "PDF aç", "PDF öffnen", "Abrir PDF"],
["Upload", "رفع", "Yükle", "Hochladen", "Subir"],
["Tools", "الأدوات", "Araçlar", "Werkzeuge", "Herramientas"],
["Edit", "تعديل", "Düzenle", "Bearbeiten", "Editar"],
["Click existing text or images to edit (E)", "انقر على نص أو صورة موجودة لتعديلها (E)", "Düzenlemek için mevcut metne veya resme tıklayın (E)", "Vorhandenen Text oder Bilder zum Bearbeiten anklicken (E)", "Haz clic en un texto o una imagen para editarlo (E)"],
["Click on the page to add new text (T)", "انقر على الصفحة لإضافة نص جديد (T)", "Yeni metin eklemek için sayfaya tıklayın (T)", "Auf die Seite klicken, um neuen Text hinzuzufügen (T)", "Haz clic en la página para añadir texto (T)"],
["Add text", "إضافة نص", "Metin ekle", "Text hinzufügen", "Añadir texto"],
["Add a blank page after the current one", "أضف صفحة فارغة بعد الصفحة الحالية", "Geçerli sayfanın arkasına boş sayfa ekle", "Leere Seite nach der aktuellen einfügen", "Añadir una página en blanco después de la actual"],
["Add page", "إضافة صفحة", "Sayfa ekle", "Seite hinzufügen", "Añadir página"],
["Add an image, then drag where it goes (I)", "أضف صورة ثم اسحبها إلى مكانها (I)", "Resim ekleyin, sonra yerine sürükleyin (I)", "Bild hinzufügen und an seinen Platz ziehen (I)", "Añade una imagen y arrástrala a su sitio (I)"],
["Add image", "إضافة صورة", "Resim ekle", "Bild hinzufügen", "Añadir imagen"],
["Sign: draw, type or upload your signature, then place it", "التوقيع: ارسم توقيعك أو اكتبه أو ارفعه، ثم ضعه في مكانه", "İmza: imzanızı çizin, yazın veya yükleyin, sonra yerleştirin", "Unterschreiben: Unterschrift zeichnen, tippen oder hochladen und platzieren", "Firmar: dibuja, escribe o sube tu firma y colócala"],
["Sign", "توقيع", "İmzala", "Unterschreiben", "Firmar"],
["Size", "الحجم", "Boyut", "Größe", "Tamaño"],
["Sans bold", "Sans عريض", "Sans kalın", "Sans fett", "Sans negrita"],
["Serif bold", "Serif عريض", "Serif kalın", "Serif fett", "Serif negrita"],
["Zoom out", "تصغير", "Uzaklaştır", "Verkleinern", "Alejar"],
["Zoom in", "تكبير", "Yakınlaştır", "Vergrößern", "Acercar"],
["Switch to light mode", "التبديل إلى الوضع الفاتح", "Açık temaya geç", "Zum hellen Modus wechseln", "Cambiar a modo claro"],
["Switch to dark mode", "التبديل إلى الوضع الداكن", "Koyu temaya geç", "Zum dunklen Modus wechseln", "Cambiar a modo oscuro"],
["Save to my files", "احفظ في ملفاتي", "Dosyalarıma kaydet", "In meinen Dateien speichern", "Guardar en mis archivos"],
["Save", "حفظ", "Kaydet", "Speichern", "Guardar"],
["Undo", "تراجع", "Geri al", "Rückgängig", "Deshacer"],
["Redo", "إعادة", "Yinele", "Wiederholen", "Rehacer"],
["Undo (Ctrl+Z)", "تراجع (Ctrl+Z)", "Geri al (Ctrl+Z)", "Rückgängig (Strg+Z)", "Deshacer (Ctrl+Z)"],
["Redo (Ctrl+Shift+Z)", "إعادة (Ctrl+Shift+Z)", "Yinele (Ctrl+Shift+Z)", "Wiederholen (Strg+Umschalt+Z)", "Rehacer (Ctrl+Mayús+Z)"],
["Download PDF", "تنزيل PDF", "PDF indir", "PDF herunterladen", "Descargar PDF"],
["Text", "نص", "Metin", "Text", "Texto"],
["Image", "صورة", "Resim", "Bild", "Imagen"],
["Share", "مشاركة", "Paylaş", "Teilen", "Compartir"],
["Download", "تنزيل", "İndir", "Herunterladen", "Descargar"],
["More options", "خيارات أكثر", "Daha fazla seçenek", "Mehr Optionen", "Más opciones"],
["Fewer options", "خيارات أقل", "Daha az seçenek", "Weniger Optionen", "Menos opciones"],
["Show more or fewer options", "عرض خيارات أكثر أو أقل", "Daha fazla veya daha az seçenek göster", "Mehr oder weniger Optionen anzeigen", "Mostrar más o menos opciones"],
// ---- editor start screen and side panel
["Edit the text already in your PDF", "عدّل النص الموجود في ملف PDF", "PDF'nizdeki mevcut metni düzenleyin", "Bearbeiten Sie den Text, der schon in Ihrem PDF steht", "Edita el texto que ya está en tu PDF"],
["Click any line and retype it, drag it anywhere, or restyle it. We keep the original font, size, colour and position whenever the file allows it. Everything runs in your browser; your PDF is never uploaded.", "انقر على أي سطر وأعد كتابته، أو اسحبه إلى أي مكان، أو غيّر تنسيقه. نحافظ على الخط والحجم واللون والموضع الأصلي كلما سمح الملف بذلك. كل شيء يعمل داخل متصفحك، ولا يُرفع ملفك أبدًا.", "Herhangi bir satıra tıklayıp yeniden yazın, istediğiniz yere sürükleyin veya biçimini değiştirin. Dosya izin verdiği sürece orijinal yazı tipini, boyutu, rengi ve konumu koruruz. Her şey tarayıcınızda çalışır; PDF'niz asla yüklenmez.", "Klicken Sie auf eine beliebige Zeile und tippen Sie neu, ziehen Sie sie an eine andere Stelle oder ändern Sie ihren Stil. Wir behalten Originalschrift, Größe, Farbe und Position bei, wann immer die Datei es zulässt. Alles läuft in Ihrem Browser; Ihr PDF wird nie hochgeladen.", "Haz clic en cualquier línea y vuelve a escribirla, arrástrala o cambia su estilo. Conservamos la fuente, el tamaño, el color y la posición originales siempre que el archivo lo permita. Todo funciona en tu navegador; tu PDF nunca se sube."],
["Choose a PDF", "اختر ملف PDF", "PDF seçin", "PDF auswählen", "Elegir un PDF"],
["Try a sample invoice", "جرّب فاتورة تجريبية", "Örnek faturayı deneyin", "Beispielrechnung ausprobieren", "Prueba con una factura de ejemplo"],
["Arabic sample", "نموذج عربي", "Arapça örnek", "Arabisches Beispiel", "Ejemplo en árabe"],
["Loading the editing engine…", "جارٍ تحميل محرّك التعديل…", "Düzenleme motoru yükleniyor…", "Bearbeitungs-Engine wird geladen…", "Cargando el motor de edición…"],
["How to use", "طريقة الاستخدام", "Nasıl kullanılır", "So geht's", "Cómo se usa"],
["Good to know", "معلومات مفيدة", "Bilmekte fayda var", "Gut zu wissen", "Conviene saberlo"],
["Edits are one line at a time: text does not reflow into the next line. Rotated text and scanned pages are not supported yet.", "التعديل يتم سطرًا بسطر: النص لا ينتقل تلقائيًا إلى السطر التالي. النصوص المائلة والصفحات الممسوحة ضوئيًا غير مدعومة بعد.", "Düzenleme satır satır yapılır: metin bir sonraki satıra kaymaz. Döndürülmüş metin ve taranmış sayfalar henüz desteklenmiyor.", "Bearbeitet wird Zeile für Zeile: Text fließt nicht in die nächste Zeile. Gedrehter Text und gescannte Seiten werden noch nicht unterstützt.", "Se edita una línea cada vez: el texto no pasa a la línea siguiente. El texto girado y las páginas escaneadas aún no son compatibles."],
["Home", "الرئيسية", "Ana sayfa", "Startseite", "Inicio"],
["Privacy", "الخصوصية", "Gizlilik", "Datenschutz", "Privacidad"],
["Terms", "الشروط", "Şartlar", "Nutzungsbedingungen", "Términos"],
["Licenses", "التراخيص", "Lisanslar", "Lizenzen", "Licencias"],
["ExactPDFEdit home", "الصفحة الرئيسية لـ ExactPDFEdit", "ExactPDFEdit ana sayfa", "ExactPDFEdit Startseite", "Inicio de ExactPDFEdit"],
["@howto",
 '<li><b>تعديل</b>: انقر على سطر نص، اكتب، ثم اضغط Enter. ‏Esc يلغي.</li><li><b>اسحب</b> السطر لنقله. اللوحة تغيّر خطه وحجمه ولونه والعريض والمائل والمحاذاة.</li><li>انقر على <b>صورة</b> لنقلها أو تغيير حجمها أو تدويرها أو قلبها أو تخفيفها أو استبدالها أو تغيير طبقتها.</li><li>مفاتيح الأسهم تحرّك العنصر المحدد (مع Shift خطوات أكبر). <b>Delete</b> يحذفه.</li><li>اختصارات: <kbd><span class="kmod">Ctrl</span>+Z</kbd> تراجع، <kbd><span class="kmod">Ctrl</span>+Shift+Z</kbd> إعادة، <kbd><span class="kmod">Ctrl</span>+S</kbd> تنزيل، <kbd><span class="kmod">Ctrl</span>+O</kbd> فتح، <kbd><span class="kmod">Ctrl</span>+ +/−/0</kbd> تكبير وتصغير، <kbd>E</kbd> تعديل، <kbd>T</kbd> إضافة نص، <kbd>I</kbd> إضافة صورة، <kbd>Esc</kbd> إلغاء التحديد.</li><li><b>إضافة نص</b>: اسحب مربعًا على الصفحة (يلتف النص داخله) أو انقر فقط لسطر واحد. داخل المربع، Enter يبدأ سطرًا جديدًا وCtrl+Enter (أو النقر خارجه) ينهي الكتابة؛ في السطر الواحد Enter ينهي وShift+Enter يضيف سطرًا. انقر <b>إضافة نص</b> مرة أخرى أو اضغط Esc للتوقف.</li><li><b>إضافة صورة</b>: اختر PNG أو JPG، ثم اسحب مربعًا على الصفحة.</li><li><b>توقيع</b>: ارسم توقيعك أو اكتبه أو ارفعه، ثم اسحب مربعًا في مكانه. إذا سجّلت الدخول يمكنك حفظه للمرة القادمة.</li><li><b>حفظ</b> يحتفظ بالملف في حسابك (مجانًا) لتفتحه لاحقًا من <a href="/files">ملفاتي</a>.</li><li><b>إضافة صفحة</b> تضيف صفحة فارغة بعد الصفحة التي تشاهدها. فوق كل صفحة رابط "حذف الصفحة".</li>',
 '<li><b>Düzenle</b>: bir metin satırına tıklayın, yazın ve Enter\'a basın. Esc iptal eder.</li><li>Bir satırı taşımak için <b>sürükleyin</b>. Panel yazı tipini, boyutunu, rengini, kalın, italik ve hizalamayı değiştirir.</li><li>Bir <b>resme</b> tıklayarak taşıyın, boyutlandırın, döndürün, çevirin, soldurun, değiştirin veya katmanını ayarlayın.</li><li>Ok tuşları seçimi kaydırır (Shift ile daha büyük adımlar). <b>Delete</b> siler.</li><li>Kısayollar: <kbd><span class="kmod">Ctrl</span>+Z</kbd> geri al, <kbd><span class="kmod">Ctrl</span>+Shift+Z</kbd> yinele, <kbd><span class="kmod">Ctrl</span>+S</kbd> indir, <kbd><span class="kmod">Ctrl</span>+O</kbd> aç, <kbd><span class="kmod">Ctrl</span>+ +/−/0</kbd> yakınlaştır, <kbd>E</kbd> düzenle, <kbd>T</kbd> metin ekle, <kbd>I</kbd> resim ekle, <kbd>Esc</kbd> seçimi kaldır.</li><li><b>Metin ekle</b>: sayfada bir kutu çizin (metin içinde kayar) veya tek satır için tıklayın. Çizilen kutuda Enter yeni satır açar, Ctrl+Enter (veya dışarı tıklamak) bitirir; tek satırda Enter bitirir, Shift+Enter satır ekler. Durmak için <b>Metin ekle</b>\'ye tekrar tıklayın veya Esc\'ye basın.</li><li><b>Resim ekle</b>: PNG veya JPG seçin, sonra sayfada bir kutu çizin.</li><li><b>İmzala</b>: imzanızı çizin, yazın veya yükleyin, sonra yerine bir kutu sürükleyin. Giriş yaptıysanız sonraki sefer için kaydedebilirsiniz.</li><li><b>Kaydet</b> PDF\'yi hesabınızda (ücretsiz) tutar; <a href="/files">Dosyalarım</a>\'dan yeniden açabilirsiniz.</li><li><b>Sayfa ekle</b>, baktığınız sayfanın arkasına boş bir sayfa ekler. Her sayfanın üstünde bir "Sayfayı sil" bağlantısı vardır.</li>',
 '<li><b>Bearbeiten</b>: Textzeile anklicken, tippen, Enter drücken. Esc bricht ab.</li><li>Eine Zeile <b>ziehen</b>, um sie zu verschieben. Im Bereich ändern Sie Schrift, Größe, Farbe, Fett, Kursiv und Ausrichtung.</li><li>Ein <b>Bild</b> anklicken, um es zu verschieben, zu skalieren, zu drehen, zu spiegeln, abzublenden, zu ersetzen oder die Ebene zu ändern.</li><li>Pfeiltasten verschieben die Auswahl (mit Umschalt in größeren Schritten). <b>Entf</b> löscht sie.</li><li>Tastenkürzel: <kbd><span class="kmod">Strg</span>+Z</kbd> rückgängig, <kbd><span class="kmod">Strg</span>+Umschalt+Z</kbd> wiederholen, <kbd><span class="kmod">Strg</span>+S</kbd> herunterladen, <kbd><span class="kmod">Strg</span>+O</kbd> öffnen, <kbd><span class="kmod">Strg</span>+ +/−/0</kbd> zoomen, <kbd>E</kbd> bearbeiten, <kbd>T</kbd> Text hinzufügen, <kbd>I</kbd> Bild hinzufügen, <kbd>Esc</kbd> Auswahl aufheben.</li><li><b>Text hinzufügen</b>: ein Feld auf der Seite aufziehen (der Text bricht darin um) oder für eine Zeile einfach klicken. Im Feld beginnt Enter eine neue Zeile, Strg+Enter (oder ein Klick daneben) beendet; bei einer Zeile beendet Enter und Umschalt+Enter fügt eine Zeile hinzu. Erneut auf <b>Text hinzufügen</b> klicken oder Esc drücken, um aufzuhören.</li><li><b>Bild hinzufügen</b>: PNG oder JPG wählen und dann ein Feld auf der Seite aufziehen.</li><li><b>Unterschreiben</b>: Unterschrift zeichnen, tippen oder hochladen und ein Feld an die richtige Stelle ziehen. Angemeldet können Sie sie für das nächste Mal speichern.</li><li><b>Speichern</b> legt das PDF in Ihrem Konto ab (kostenlos), damit Sie es unter <a href="/files">Meine Dateien</a> wieder öffnen können.</li><li><b>Seite hinzufügen</b> fügt nach der angezeigten Seite eine leere Seite ein. Über jeder Seite steht ein Link „Seite löschen".</li>',
 '<li><b>Editar</b>: haz clic en una línea de texto, escribe y pulsa Intro. Esc cancela.</li><li><b>Arrastra</b> una línea para moverla. El panel cambia su fuente, tamaño, color, negrita, cursiva y alineación.</li><li>Haz clic en una <b>imagen</b> para moverla, redimensionarla, girarla, voltearla, difuminarla, reemplazarla o cambiar su capa.</li><li>Las flechas del teclado mueven la selección (con Mayús, pasos más grandes). <b>Supr</b> la elimina.</li><li>Atajos: <kbd><span class="kmod">Ctrl</span>+Z</kbd> deshacer, <kbd><span class="kmod">Ctrl</span>+Mayús+Z</kbd> rehacer, <kbd><span class="kmod">Ctrl</span>+S</kbd> descargar, <kbd><span class="kmod">Ctrl</span>+O</kbd> abrir, <kbd><span class="kmod">Ctrl</span>+ +/−/0</kbd> zoom, <kbd>E</kbd> editar, <kbd>T</kbd> añadir texto, <kbd>I</kbd> añadir imagen, <kbd>Esc</kbd> quitar selección.</li><li><b>Añadir texto</b>: dibuja un cuadro en la página (el texto se ajusta dentro) o haz clic para una sola línea. En un cuadro, Intro empieza una línea nueva y Ctrl+Intro (o hacer clic fuera) termina; en una línea, Intro termina y Mayús+Intro añade otra línea. Vuelve a pulsar <b>Añadir texto</b> o Esc para parar.</li><li><b>Añadir imagen</b>: elige un PNG o JPG y dibuja un cuadro en la página.</li><li><b>Firmar</b>: dibuja, escribe o sube tu firma y arrastra un cuadro donde va. Con sesión iniciada puedes guardarla para la próxima vez.</li><li><b>Guardar</b> conserva el PDF en tu cuenta (gratis) para volver a abrirlo desde <a href="/files">Mis archivos</a>.</li><li><b>Añadir página</b> inserta una página en blanco después de la que estás viendo. Cada página tiene un enlace "Eliminar página" encima.</li>'],
["@know1", "النص القديم يُحذف فعلًا من الملف، ولا يُخفى تحت مربع أبيض.", "Eski metin dosyadan gerçekten silinir, beyaz bir kutunun altına gizlenmez.", "Alter Text wird wirklich aus der Datei entfernt und nicht unter einem weißen Feld versteckt.", "El texto antiguo se elimina de verdad del archivo, no se esconde bajo un recuadro blanco."],
["@know2", "معظم ملفات PDF تحتوي فقط على الحروف التي تستخدمها (خط \"جزئي\"). إذا كتبت حرفًا غير موجود في الملف، يتحول ذلك السطر إلى أقرب خط قياسي (Helvetica أو Times أو Courier) ونخبرك بذلك.", "Çoğu PDF yalnızca kullandığı harfleri içerir (\"alt küme\" yazı tipi). Dosyada olmayan bir harf yazarsanız o satır en yakın standart yazı tipine (Helvetica, Times veya Courier) geçer ve size bildiririz.", "Die meisten PDFs betten nur die verwendeten Buchstaben ein (eine „Teilmenge\" der Schrift). Tippen Sie einen Buchstaben, der nicht in der Datei ist, wechselt diese Zeile zur nächstliegenden Standardschrift (Helvetica, Times oder Courier), und wir sagen es Ihnen.", "La mayoría de los PDF solo incrustan las letras que usan (una fuente \"subconjunto\"). Si escribes una letra que no está en el archivo, esa línea pasa a la fuente estándar más parecida (Helvetica, Times o Courier) y te lo indicamos."],
["@know3", "<b>العربية</b> تُكتب من اليمين إلى اليسار بحروف متصلة بشكل صحيح، ويمكن مزجها مع الإنجليزية والأرقام. الكلمات العربية الجديدة تُكتب بخط Noto Naskh Arabic أو Noto Sans Arabic (حسب نمط السطر الأصلي)، لأن خط الملف العربي لا يمكن إعادة استخدامه لكلمات جديدة.", "<b>Arapça</b> sağdan sola, harfleri doğru şekilde bitişik yazılır ve Türkçe ile rakamlarla karışabilir. Yeni Arapça kelimeler Noto Naskh Arabic veya Noto Sans Arabic ile yazılır (orijinal stile göre), çünkü dosyanın kendi Arapça yazı tipi yeni kelimeler için kullanılamaz.", "<b>Arabisch</b> wird von rechts nach links mit korrekt verbundenen Buchstaben geschrieben und lässt sich mit lateinischer Schrift und Zahlen mischen. Neue arabische Wörter nutzen Noto Naskh Arabic oder Noto Sans Arabic (passend zum Originalstil), weil die arabische Schrift der Datei für neue Wörter nicht wiederverwendet werden kann.", "El <b>árabe</b> se escribe de derecha a izquierda con las letras bien enlazadas y se puede mezclar con texto latino y números. Las palabras nuevas en árabe usan Noto Naskh Arabic o Noto Sans Arabic (según el estilo original), porque la fuente árabe del archivo no se puede reutilizar para palabras nuevas."],
// Short labels where German words are too long for the phone toolbar (others use the normal words).
["@olbl-up", "", "", "Öffnen", ""],
["@mb-edit", "", "", "Ändern", ""],
["@mb-sign", "", "", "Signatur", ""],
["@mb-undo", "", "", "Zurück", ""],
["@mb-dl", "", "", "Download", ""],
// ---- editor messages
["Loading fonts for this language…", "جارٍ تحميل خطوط هذه اللغة…", "Bu dilin yazı tipleri yükleniyor…", "Schriften für diese Sprache werden geladen…", "Cargando las fuentes de este idioma…"],
["Loading the editing engine… {a} of {b} MB (one time)", "جارٍ تحميل محرّك التعديل… {a} من {b} ميغابايت (مرة واحدة فقط)", "Düzenleme motoru yükleniyor… {a} / {b} MB (yalnızca bir kez)", "Bearbeitungs-Engine wird geladen… {a} von {b} MB (nur einmal)", "Cargando el motor de edición… {a} de {b} MB (solo una vez)"],
["Ready. Drop a PDF anywhere on this page.", "جاهز. أفلت ملف PDF في أي مكان في هذه الصفحة.", "Hazır. Bu sayfanın herhangi bir yerine bir PDF bırakın.", "Bereit. Legen Sie ein PDF irgendwo auf dieser Seite ab.", "Listo. Suelta un PDF en cualquier parte de esta página."],
["The editing engine could not load in this browser ({err}). Try a recent Chrome, Edge, Firefox or Safari.", "تعذّر تحميل محرّك التعديل في هذا المتصفح ({err}). جرّب إصدارًا حديثًا من Chrome أو Edge أو Firefox أو Safari.", "Düzenleme motoru bu tarayıcıda yüklenemedi ({err}). Güncel bir Chrome, Edge, Firefox veya Safari deneyin.", "Die Bearbeitungs-Engine konnte in diesem Browser nicht geladen werden ({err}). Versuchen Sie ein aktuelles Chrome, Edge, Firefox oder Safari.", "El motor de edición no se pudo cargar en este navegador ({err}). Prueba con una versión reciente de Chrome, Edge, Firefox o Safari."],
["Still loading the engine, one moment…", "ما زال المحرّك قيد التحميل، لحظة من فضلك…", "Motor hâlâ yükleniyor, bir saniye…", "Die Engine lädt noch, einen Moment…", "El motor aún se está cargando, un momento…"],
["Couldn't open this file: {err}", "تعذّر فتح هذا الملف: {err}", "Bu dosya açılamadı: {err}", "Diese Datei konnte nicht geöffnet werden: {err}", "No se pudo abrir este archivo: {err}"],
["Please choose a PDF file.", "يرجى اختيار ملف PDF.", "Lütfen bir PDF dosyası seçin.", "Bitte wählen Sie eine PDF-Datei.", "Elige un archivo PDF."],
["Opened {name} · {n} pages. Click any text to edit it.", "تم فتح {name} · {n} صفحات. انقر على أي نص لتعديله.", "{name} açıldı · {n} sayfa. Düzenlemek için herhangi bir metne tıklayın.", "{name} geöffnet · {n} Seiten. Klicken Sie auf einen Text, um ihn zu bearbeiten.", "Abierto {name} · {n} páginas. Haz clic en cualquier texto para editarlo."],
["Opened {name} · 1 page. Click any text to edit it.", "تم فتح {name} · صفحة واحدة. انقر على أي نص لتعديله.", "{name} açıldı · 1 sayfa. Düzenlemek için herhangi bir metne tıklayın.", "{name} geöffnet · 1 Seite. Klicken Sie auf einen Text, um ihn zu bearbeiten.", "Abierto {name} · 1 página. Haz clic en cualquier texto para editarlo."],
["Page {a} of {b}", "صفحة {a} من {b}", "Sayfa {a} / {b}", "Seite {a} von {b}", "Página {a} de {b}"],
["+ Page after", "+ صفحة بعدها", "+ Arkasına sayfa", "+ Seite danach", "+ Página después"],
["Insert a blank page after this one", "أدرج صفحة فارغة بعد هذه الصفحة", "Bu sayfanın arkasına boş sayfa ekle", "Leere Seite nach dieser einfügen", "Insertar una página en blanco después de esta"],
["Delete page", "حذف الصفحة", "Sayfayı sil", "Seite löschen", "Eliminar página"],
["Delete this page (Undo brings it back)", "احذف هذه الصفحة (التراجع يعيدها)", "Bu sayfayı sil (Geri al geri getirir)", "Diese Seite löschen (Rückgängig holt sie zurück)", "Eliminar esta página (Deshacer la recupera)"],
["That didn't work: {err}", "لم تنجح العملية: {err}", "Bu işe yaramadı: {err}", "Das hat nicht funktioniert: {err}", "No ha funcionado: {err}"],
["Open a PDF first.", "افتح ملف PDF أولًا.", "Önce bir PDF açın.", "Öffnen Sie zuerst ein PDF.", "Abre primero un PDF."],
["Blank page added as page {n}. Use Add text or Add image to fill it.", "أُضيفت صفحة فارغة برقم {n}. استخدم إضافة نص أو إضافة صورة لملئها.", "{n}. sayfa olarak boş sayfa eklendi. Doldurmak için Metin ekle veya Resim ekle'yi kullanın.", "Leere Seite als Seite {n} eingefügt. Füllen Sie sie mit Text hinzufügen oder Bild hinzufügen.", "Página en blanco añadida como página {n}. Usa Añadir texto o Añadir imagen para rellenarla."],
["Page {n} deleted. Undo brings it back.", "حُذفت الصفحة {n}. التراجع يعيدها.", "{n}. sayfa silindi. Geri al geri getirir.", "Seite {n} gelöscht. Rückgängig holt sie zurück.", "Página {n} eliminada. Deshacer la recupera."],
["Image · click to select", "صورة · انقر لتحديدها", "Resim · seçmek için tıklayın", "Bild · zum Auswählen klicken", "Imagen · haz clic para seleccionarla"],
["Text box · click to edit, drag to move", "مربع نص · انقر للتعديل واسحب للنقل", "Metin kutusu · düzenlemek için tıklayın, taşımak için sürükleyin", "Textfeld · klicken zum Bearbeiten, ziehen zum Verschieben", "Cuadro de texto · haz clic para editar, arrastra para mover"],
["Rotated text can't be edited yet", "لا يمكن تعديل النص المائل بعد", "Döndürülmüş metin henüz düzenlenemiyor", "Gedrehter Text kann noch nicht bearbeitet werden", "El texto girado aún no se puede editar"],
["Move", "تحريك", "Taşı", "Verschieben", "Mover"],
["Move left", "تحريك لليسار", "Sola taşı", "Nach links", "Mover a la izquierda"],
["Move up", "تحريك للأعلى", "Yukarı taşı", "Nach oben", "Mover arriba"],
["Move down", "تحريك للأسفل", "Aşağı taşı", "Nach unten", "Mover abajo"],
["Move right", "تحريك لليمين", "Sağa taşı", "Nach rechts", "Mover a la derecha"],
["Selected text", "النص المحدد", "Seçili metin", "Ausgewählter Text", "Texto seleccionado"],
["Font", "الخط", "Yazı tipi", "Schrift", "Fuente"],
["Original: {font}", "الأصلي: {font}", "Orijinal: {font}", "Original: {font}", "Original: {font}"],
["Font size (pt)", "حجم الخط (نقطة)", "Yazı boyutu (pt)", "Schriftgröße (pt)", "Tamaño de fuente (pt)"],
["Text colour", "لون النص", "Metin rengi", "Textfarbe", "Color del texto"],
["Bold", "عريض", "Kalın", "Fett", "Negrita"],
["Italic", "مائل", "İtalik", "Kursiv", "Cursiva"],
["Align left", "محاذاة لليسار", "Sola hizala", "Linksbündig", "Alinear a la izquierda"],
["Centre", "توسيط", "Ortala", "Zentriert", "Centrar"],
["Align right", "محاذاة لليمين", "Sağa hizala", "Rechtsbündig", "Alinear a la derecha"],
["Size (pt)", "الحجم (نقطة)", "Boyut (pt)", "Größe (pt)", "Tamaño (pt)"],
["Colour", "اللون", "Renk", "Farbe", "Color"],
["Edit text", "تعديل النص", "Metni düzenle", "Text bearbeiten", "Editar texto"],
["Delete", "حذف", "Sil", "Löschen", "Eliminar"],
["Text removed.", "حُذف النص.", "Metin silindi.", "Text entfernt.", "Texto eliminado."],
["Drag the line to move it. Alignment sets which edge stays put when the text gets longer or shorter.", "اسحب السطر لنقله. المحاذاة تحدد أي طرف يبقى ثابتًا عندما يطول النص أو يقصر.", "Taşımak için satırı sürükleyin. Hizalama, metin uzayıp kısaldığında hangi kenarın sabit kalacağını belirler.", "Ziehen Sie die Zeile, um sie zu verschieben. Die Ausrichtung bestimmt, welche Kante fest bleibt, wenn der Text länger oder kürzer wird.", "Arrastra la línea para moverla. La alineación decide qué borde se queda fijo cuando el texto se alarga o se acorta."],
["Selected image", "الصورة المحددة", "Seçili resim", "Ausgewähltes Bild", "Imagen seleccionada"],
["Width (pt)", "العرض (نقطة)", "Genişlik (pt)", "Breite (pt)", "Ancho (pt)"],
["Height (pt)", "الارتفاع (نقطة)", "Yükseklik (pt)", "Höhe (pt)", "Alto (pt)"],
["Keep proportions", "حافظ على النسب", "Oranları koru", "Proportionen beibehalten", "Mantener proporciones"],
["Rotation (degrees)", "الدوران (درجات)", "Döndürme (derece)", "Drehung (Grad)", "Giro (grados)"],
["Rotation (°)", "الدوران (°)", "Döndürme (°)", "Drehung (°)", "Giro (°)"],
["Opacity", "الشفافية", "Opaklık", "Deckkraft", "Opacidad"],
["Rotate left 90°", "تدوير لليسار 90°", "Sola 90° döndür", "90° nach links drehen", "Girar 90° a la izquierda"],
["Rotate right 90°", "تدوير لليمين 90°", "Sağa 90° döndür", "90° nach rechts drehen", "Girar 90° a la derecha"],
["Flip horizontally", "قلب أفقي", "Yatay çevir", "Horizontal spiegeln", "Voltear horizontalmente"],
["Flip vertically", "قلب عمودي", "Dikey çevir", "Vertikal spiegeln", "Voltear verticalmente"],
["Front", "للأمام", "Öne", "Vorne", "Delante"],
["Back", "للخلف", "Arkaya", "Hinten", "Detrás"],
["Bring to front (above text)", "إحضار للأمام (فوق النص)", "Öne getir (metnin üstüne)", "Nach vorne (über den Text)", "Traer al frente (sobre el texto)"],
["Send to back (behind text)", "إرسال للخلف (خلف النص)", "Arkaya gönder (metnin arkasına)", "Nach hinten (hinter den Text)", "Enviar al fondo (detrás del texto)"],
["Replace image…", "استبدال الصورة…", "Resmi değiştir…", "Bild ersetzen…", "Reemplazar imagen…"],
["Image removed.", "حُذفت الصورة.", "Resim silindi.", "Bild entfernt.", "Imagen eliminada."],
["Copy", "نسخ", "Kopyala", "Kopieren", "Copiar"],
["Duplicate", "تكرار", "Çoğalt", "Duplizieren", "Duplicar"],
["Paste", "لصق", "Yapıştır", "Einfügen", "Pegar"],
["Paste image here", "الصق الصورة هنا", "Resmi buraya yapıştır", "Bild hier einfügen", "Pegar imagen aquí"],
["Paste the copied image on this page", "الصق الصورة المنسوخة في هذه الصفحة", "Kopyalanan resmi bu sayfaya yapıştır", "Das kopierte Bild auf dieser Seite einfügen", "Pega la imagen copiada en esta página"],
["Image copied. Press {k} or use Paste image on any page.", "نُسخت الصورة. اضغط {k} أو استخدم «الصق الصورة هنا» في أي صفحة.", "Resim kopyalandı. {k} tuşuna basın veya herhangi bir sayfada «Resmi buraya yapıştır»ı kullanın.", "Bild kopiert. Drücken Sie {k} oder nutzen Sie „Bild hier einfügen“ auf einer beliebigen Seite.", "Imagen copiada. Pulsa {k} o usa «Pegar imagen aquí» en cualquier página."],
["Image pasted.", "لُصقت الصورة.", "Resim yapıştırıldı.", "Bild eingefügt.", "Imagen pegada."],
["This image can't be copied.", "لا يمكن نسخ هذه الصورة.", "Bu resim kopyalanamıyor.", "Dieses Bild kann nicht kopiert werden.", "Esta imagen no se puede copiar."],
["Drag the image to move it, the square handles to resize (corners keep proportions; hold Shift to stretch), and the round handle to rotate (hold Shift for 15° steps).", "اسحب الصورة لنقلها، والمقابض المربعة لتغيير حجمها (الزوايا تحافظ على النسب؛ اضغط Shift للمطّ)، والمقبض الدائري لتدويرها (اضغط Shift لخطوات 15°).", "Taşımak için resmi, boyutlandırmak için kare tutamaçları (köşeler oranı korur; esnetmek için Shift basılı tutun), döndürmek için yuvarlak tutamacı sürükleyin (15° adımlar için Shift).", "Ziehen Sie das Bild zum Verschieben, die eckigen Griffe zum Skalieren (Ecken behalten die Proportionen; Umschalt zum Strecken) und den runden Griff zum Drehen (Umschalt für 15°-Schritte).", "Arrastra la imagen para moverla, los tiradores cuadrados para cambiar su tamaño (las esquinas mantienen las proporciones; Mayús para estirar) y el tirador redondo para girarla (Mayús para pasos de 15°)."],
["Couldn't load the fonts for this language: {err}", "تعذّر تحميل خطوط هذه اللغة: {err}", "Bu dilin yazı tipleri yüklenemedi: {err}", "Die Schriften für diese Sprache konnten nicht geladen werden: {err}", "No se pudieron cargar las fuentes de este idioma: {err}"],
["Kept the original font ({font}).", "حافظنا على الخط الأصلي ({font}).", "Orijinal yazı tipi korundu ({font}).", "Originalschrift beibehalten ({font}).", "Se conservó la fuente original ({font})."],
["Written with the Noto font for this language.", "كُتب بخط Noto الخاص بهذه اللغة.", "Bu dil için Noto yazı tipiyle yazıldı.", "Mit der Noto-Schrift für diese Sprache geschrieben.", "Escrito con la fuente Noto de este idioma."],
["Arabic written right-to-left with joined letters, in {font} (the file's own Arabic font can't be reused for new words).", "كُتبت العربية من اليمين إلى اليسار بحروف متصلة، بخط {font} (لا يمكن إعادة استخدام الخط العربي الموجود في الملف لكلمات جديدة).", "Arapça sağdan sola, bitişik harflerle {font} ile yazıldı (dosyanın kendi Arapça yazı tipi yeni kelimeler için kullanılamaz).", "Arabisch von rechts nach links mit verbundenen Buchstaben in {font} geschrieben (die arabische Schrift der Datei kann für neue Wörter nicht verwendet werden).", "Árabe escrito de derecha a izquierda con letras enlazadas, en {font} (la fuente árabe del archivo no se puede reutilizar para palabras nuevas)."],
["The new text is {n} pt wider than before; check it doesn't overlap.", "النص الجديد أعرض من السابق بـ {n} نقطة؛ تأكد أنه لا يتداخل مع غيره.", "Yeni metin öncekinden {n} pt daha geniş; üst üste binmediğini kontrol edin.", "Der neue Text ist {n} pt breiter als vorher; prüfen Sie, dass nichts überlappt.", "El texto nuevo es {n} pt más ancho que antes; comprueba que no se superponga."],
["same size as {f}", "بنفس مقاس {f}", "{f} ile aynı boyutta", "gleich breit wie {f}", "mismo tamaño que {f}"],
["The file only carries the letters it already used in {font}, and some of what you typed isn't among them, so this line now uses {fb}.", "الملف يحتوي فقط على الحروف التي استخدمها في {font}، وبعض ما كتبته ليس منها، لذلك أصبح هذا السطر بخط {fb}.", "Dosya yalnızca {font} içinde kullandığı harfleri taşıyor ve yazdıklarınızın bazıları bunların arasında yok; bu yüzden bu satır artık {fb} kullanıyor.", "Die Datei enthält nur die Buchstaben, die sie in {font} bereits verwendet, und manches, was Sie getippt haben, gehört nicht dazu. Diese Zeile nutzt daher jetzt {fb}.", "El archivo solo incluye las letras que ya usaba en {font}, y algunas de las que escribiste no están, así que esta línea ahora usa {fb}."],
["The file only carries the letters it already used in {font}, and some of what you typed isn't among them, so this line now uses {fb}, with Noto fonts for the other languages.", "الملف يحتوي فقط على الحروف التي استخدمها في {font}، وبعض ما كتبته ليس منها، لذلك أصبح هذا السطر بخط {fb}، مع خطوط Noto للغات الأخرى.", "Dosya yalnızca {font} içinde kullandığı harfleri taşıyor ve yazdıklarınızın bazıları bunların arasında yok; bu yüzden bu satır artık {fb} kullanıyor, diğer diller için Noto yazı tipleriyle.", "Die Datei enthält nur die Buchstaben, die sie in {font} bereits verwendet, und manches, was Sie getippt haben, gehört nicht dazu. Diese Zeile nutzt daher jetzt {fb}, mit Noto-Schriften für die anderen Sprachen.", "El archivo solo incluye las letras que ya usaba en {font}, y algunas de las que escribiste no están, así que esta línea ahora usa {fb}, con fuentes Noto para los otros idiomas."],
["Note: {chars} can't be shown and became \"?\".", "ملاحظة: لا يمكن عرض {chars} فأصبحت \"?\".", "Not: {chars} gösterilemiyor ve \"?\" oldu.", "Hinweis: {chars} kann nicht dargestellt werden und wurde zu \"?\".", "Nota: {chars} no se puede mostrar y se convirtió en \"?\"."],
["space", "مسافة", "boşluk", "Leerzeichen", "espacio"],
["some characters", "بعض الحروف", "bazı karakterler", "einige Zeichen", "algunos caracteres"],
["Now in {font}.", "الآن بخط {font}.", "Artık {font}.", "Jetzt in {font}.", "Ahora en {font}."],
["Arabic in {font}.", "العربية بخط {font}.", "Arapça, {font}.", "Arabisch in {font}.", "Árabe en {font}."],
["Moved.", "تم النقل.", "Taşındı.", "Verschoben.", "Movido."],
["Rotate", "تدوير", "Döndür", "Drehen", "Girar"],
["Image sent behind the text.", "أُرسلت الصورة خلف النص.", "Resim metnin arkasına gönderildi.", "Bild hinter den Text gestellt.", "Imagen enviada detrás del texto."],
["Image brought in front of the text.", "أُحضرت الصورة أمام النص.", "Resim metnin önüne getirildi.", "Bild vor den Text geholt.", "Imagen traída delante del texto."],
["Done. This image was drawn in a way that needed a wider removal; check nearby images.", "تم. هذه الصورة مرسومة بطريقة احتاجت حذفًا أوسع؛ تحقّق من الصور القريبة.", "Tamam. Bu resim daha geniş bir silme gerektiren bir şekilde çizilmiş; yakındaki resimleri kontrol edin.", "Erledigt. Dieses Bild war so gezeichnet, dass ein größerer Bereich entfernt werden musste; prüfen Sie Bilder in der Nähe.", "Hecho. Esta imagen estaba dibujada de forma que hubo que quitar una zona más amplia; revisa las imágenes cercanas."],
["That edit failed: {err}", "فشل هذا التعديل: {err}", "Bu düzenleme başarısız oldu: {err}", "Diese Änderung ist fehlgeschlagen: {err}", "Esa edición falló: {err}"],
["Nothing to undo.", "لا يوجد ما يمكن التراجع عنه.", "Geri alınacak bir şey yok.", "Nichts rückgängig zu machen.", "No hay nada que deshacer."],
["Nothing to redo.", "لا يوجد ما يمكن إعادته.", "Yinelenecek bir şey yok.", "Nichts zu wiederholen.", "No hay nada que rehacer."],
["Back to editing.", "عدت إلى التعديل.", "Düzenlemeye dönüldü.", "Zurück zum Bearbeiten.", "De vuelta a la edición."],
["Drag a box on the page for wrapped text, or click for a single line. Click Add text again (or Esc) to stop.", "اسحب مربعًا على الصفحة لنص ملتف، أو انقر لسطر واحد. انقر إضافة نص مرة أخرى (أو Esc) للتوقف.", "Kayan metin için sayfada bir kutu çizin veya tek satır için tıklayın. Durmak için Metin ekle'ye tekrar tıklayın (veya Esc).", "Ziehen Sie ein Feld für umbrechenden Text auf oder klicken Sie für eine Zeile. Erneut auf Text hinzufügen klicken (oder Esc), um aufzuhören.", "Dibuja un cuadro en la página para texto con ajuste o haz clic para una sola línea. Vuelve a pulsar Añadir texto (o Esc) para parar."],
["Drag a box on the page where the image should go (or just click).", "اسحب مربعًا على الصفحة حيث يجب أن تكون الصورة (أو انقر فقط).", "Resmin gideceği yere sayfada bir kutu çizin (veya sadece tıklayın).", "Ziehen Sie ein Feld an der Stelle auf, an der das Bild hin soll (oder klicken Sie einfach).", "Dibuja un cuadro en la página donde debe ir la imagen (o simplemente haz clic)."],
["Image added. Click it to select or delete.", "أُضيفت الصورة. انقر عليها لتحديدها أو حذفها.", "Resim eklendi. Seçmek veya silmek için tıklayın.", "Bild hinzugefügt. Klicken Sie darauf, um es auszuwählen oder zu löschen.", "Imagen añadida. Haz clic en ella para seleccionarla o eliminarla."],
["Nothing added. Click or drag on the page to start a text box, or press Esc to stop.", "لم يُضف شيء. انقر أو اسحب على الصفحة لبدء مربع نص، أو اضغط Esc للتوقف.", "Hiçbir şey eklenmedi. Metin kutusu başlatmak için sayfaya tıklayın veya sürükleyin ya da durmak için Esc'ye basın.", "Nichts hinzugefügt. Klicken oder ziehen Sie auf der Seite, um ein Textfeld zu beginnen, oder drücken Sie Esc.", "No se añadió nada. Haz clic o arrastra en la página para empezar un cuadro de texto, o pulsa Esc para parar."],
["Added. {chars} can't be shown in the standard fonts and became \"?\".", "تمت الإضافة. لا يمكن عرض {chars} بالخطوط القياسية فأصبحت \"?\".", "Eklendi. {chars} standart yazı tiplerinde gösterilemiyor ve \"?\" oldu.", "Hinzugefügt. {chars} kann in den Standardschriften nicht dargestellt werden und wurde zu \"?\".", "Añadido. {chars} no se puede mostrar con las fuentes estándar y se convirtió en \"?\"."],
["Text added. Ctrl+Z removes it; click it to edit, drag to move, drag its side handles to resize.", "أُضيف النص. Ctrl+Z يحذفه؛ انقر عليه للتعديل، واسحبه للنقل، واسحب مقابضه الجانبية لتغيير عرضه.", "Metin eklendi. Ctrl+Z kaldırır; düzenlemek için tıklayın, taşımak için sürükleyin, boyutlandırmak için yan tutamaçları sürükleyin.", "Text hinzugefügt. Strg+Z entfernt ihn; klicken zum Bearbeiten, ziehen zum Verschieben, seitliche Griffe ziehen zum Ändern der Breite.", "Texto añadido. Ctrl+Z lo quita; haz clic para editarlo, arrástralo para moverlo y arrastra sus tiradores laterales para cambiar su tamaño."],
["Text box removed.", "حُذف مربع النص.", "Metin kutusu silindi.", "Textfeld entfernt.", "Cuadro de texto eliminado."],
["Text box", "مربع نص", "Metin kutusu", "Textfeld", "Cuadro de texto"],
["Box width (pt), 0 = fit the text", "عرض المربع (نقطة)، 0 = بحجم النص", "Kutu genişliği (pt), 0 = metne sığdır", "Feldbreite (pt), 0 = an Text anpassen", "Ancho del cuadro (pt), 0 = ajustar al texto"],
["Box width (pt, 0 = fit text)", "عرض المربع (نقطة، 0 = بحجم النص)", "Kutu genişliği (pt, 0 = metne sığdır)", "Feldbreite (pt, 0 = an Text anpassen)", "Ancho del cuadro (pt, 0 = ajustar)"],
["Drag the box to move it and its side handles to make it wider or narrower; the text re-wraps. In a drawn box Enter starts a new line; Ctrl+Enter (⌘+Enter) or clicking outside finishes.", "اسحب المربع لنقله ومقابضه الجانبية لتوسيعه أو تضييقه؛ يعاد التفاف النص. داخل المربع Enter يبدأ سطرًا جديدًا؛ Ctrl+Enter (⌘+Enter) أو النقر خارجه ينهي.", "Taşımak için kutuyu, genişletmek veya daraltmak için yan tutamaçlarını sürükleyin; metin yeniden kayar. Çizilen kutuda Enter yeni satır açar; Ctrl+Enter (⌘+Enter) veya dışarı tıklamak bitirir.", "Ziehen Sie das Feld zum Verschieben und die seitlichen Griffe, um es breiter oder schmaler zu machen; der Text bricht neu um. Im Feld beginnt Enter eine neue Zeile; Strg+Enter (⌘+Enter) oder ein Klick daneben beendet.", "Arrastra el cuadro para moverlo y sus tiradores laterales para ensancharlo o estrecharlo; el texto se reajusta. En un cuadro, Intro empieza una línea nueva; Ctrl+Intro (⌘+Intro) o hacer clic fuera termina."],
["Couldn't build the PDF: {err}", "تعذّر إنشاء ملف PDF: {err}", "PDF oluşturulamadı: {err}", "Das PDF konnte nicht erstellt werden: {err}", "No se pudo crear el PDF: {err}"],
["Saved {name}", "تم حفظ {name}", "{name} kaydedildi", "{name} gespeichert", "Guardado {name}"],
["Download unavailable here ({err}).", "التنزيل غير متاح هنا ({err}).", "İndirme burada kullanılamıyor ({err}).", "Herunterladen ist hier nicht möglich ({err}).", "La descarga no está disponible aquí ({err})."],
["Downloaded {name}", "تم تنزيل {name}", "{name} indirildi", "{name} heruntergeladen", "Descargado {name}"],
["Page {a} of {b}. Jump to a page", "صفحة {a} من {b}. انتقل إلى صفحة", "Sayfa {a} / {b}. Bir sayfaya git", "Seite {a} von {b}. Zu einer Seite springen", "Página {a} de {b}. Ir a una página"],
["Sharing failed. Use Download instead.", "فشلت المشاركة. استخدم التنزيل بدلًا منها.", "Paylaşım başarısız oldu. Bunun yerine İndir'i kullanın.", "Teilen fehlgeschlagen. Nutzen Sie stattdessen Herunterladen.", "No se pudo compartir. Usa Descargar en su lugar."],
// ---- accounts, signing, saving
["That email and password don't match. Check them or reset your password.", "البريد الإلكتروني وكلمة المرور غير متطابقين. تحقّق منهما أو أعد تعيين كلمة المرور.", "E-posta ve şifre eşleşmiyor. Kontrol edin veya şifrenizi sıfırlayın.", "E-Mail und Passwort passen nicht zusammen. Prüfen Sie sie oder setzen Sie Ihr Passwort zurück.", "El correo y la contraseña no coinciden. Revísalos o restablece tu contraseña."],
["Please confirm your email first. We sent you a link when you signed up.", "يرجى تأكيد بريدك الإلكتروني أولًا. أرسلنا لك رابطًا عند التسجيل.", "Lütfen önce e-postanızı onaylayın. Kaydolduğunuzda size bir bağlantı gönderdik.", "Bitte bestätigen Sie zuerst Ihre E-Mail. Wir haben Ihnen bei der Registrierung einen Link geschickt.", "Confirma primero tu correo. Te enviamos un enlace al registrarte."],
["There is already an account with this email. Sign in instead.", "يوجد حساب بهذا البريد الإلكتروني بالفعل. سجّل الدخول بدلًا من ذلك.", "Bu e-postayla zaten bir hesap var. Bunun yerine giriş yapın.", "Mit dieser E-Mail gibt es bereits ein Konto. Melden Sie sich stattdessen an.", "Ya hay una cuenta con este correo. Inicia sesión."],
["Use a password of at least 8 characters.", "استخدم كلمة مرور من 8 أحرف على الأقل.", "En az 8 karakterli bir şifre kullanın.", "Verwenden Sie ein Passwort mit mindestens 8 Zeichen.", "Usa una contraseña de al menos 8 caracteres."],
["Too many attempts. Please wait a minute and try again.", "محاولات كثيرة. انتظر دقيقة ثم حاول مرة أخرى.", "Çok fazla deneme. Lütfen bir dakika bekleyip tekrar deneyin.", "Zu viele Versuche. Bitte warten Sie eine Minute und versuchen Sie es erneut.", "Demasiados intentos. Espera un minuto y vuelve a intentarlo."],
["You've reached the limit for your account. Delete some items to add more.", "وصلت إلى الحد المسموح لحسابك. احذف بعض العناصر لتضيف المزيد.", "Hesabınızın sınırına ulaştınız. Daha fazla eklemek için bazı öğeleri silin.", "Sie haben das Limit Ihres Kontos erreicht. Löschen Sie einige Einträge, um weitere hinzuzufügen.", "Has llegado al límite de tu cuenta. Elimina algunos elementos para añadir más."],
["Can't reach the server. Check your connection and try again.", "تعذّر الوصول إلى الخادم. تحقّق من اتصالك وحاول مرة أخرى.", "Sunucuya ulaşılamıyor. Bağlantınızı kontrol edip tekrar deneyin.", "Server nicht erreichbar. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.", "No se puede conectar con el servidor. Revisa tu conexión y vuelve a intentarlo."],
["Sign in", "تسجيل الدخول", "Giriş yap", "Anmelden", "Iniciar sesión"],
["Account", "الحساب", "Hesap", "Konto", "Cuenta"],
["My files", "ملفاتي", "Dosyalarım", "Meine Dateien", "Mis archivos"],
["My signatures", "تواقيعي", "İmzalarım", "Meine Unterschriften", "Mis firmas"],
["Account settings", "إعدادات الحساب", "Hesap ayarları", "Kontoeinstellungen", "Ajustes de la cuenta"],
["Sign out", "تسجيل الخروج", "Çıkış yap", "Abmelden", "Cerrar sesión"],
["Create a free account", "أنشئ حسابًا مجانيًا", "Ücretsiz hesap oluştur", "Kostenloses Konto erstellen", "Crea una cuenta gratis"],
["Create account", "إنشاء حساب", "Hesap oluştur", "Konto erstellen", "Crear cuenta"],
["Reset your password", "أعد تعيين كلمة المرور", "Şifrenizi sıfırlayın", "Passwort zurücksetzen", "Restablece tu contraseña"],
["Send reset link", "أرسل رابط إعادة التعيين", "Sıfırlama bağlantısı gönder", "Link zum Zurücksetzen senden", "Enviar enlace"],
["Name", "الاسم", "Ad", "Name", "Nombre"],
["What should we call you?", "بماذا نناديك؟", "Size nasıl hitap edelim?", "Wie sollen wir Sie nennen?", "¿Cómo te llamamos?"],
["Email", "البريد الإلكتروني", "E-posta", "E-Mail", "Correo electrónico"],
["Password", "كلمة المرور", "Şifre", "Passwort", "Contraseña"],
["At least 8 characters. By creating an account you agree to the <a href=\"/terms\">terms</a> and <a href=\"/privacy\">privacy policy</a>.", "8 أحرف على الأقل. بإنشاء حساب فإنك توافق على <a href=\"/terms\">الشروط</a> و<a href=\"/privacy\">سياسة الخصوصية</a>.", "En az 8 karakter. Hesap oluşturarak <a href=\"/terms\">şartları</a> ve <a href=\"/privacy\">gizlilik politikasını</a> kabul etmiş olursunuz.", "Mindestens 8 Zeichen. Mit dem Erstellen eines Kontos stimmen Sie den <a href=\"/terms\">Nutzungsbedingungen</a> und der <a href=\"/privacy\">Datenschutzerklärung</a> zu.", "Al menos 8 caracteres. Al crear una cuenta aceptas los <a href=\"/terms\">términos</a> y la <a href=\"/privacy\">política de privacidad</a>."],
["Forgot your password?", "نسيت كلمة المرور؟", "Şifrenizi mi unuttunuz?", "Passwort vergessen?", "¿Olvidaste tu contraseña?"],
["Back to sign in", "العودة لتسجيل الدخول", "Girişe dön", "Zurück zur Anmeldung", "Volver a iniciar sesión"],
["Please enter a valid email address.", "يرجى إدخال بريد إلكتروني صحيح.", "Lütfen geçerli bir e-posta adresi girin.", "Bitte geben Sie eine gültige E-Mail-Adresse ein.", "Introduce un correo electrónico válido."],
["One moment…", "لحظة…", "Bir saniye…", "Einen Moment…", "Un momento…"],
["Signed in.", "تم تسجيل الدخول.", "Giriş yapıldı.", "Angemeldet.", "Sesión iniciada."],
["Account created. You're signed in.", "تم إنشاء الحساب وتسجيل دخولك.", "Hesap oluşturuldu. Giriş yaptınız.", "Konto erstellt. Sie sind angemeldet.", "Cuenta creada. Has iniciado sesión."],
["Check your inbox: we sent a link to confirm your email. Then sign in here.", "تفقّد بريدك: أرسلنا رابطًا لتأكيد بريدك الإلكتروني. بعدها سجّل الدخول هنا.", "Gelen kutunuzu kontrol edin: e-postanızı onaylamak için bir bağlantı gönderdik. Sonra buradan giriş yapın.", "Sehen Sie in Ihr Postfach: Wir haben einen Link zur Bestätigung Ihrer E-Mail geschickt. Melden Sie sich danach hier an.", "Revisa tu bandeja de entrada: te enviamos un enlace para confirmar tu correo. Después inicia sesión aquí."],
["If that email has an account, a reset link is on its way.", "إذا كان لهذا البريد حساب، فرابط إعادة التعيين في طريقه إليك.", "Bu e-postanın bir hesabı varsa sıfırlama bağlantısı yolda.", "Wenn zu dieser E-Mail ein Konto existiert, ist ein Link zum Zurücksetzen unterwegs.", "Si ese correo tiene una cuenta, el enlace para restablecerla va de camino."],
["Accounts can't load here. Please try again on exactpdfedit.com.", "لا يمكن تحميل الحسابات هنا. حاول مرة أخرى على exactpdfedit.com.", "Hesaplar burada yüklenemiyor. Lütfen exactpdfedit.com'da tekrar deneyin.", "Konten können hier nicht geladen werden. Bitte versuchen Sie es auf exactpdfedit.com.", "Las cuentas no se pueden cargar aquí. Inténtalo en exactpdfedit.com."],
["Please sign in first.", "يرجى تسجيل الدخول أولًا.", "Lütfen önce giriş yapın.", "Bitte melden Sie sich zuerst an.", "Inicia sesión primero."],
["This file isn't in your account any more.", "هذا الملف لم يعد موجودًا في حسابك.", "Bu dosya artık hesabınızda değil.", "Diese Datei ist nicht mehr in Ihrem Konto.", "Este archivo ya no está en tu cuenta."],
["Close", "إغلاق", "Kapat", "Schließen", "Cerrar"],
["Accounts aren't available here. Use exactpdfedit.com.", "الحسابات غير متاحة هنا. استخدم exactpdfedit.com.", "Hesaplar burada kullanılamıyor. exactpdfedit.com'u kullanın.", "Konten sind hier nicht verfügbar. Nutzen Sie exactpdfedit.com.", "Las cuentas no están disponibles aquí. Usa exactpdfedit.com."],
["Sign in to continue", "سجّل الدخول للمتابعة", "Devam etmek için giriş yapın", "Zum Fortfahren anmelden", "Inicia sesión para continuar"],
["Your edits stay open while you sign in.", "تعديلاتك تبقى مفتوحة أثناء تسجيل الدخول.", "Giriş yaparken düzenlemeleriniz açık kalır.", "Ihre Änderungen bleiben offen, während Sie sich anmelden.", "Tus cambios siguen abiertos mientras inicias sesión."],
["Saving keeps this PDF in your free account so you can open it again later.", "الحفظ يُبقي هذا الملف في حسابك المجاني لتفتحه لاحقًا.", "Kaydetmek bu PDF'yi ücretsiz hesabınızda tutar, böylece daha sonra yeniden açabilirsiniz.", "Speichern legt dieses PDF in Ihrem kostenlosen Konto ab, damit Sie es später wieder öffnen können.", "Guardar conserva este PDF en tu cuenta gratuita para que puedas abrirlo más tarde."],
["Saving…", "جارٍ الحفظ…", "Kaydediliyor…", "Wird gespeichert…", "Guardando…"],
["Saved to My files: {name}", "حُفظ في ملفاتي: {name}", "Dosyalarım'a kaydedildi: {name}", "In Meine Dateien gespeichert: {name}", "Guardado en Mis archivos: {name}"],
["Couldn't save: {err}", "تعذّر الحفظ: {err}", "Kaydedilemedi: {err}", "Speichern fehlgeschlagen: {err}", "No se pudo guardar: {err}"],
["Keep your files", "احتفظ بملفاتك", "Dosyalarınızı saklayın", "Dateien behalten", "Guarda tus archivos"],
["Downloaded. Want to keep a copy?", "تم التنزيل. هل تريد الاحتفاظ بنسخة؟", "İndirildi. Bir kopyasını saklamak ister misiniz?", "Heruntergeladen. Möchten Sie eine Kopie behalten?", "Descargado. ¿Quieres guardar una copia?"],
["Keep your PDFs safe", "احفظ ملفاتك بأمان", "PDF'lerinizi güvende tutun", "Bewahren Sie Ihre PDFs sicher auf", "Guarda tus PDF de forma segura"],
["Create a free account to save your PDFs and signatures, and come back to them any time from any device.", "أنشئ حسابًا مجانيًا لحفظ ملفاتك وتواقيعك والرجوع إليها في أي وقت ومن أي جهاز.", "PDF'lerinizi ve imzalarınızı kaydetmek ve onlara istediğiniz zaman, her cihazdan dönmek için ücretsiz bir hesap oluşturun.", "Erstellen Sie ein kostenloses Konto, um Ihre PDFs und Unterschriften zu speichern und jederzeit auf jedem Gerät darauf zuzugreifen.", "Crea una cuenta gratis para guardar tus PDF y firmas, y volver a ellos cuando quieras desde cualquier dispositivo."],
["Create free account", "أنشئ حسابًا مجانيًا", "Ücretsiz hesap oluştur", "Kostenloses Konto erstellen", "Crear cuenta gratis"],
["Not now", "ليس الآن", "Şimdi değil", "Nicht jetzt", "Ahora no"],
["Don't show this again", "لا تُظهر هذا مرة أخرى", "Bunu bir daha gösterme", "Nicht mehr anzeigen", "No volver a mostrar"],
["Account ready. Saving this PDF to My files…", "الحساب جاهز. جارٍ حفظ هذا الملف في ملفاتي…", "Hesap hazır. Bu PDF Dosyalarım'a kaydediliyor…", "Konto bereit. Dieses PDF wird in Meine Dateien gespeichert…", "Cuenta lista. Guardando este PDF en Mis archivos…"],
["Create your free account", "أنشئ حسابك المجاني", "Ücretsiz hesabınızı oluşturun", "Erstellen Sie Ihr kostenloses Konto", "Crea tu cuenta gratis"],
["Your edits stay open while you sign up.", "تعديلاتك تبقى مفتوحة أثناء التسجيل.", "Kaydolurken düzenlemeleriniz açık kalır.", "Ihre Änderungen bleiben offen, während Sie sich registrieren.", "Tus cambios siguen abiertos mientras te registras."],
["Opening your saved file…", "جارٍ فتح ملفك المحفوظ…", "Kayıtlı dosyanız açılıyor…", "Ihre gespeicherte Datei wird geöffnet…", "Abriendo tu archivo guardado…"],
["Couldn't open the saved file: {err}", "تعذّر فتح الملف المحفوظ: {err}", "Kayıtlı dosya açılamadı: {err}", "Die gespeicherte Datei konnte nicht geöffnet werden: {err}", "No se pudo abrir el archivo guardado: {err}"],
["This file is saved in an account.", "هذا الملف محفوظ في حساب.", "Bu dosya bir hesapta kayıtlı.", "Diese Datei ist in einem Konto gespeichert.", "Este archivo está guardado en una cuenta."],
["Open a PDF first, then add your signature.", "افتح ملف PDF أولًا ثم أضف توقيعك.", "Önce bir PDF açın, sonra imzanızı ekleyin.", "Öffnen Sie zuerst ein PDF und fügen Sie dann Ihre Unterschrift hinzu.", "Abre primero un PDF y luego añade tu firma."],
["Add your signature", "أضف توقيعك", "İmzanızı ekleyin", "Unterschrift hinzufügen", "Añade tu firma"],
["Draw", "رسم", "Çiz", "Zeichnen", "Dibujar"],
["Type", "كتابة", "Yaz", "Tippen", "Escribir"],
["Ink", "الحبر", "Mürekkep", "Tinte", "Tinta"],
["Black ink", "حبر أسود", "Siyah mürekkep", "Schwarze Tinte", "Tinta negra"],
["Blue ink", "حبر أزرق", "Mavi mürekkep", "Blaue Tinte", "Tinta azul"],
["Red ink", "حبر أحمر", "Kırmızı mürekkep", "Rote Tinte", "Tinta roja"],
["Save to my account", "احفظه في حسابي", "Hesabıma kaydet", "In meinem Konto speichern", "Guardar en mi cuenta"],
["Save for next time (sign in)", "احفظه للمرة القادمة (سجّل الدخول)", "Sonraki sefer için kaydet (giriş yapın)", "Für nächstes Mal speichern (Anmeldung)", "Guardar para la próxima vez (inicia sesión)"],
["Language", "اللغة", "Dil", "Sprache", "Idioma"],
["Changing the language reloads the editor and closes this PDF. Download or save it first. Continue?", "تغيير اللغة يعيد تحميل المحرّر ويغلق هذا الملف. نزّله أو احفظه أولًا. هل تريد المتابعة؟", "Dili değiştirmek düzenleyiciyi yeniden yükler ve bu PDF'yi kapatır. Önce indirin veya kaydedin. Devam edilsin mi?", "Ein Sprachwechsel lädt den Editor neu und schließt dieses PDF. Laden Sie es vorher herunter oder speichern Sie es. Fortfahren?", "Cambiar el idioma recarga el editor y cierra este PDF. Descárgalo o guárdalo antes. ¿Continuar?"],
["Cancel", "إلغاء", "İptal", "Abbrechen", "Cancelar"],
["Place signature", "ضع التوقيع", "İmzayı yerleştir", "Unterschrift platzieren", "Colocar firma"],
["Your saved signatures", "تواقيعك المحفوظة", "Kayıtlı imzalarınız", "Ihre gespeicherten Unterschriften", "Tus firmas guardadas"],
["Use this signature", "استخدم هذا التوقيع", "Bu imzayı kullan", "Diese Unterschrift verwenden", "Usar esta firma"],
["Couldn't load that signature: {err}", "تعذّر تحميل هذا التوقيع: {err}", "Bu imza yüklenemedi: {err}", "Diese Unterschrift konnte nicht geladen werden: {err}", "No se pudo cargar esa firma: {err}"],
["Sign above the line with your mouse, finger or pen", "وقّع فوق الخط بالماوس أو بإصبعك أو بالقلم", "Fare, parmak veya kalemle çizginin üstüne imzalayın", "Unterschreiben Sie über der Linie mit Maus, Finger oder Stift", "Firma sobre la línea con el ratón, el dedo o un lápiz"],
["Clear", "مسح", "Temizle", "Löschen", "Borrar"],
["Your name", "اسمك", "Adınız", "Ihr Name", "Tu nombre"],
["Type your name", "اكتب اسمك", "Adınızı yazın", "Namen eingeben", "Escribe tu nombre"],
["Choose a photo or scan of your signature (PNG or JPG).", "اختر صورة أو مسحًا ضوئيًا لتوقيعك (PNG أو JPG).", "İmzanızın bir fotoğrafını veya taramasını seçin (PNG veya JPG).", "Wählen Sie ein Foto oder einen Scan Ihrer Unterschrift (PNG oder JPG).", "Elige una foto o un escaneo de tu firma (PNG o JPG)."],
["A white background is made transparent.", "الخلفية البيضاء تصبح شفافة.", "Beyaz arka plan şeffaf yapılır.", "Ein weißer Hintergrund wird transparent.", "El fondo blanco se vuelve transparente."],
["Your signature", "توقيعك", "İmzanız", "Ihre Unterschrift", "Tu firma"],
["That image couldn't be read.", "تعذّرت قراءة هذه الصورة.", "Bu resim okunamadı.", "Dieses Bild konnte nicht gelesen werden.", "No se pudo leer esa imagen."],
["Draw your signature first.", "ارسم توقيعك أولًا.", "Önce imzanızı çizin.", "Zeichnen Sie zuerst Ihre Unterschrift.", "Dibuja primero tu firma."],
["Type your name first.", "اكتب اسمك أولًا.", "Önce adınızı yazın.", "Geben Sie zuerst Ihren Namen ein.", "Escribe primero tu nombre."],
["Choose an image of your signature first.", "اختر صورة توقيعك أولًا.", "Önce imzanızın bir resmini seçin.", "Wählen Sie zuerst ein Bild Ihrer Unterschrift.", "Elige primero una imagen de tu firma."],
["The signature looks empty. Try again.", "يبدو التوقيع فارغًا. حاول مرة أخرى.", "İmza boş görünüyor. Tekrar deneyin.", "Die Unterschrift scheint leer zu sein. Versuchen Sie es erneut.", "La firma parece vacía. Vuelve a intentarlo."],
["Saving your signature lets you reuse it on any PDF.", "حفظ توقيعك يتيح لك استخدامه مجددًا في أي ملف PDF.", "İmzanızı kaydetmek onu her PDF'de yeniden kullanmanızı sağlar.", "Wenn Sie Ihre Unterschrift speichern, können Sie sie in jedem PDF wiederverwenden.", "Guardar tu firma te permite reutilizarla en cualquier PDF."],
["Signature saved to your account. Now drag a box where it goes.", "حُفظ التوقيع في حسابك. الآن اسحب مربعًا في مكانه.", "İmza hesabınıza kaydedildi. Şimdi yerine bir kutu sürükleyin.", "Unterschrift in Ihrem Konto gespeichert. Ziehen Sie jetzt ein Feld an die richtige Stelle.", "Firma guardada en tu cuenta. Ahora arrastra un cuadro donde va."],
["Signature placed, but not saved: {err}", "وُضع التوقيع لكن لم يُحفظ: {err}", "İmza yerleştirildi ama kaydedilmedi: {err}", "Unterschrift platziert, aber nicht gespeichert: {err}", "Firma colocada, pero no guardada: {err}"],
// ---- account page
["Your ExactPDFEdit account", "حسابك في ExactPDFEdit", "ExactPDFEdit hesabınız", "Ihr ExactPDFEdit-Konto", "Tu cuenta de ExactPDFEdit"],
["An account is free and optional. It lets you save your signature and keep PDFs to open again later.", "الحساب مجاني واختياري. يتيح لك حفظ توقيعك والاحتفاظ بملفات PDF لفتحها لاحقًا.", "Hesap ücretsiz ve isteğe bağlıdır. İmzanızı kaydetmenizi ve PDF'leri daha sonra açmak üzere saklamanızı sağlar.", "Ein Konto ist kostenlos und freiwillig. Damit speichern Sie Ihre Unterschrift und bewahren PDFs auf, um sie später wieder zu öffnen.", "La cuenta es gratuita y opcional. Te permite guardar tu firma y conservar PDF para abrirlos más tarde."],
["Choose a new password", "اختر كلمة مرور جديدة", "Yeni bir şifre seçin", "Neues Passwort wählen", "Elige una contraseña nueva"],
["New password", "كلمة المرور الجديدة", "Yeni şifre", "Neues Passwort", "Contraseña nueva"],
["Save new password", "احفظ كلمة المرور الجديدة", "Yeni şifreyi kaydet", "Neues Passwort speichern", "Guardar contraseña nueva"],
["Use at least 8 characters.", "استخدم 8 أحرف على الأقل.", "En az 8 karakter kullanın.", "Verwenden Sie mindestens 8 Zeichen.", "Usa al menos 8 caracteres."],
["Password changed. You're signed in.", "تم تغيير كلمة المرور وأنت مسجّل الدخول.", "Şifre değiştirildi. Giriş yaptınız.", "Passwort geändert. Sie sind angemeldet.", "Contraseña cambiada. Has iniciado sesión."],
["Signed in as {email}.", "مسجّل الدخول باسم {email}.", "{email} olarak giriş yapıldı.", "Angemeldet als {email}.", "Sesión iniciada como {email}."],
["Open the editor", "افتح المحرّر", "Düzenleyiciyi aç", "Editor öffnen", "Abrir el editor"],
["Save name", "احفظ الاسم", "Adı kaydet", "Namen speichern", "Guardar nombre"],
["Change password", "تغيير كلمة المرور", "Şifreyi değiştir", "Passwort ändern", "Cambiar contraseña"],
["Delete account", "حذف الحساب", "Hesabı sil", "Konto löschen", "Eliminar cuenta"],
["This permanently deletes your account, your saved signatures and every PDF saved in it. It can't be undone.", "هذا يحذف حسابك وتواقيعك المحفوظة وكل ملفات PDF المحفوظة فيه نهائيًا. لا يمكن التراجع عن ذلك.", "Bu işlem hesabınızı, kayıtlı imzalarınızı ve içindeki tüm PDF'leri kalıcı olarak siler. Geri alınamaz.", "Damit werden Ihr Konto, Ihre gespeicherten Unterschriften und alle darin gespeicherten PDFs endgültig gelöscht. Das lässt sich nicht rückgängig machen.", "Esto elimina para siempre tu cuenta, tus firmas guardadas y todos los PDF guardados en ella. No se puede deshacer."],
["Type DELETE to confirm", "اكتب DELETE للتأكيد", "Onaylamak için DELETE yazın", "Zur Bestätigung DELETE eingeben", "Escribe DELETE para confirmar"],
["Delete my account", "احذف حسابي", "Hesabımı sil", "Mein Konto löschen", "Eliminar mi cuenta"],
["Saved.", "تم الحفظ.", "Kaydedildi.", "Gespeichert.", "Guardado."],
["Password changed.", "تم تغيير كلمة المرور.", "Şifre değiştirildi.", "Passwort geändert.", "Contraseña cambiada."],
["Type DELETE in capitals to confirm.", "اكتب DELETE بأحرف كبيرة للتأكيد.", "Onaylamak için büyük harflerle DELETE yazın.", "Geben Sie zur Bestätigung DELETE in Großbuchstaben ein.", "Escribe DELETE en mayúsculas para confirmar."],
["Your account is deleted", "تم حذف حسابك", "Hesabınız silindi", "Ihr Konto ist gelöscht", "Tu cuenta se ha eliminado"],
["Everything in it has been removed. Thank you for trying ExactPDFEdit.", "حُذف كل ما فيه. شكرًا لتجربتك ExactPDFEdit.", "İçindeki her şey kaldırıldı. ExactPDFEdit'i denediğiniz için teşekkürler.", "Alles darin wurde entfernt. Danke, dass Sie ExactPDFEdit ausprobiert haben.", "Se ha eliminado todo su contenido. Gracias por probar ExactPDFEdit."],
["Back to the home page", "العودة إلى الصفحة الرئيسية", "Ana sayfaya dön", "Zurück zur Startseite", "Volver al inicio"],
["Accounts are unavailable here", "الحسابات غير متاحة هنا", "Hesaplar burada kullanılamıyor", "Konten sind hier nicht verfügbar", "Las cuentas no están disponibles aquí"],
["Please open exactpdfedit.com to sign in.", "افتح exactpdfedit.com لتسجيل الدخول.", "Giriş yapmak için exactpdfedit.com'u açın.", "Bitte öffnen Sie exactpdfedit.com, um sich anzumelden.", "Abre exactpdfedit.com para iniciar sesión."],
// ---- My files page
["Accounts are only available on exactpdfedit.com.", "الحسابات متاحة فقط على exactpdfedit.com.", "Hesaplar yalnızca exactpdfedit.com'da kullanılabilir.", "Konten gibt es nur auf exactpdfedit.com.", "Las cuentas solo están disponibles en exactpdfedit.com."],
["Sign in to see the PDFs and signatures saved in your account.", "سجّل الدخول لترى ملفات PDF والتواقيع المحفوظة في حسابك.", "Hesabınızda kayıtlı PDF'leri ve imzaları görmek için giriş yapın.", "Melden Sie sich an, um die in Ihrem Konto gespeicherten PDFs und Unterschriften zu sehen.", "Inicia sesión para ver los PDF y las firmas guardados en tu cuenta."],
["PDFs you saved from the editor. Open one to keep editing; saving again updates it.", "ملفات PDF التي حفظتها من المحرّر. افتح أحدها لمتابعة التعديل؛ الحفظ مرة أخرى يحدّثه.", "Düzenleyiciden kaydettiğiniz PDF'ler. Düzenlemeye devam etmek için birini açın; yeniden kaydetmek onu günceller.", "PDFs, die Sie im Editor gespeichert haben. Öffnen Sie eines, um weiterzuarbeiten; erneutes Speichern aktualisiert es.", "PDF que guardaste desde el editor. Abre uno para seguir editando; al guardar de nuevo se actualiza."],
["Loading…", "جارٍ التحميل…", "Yükleniyor…", "Wird geladen…", "Cargando…"],
["Signatures you saved with <b>Sign</b> in the editor.", "التواقيع التي حفظتها باستخدام <b>توقيع</b> في المحرّر.", "Düzenleyicide <b>İmzala</b> ile kaydettiğiniz imzalar.", "Unterschriften, die Sie im Editor mit <b>Unterschreiben</b> gespeichert haben.", "Firmas que guardaste con <b>Firmar</b> en el editor."],
["No saved PDFs yet. Open a PDF in the editor and press <b>Save</b>.", "لا توجد ملفات محفوظة بعد. افتح ملف PDF في المحرّر واضغط <b>حفظ</b>.", "Henüz kayıtlı PDF yok. Düzenleyicide bir PDF açın ve <b>Kaydet</b>'e basın.", "Noch keine gespeicherten PDFs. Öffnen Sie ein PDF im Editor und klicken Sie auf <b>Speichern</b>.", "Aún no hay PDF guardados. Abre un PDF en el editor y pulsa <b>Guardar</b>."],
["Pages", "الصفحات", "Sayfa", "Seiten", "Páginas"],
["Last saved", "آخر حفظ", "Son kayıt", "Zuletzt gespeichert", "Último guardado"],
["Actions", "إجراءات", "İşlemler", "Aktionen", "Acciones"],
["Open", "فتح", "Aç", "Öffnen", "Abrir"],
["Delete for good?", "حذف نهائي؟", "Kalıcı olarak silinsin mi?", "Endgültig löschen?", "¿Eliminar para siempre?"],
["No saved signatures yet.", "لا توجد تواقيع محفوظة بعد.", "Henüz kayıtlı imza yok.", "Noch keine gespeicherten Unterschriften.", "Aún no hay firmas guardadas."],
["Sure?", "متأكد؟", "Emin misiniz?", "Sicher?", "¿Seguro?"],
// ---- header and footer of the account and My files pages
["Main", "القائمة الرئيسية", "Ana menü", "Hauptmenü", "Menú principal"],
["Features", "المزايا", "Özellikler", "Funktionen", "Funciones"],
["Languages", "اللغات", "Diller", "Sprachen", "Idiomas"],
["FAQ", "الأسئلة الشائعة", "SSS", "FAQ", "Preguntas"],
["Edit the text already in your PDF, free, right in your browser.", "عدّل النص الموجود في ملف PDF مجانًا، داخل متصفحك مباشرة.", "PDF'nizdeki mevcut metni ücretsiz, doğrudan tarayıcınızda düzenleyin.", "Bearbeiten Sie den vorhandenen Text in Ihrem PDF, kostenlos und direkt im Browser.", "Edita el texto que ya está en tu PDF, gratis y directamente en tu navegador."],
["Product", "المنتج", "Ürün", "Produkt", "Producto"],
["Editor", "المحرّر", "Düzenleyici", "Editor", "Editor"],
["Legal", "قانوني", "Yasal", "Rechtliches", "Legal"],
["Open-source licenses", "تراخيص المصادر المفتوحة", "Açık kaynak lisansları", "Open-Source-Lizenzen", "Licencias de código abierto"],
["Contact", "تواصل معنا", "İletişim", "Kontakt", "Contacto"],
["Free PDF text editing in your browser.", "تعديل نصوص PDF مجانًا في متصفحك.", "Tarayıcınızda ücretsiz PDF metin düzenleme.", "Kostenlose PDF-Textbearbeitung im Browser.", "Edición de texto PDF gratis en tu navegador."],
];
/* ExactPDFEdit interface language for the editor, account and My files pages.
   Picks the language (?lang=, the language of the last site page visited, the saved choice, the browser),
   sets <html lang dir>, and translates text. English text is the key: EPE_T("Save") -> "حفظ".
   Marketing pages are generated per language by site-src/ and only use EPE_T for shared scripts. */
(function () {
  var LANGS = ["en", "ar", "tr", "de", "es"], d0 = document.documentElement;
  var APP = /^\/(editor|account|files)(\.html)?$/.test(location.pathname);
  function ok(l) { return LANGS.indexOf(l) >= 0 ? l : null; }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  var L;
  if (APP) {
    var q = ok((new URLSearchParams(location.search).get("lang") || "").slice(0, 2));
    if (q) { try { localStorage.setItem("epe-ui", q); } catch (e) {} }
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
    L = q || ok(get("epe-ui")) || ok(get("epe-lang")) || ok(String(nav).toLowerCase().slice(0, 2)) || "en";
    d0.lang = L; d0.dir = L === "ar" ? "rtl" : "ltr";
  } else {
    L = ok((d0.lang || "en").slice(0, 2)) || "en";
  }
  var D = {};
  EPE_STRINGS.forEach(function (r) { var i = LANGS.indexOf(L); if (i > 0 && r[i]) D[r[0]] = r[i]; });
  function T(s, v) {
    var r = D[s] != null ? D[s] : s;
    return v ? r.replace(/\{(\w+)\}/g, function (m, k) { return k in v ? v[k] : m; }) : r;
  }
  window.EPE_LANG = L;
  window.EPE_T = T;
  window.EPE_HOME = L === "en" ? "/" : "/" + L + "/";

  // Translate the static text of the page. Runs once, before the page's own scripts.
  // Language menu (globe + current language) in the header of the editor, account and My files pages.
  var NAMES = { en: "English", ar: "العربية", tr: "Türkçe", de: "Deutsch", es: "Español" };
  function langMenu() {
    var at = document.querySelector("header [data-account]"); if (!at || document.querySelector("details.langmenu")) return;
    var d = document.createElement("details"); d.className = "langmenu";
    var here = location.pathname, sp = new URLSearchParams(location.search);
    var items = LANGS.map(function (l) { sp.set("lang", l); return '<a href="' + here + "?" + sp.toString() + '" hreflang="' + l + '" lang="' + l + '"' + (l === L ? ' aria-current="true"' : "") + ">" + NAMES[l] + "</a>"; }).join("");
    d.innerHTML = '<summary aria-label="' + T("Language") + ": " + NAMES[L] + '"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg><span class="lm-name">' + NAMES[L] + '</span></summary><div class="lm-list" role="list">' + items + "</div>";
    at.parentNode.insertBefore(d, at);
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest(".lm-list a");
      if (a && window.EPE && EPE.hasDoc && EPE.hasDoc() && !confirm(T("Changing the language reloads the editor and closes this PDF. Download or save it first. Continue?"))) { e.preventDefault(); return; }
      if (!d.contains(e.target)) d.removeAttribute("open");
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") d.removeAttribute("open"); });
    if (/^\/editor/.test(location.pathname)) {
      var c = document.createElement("style");
      c.textContent = '.langmenu{position:relative}.langmenu summary{list-style:none;display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 8px;border-radius:8px;cursor:pointer;color:var(--mute);font-size:14px;font-weight:600}' +
        '.langmenu summary::-webkit-details-marker{display:none}.langmenu summary:hover,.langmenu[open] summary{color:var(--ink);background:var(--hover,rgba(127,127,127,.15))}.langmenu summary .i{width:18px;height:18px}' +
        '.lm-list{position:absolute;top:calc(100% + 6px);inset-inline-end:0;z-index:70;min-width:150px;background:var(--bar);border:1px solid var(--line);border-radius:12px;padding:6px;box-shadow:0 12px 32px rgba(0,0,0,.3);display:grid}' +
        '.lm-list a{padding:10px 12px;border-radius:8px;color:var(--ink);text-decoration:none;font-size:15px}.lm-list a:hover{background:var(--hover,rgba(127,127,127,.15))}.lm-list a[aria-current=true]{color:var(--red);font-weight:600}' +
        '@media (max-width:1240px){.langmenu .lm-name{display:none}}';
      document.head.appendChild(c);
    } else {
      var c2 = document.createElement("style");
      c2.textContent = ".top .langmenu{display:block!important}.top .langmenu .lm-name{display:none}.top .langmenu .lm-list{inset-inline-start:auto;inset-inline-end:0}@media (min-width:700px){.top .langmenu .lm-name{display:inline}}";
      document.head.appendChild(c2);
    }
  }
  function page() {
    if (APP) langMenu();
    if (L === "en") return;
    if (L === "ar" && !document.querySelector("link[data-ar-font]")) {
      var f = document.createElement("link"); f.rel = "stylesheet"; f.setAttribute("data-ar-font", "");
      f.href = "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=swap"; document.head.appendChild(f);
    }
    var ATTR = ["title", "aria-label", "placeholder", "alt", "data-l-light", "data-l-dark"];
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (n.nodeType === 1) {
          if (/^(SCRIPT|STYLE|SVG)$/i.test(n.tagName) || n.classList.contains("brand") || n.id === "pages") return NodeFilter.FILTER_REJECT;
          var k = n.getAttribute("data-i18n");
          if (k && D["@" + k] != null) { n.innerHTML = D["@" + k]; return NodeFilter.FILTER_REJECT; }
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    for (var n = w.nextNode(); n; n = w.nextNode()) {
      if (n.nodeType === 3) {
        var s = n.nodeValue, k2 = s.trim();
        if (k2 && D[k2] != null) n.nodeValue = s.replace(k2, D[k2]);
      } else {
        for (var i = 0; i < ATTR.length; i++) { var a = n.getAttribute(ATTR[i]); if (a && D[a] != null) n.setAttribute(ATTR[i], D[a]); }
        // links to the home page and its sections go to this language's home page
        if (n.tagName === "A") { var h = n.getAttribute("href"); if (h === "/" || /^\/#/.test(h || "")) n.setAttribute("href", window.EPE_HOME + h.slice(1)); }
      }
    }
    var b = document.querySelector(".brand"); if (b && b.getAttribute("href") === "/") b.setAttribute("href", window.EPE_HOME);
    if (b && b.title && D[b.title]) b.title = D[b.title];
    var st = document.createElement("style");
    st.textContent = '#sheetgrip span::after{content:"' + T("More options") + ' \\25B4"!important}aside.full #sheetgrip span::after{content:"' + T("Fewer options") + ' \\25BE"!important}' +
      (L === "ar" ? 'body{font-family:"IBM Plex Sans Arabic","IBM Plex Sans",system-ui,sans-serif}#scroller,#pgpill,#pgmenu{direction:ltr}#toast{direction:rtl}' : "");
    document.head.appendChild(st);
    if (D[document.title.split(" · ")[0]]) document.title = D[document.title.split(" · ")[0]] + " · ExactPDFEdit";
  }
  // Editor toolbar: longer words in some languages can push the header onto two rows.
  // When it wraps, drop labels step by step (icons and tooltips stay).
  function fitHeader() {
    var h = document.querySelector("body > header"); if (!h) return;
    var steps = ["fit1", "fit2", "fit3", "fit4"];
    h.classList.remove.apply(h.classList, steps);
    var wraps = function () { var k = [].filter.call(h.children, function (c) { return c.offsetWidth; }); return k.length && k[k.length - 1].offsetTop > k[0].offsetTop + 8; };
    for (var i = 0; i < steps.length && wraps(); i++) h.classList.add(steps[i]);
    // Some narrow layouts use two rows on purpose; then keep every label.
    if (wraps()) h.classList.remove.apply(h.classList, steps);
  }
  if (APP && /^\/editor/.test(location.pathname)) {
    var css = document.createElement("style");
    css.textContent = "header.fit1 .tools .lbl,header.fit1 #undo .lbl,header.fit1 #redo .lbl{display:none!important}" +
      "header.fit2 #tSave .olbl,header.fit2 #tSave .lbl{display:none!important}header.fit3 .olbl,header.fit3 .lbl{display:none!important}header.fit4 .dlt{display:none}";
    document.head.appendChild(css);
    var fq = 0, queue = function () { if (!fq) fq = requestAnimationFrame(function () { fq = 0; fitHeader(); }); };
    addEventListener("resize", queue);
    document.addEventListener("DOMContentLoaded", function () {
      fitHeader();
      var acc = document.querySelector("[data-account]"); if (acc) new MutationObserver(queue).observe(acc, { childList: true, subtree: true });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(queue);
    });
  }
  window.EPE_I18N = { page: page, lang: L, T: T };
})();
