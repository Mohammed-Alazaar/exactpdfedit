// [English, Arabic, Turkish, German, Spanish, French]. Keep {placeholders} as they are.
var EPE_STRINGS = [
// ---- editor header and tools
["Open a PDF", "افتح ملف PDF", "PDF aç", "PDF öffnen", "Abrir un PDF", "Ouvrir un PDF"],
["Open PDF", "فتح PDF", "PDF aç", "PDF öffnen", "Abrir PDF", "Ouvrir le PDF"],
["Upload", "رفع", "Yükle", "Hochladen", "Subir", "Importer"],
["Tools", "الأدوات", "Araçlar", "Werkzeuge", "Herramientas", "Outils"],
["Edit", "تعديل", "Düzenle", "Bearbeiten", "Editar", "Modifier"],
["Click existing text or images to edit (E)", "انقر على نص أو صورة موجودة لتعديلها (E)", "Düzenlemek için mevcut metne veya resme tıklayın (E)", "Vorhandenen Text oder Bilder zum Bearbeiten anklicken (E)", "Haz clic en un texto o una imagen para editarlo (E)", "Cliquez sur un texte ou une image existants pour les modifier (E)"],
["Click on the page to add new text (T)", "انقر على الصفحة لإضافة نص جديد (T)", "Yeni metin eklemek için sayfaya tıklayın (T)", "Auf die Seite klicken, um neuen Text hinzuzufügen (T)", "Haz clic en la página para añadir texto (T)", "Cliquez sur la page pour ajouter du texte (T)"],
["Add text", "إضافة نص", "Metin ekle", "Text hinzufügen", "Añadir texto", "Ajouter du texte"],
["Add a blank page after the current one", "أضف صفحة فارغة بعد الصفحة الحالية", "Geçerli sayfanın arkasına boş sayfa ekle", "Leere Seite nach der aktuellen einfügen", "Añadir una página en blanco después de la actual", "Ajouter une page blanche après la page actuelle"],
["Add page", "إضافة صفحة", "Sayfa ekle", "Seite hinzufügen", "Añadir página", "Ajouter une page"],
["Add an image, then drag where it goes (I)", "أضف صورة ثم اسحبها إلى مكانها (I)", "Resim ekleyin, sonra yerine sürükleyin (I)", "Bild hinzufügen und an seinen Platz ziehen (I)", "Añade una imagen y arrástrala a su sitio (I)", "Ajoutez une image, puis faites-la glisser à sa place (I)"],
["Add image", "إضافة صورة", "Resim ekle", "Bild hinzufügen", "Añadir imagen", "Ajouter une image"],
["Sign: draw, type or upload your signature, then place it", "التوقيع: ارسم توقيعك أو اكتبه أو ارفعه، ثم ضعه في مكانه", "İmza: imzanızı çizin, yazın veya yükleyin, sonra yerleştirin", "Unterschreiben: Unterschrift zeichnen, tippen oder hochladen und platzieren", "Firmar: dibuja, escribe o sube tu firma y colócala", "Signer : dessinez, tapez ou importez votre signature, puis placez-la"],
["Sign", "توقيع", "İmzala", "Unterschreiben", "Firmar", "Signer"],
["Size", "الحجم", "Boyut", "Größe", "Tamaño", "Taille"],
["Sans bold", "Sans عريض", "Sans kalın", "Sans fett", "Sans negrita", "Sans gras"],
["Serif bold", "Serif عريض", "Serif kalın", "Serif fett", "Serif negrita", "Serif gras"],
["Zoom out", "تصغير", "Uzaklaştır", "Verkleinern", "Alejar", "Zoom arrière"],
["Zoom in", "تكبير", "Yakınlaştır", "Vergrößern", "Acercar", "Zoom avant"],
["Switch to light mode", "التبديل إلى الوضع الفاتح", "Açık temaya geç", "Zum hellen Modus wechseln", "Cambiar a modo claro", "Passer en mode clair"],
["Switch to dark mode", "التبديل إلى الوضع الداكن", "Koyu temaya geç", "Zum dunklen Modus wechseln", "Cambiar a modo oscuro", "Passer en mode sombre"],
["Save to my files", "احفظ في ملفاتي", "Dosyalarıma kaydet", "In meinen Dateien speichern", "Guardar en mis archivos", "Enregistrer dans mes fichiers"],
["Save", "حفظ", "Kaydet", "Speichern", "Guardar", "Enregistrer"],
["Undo", "تراجع", "Geri al", "Rückgängig", "Deshacer", "Annuler"],
["Redo", "إعادة", "Yinele", "Wiederholen", "Rehacer", "Rétablir"],
["Undo (Ctrl+Z)", "تراجع (Ctrl+Z)", "Geri al (Ctrl+Z)", "Rückgängig (Strg+Z)", "Deshacer (Ctrl+Z)", "Annuler (Ctrl+Z)"],
["Redo (Ctrl+Shift+Z)", "إعادة (Ctrl+Shift+Z)", "Yinele (Ctrl+Shift+Z)", "Wiederholen (Strg+Umschalt+Z)", "Rehacer (Ctrl+Mayús+Z)", "Rétablir (Ctrl+Maj+Z)"],
["Download PDF", "تنزيل PDF", "PDF indir", "PDF herunterladen", "Descargar PDF", "Télécharger le PDF"],
["Text", "نص", "Metin", "Text", "Texto", "Texte"],
["Image", "صورة", "Resim", "Bild", "Imagen", "Image"],
["Share", "مشاركة", "Paylaş", "Teilen", "Compartir", "Partager"],
["Download", "تنزيل", "İndir", "Herunterladen", "Descargar", "Télécharger"],
["More options", "خيارات أكثر", "Daha fazla seçenek", "Mehr Optionen", "Más opciones", "Plus d’options"],
["Fewer options", "خيارات أقل", "Daha az seçenek", "Weniger Optionen", "Menos opciones", "Moins d’options"],
["Show more or fewer options", "عرض خيارات أكثر أو أقل", "Daha fazla veya daha az seçenek göster", "Mehr oder weniger Optionen anzeigen", "Mostrar más o menos opciones", "Afficher plus ou moins d’options"],
// ---- editor start screen and side panel
["Edit the text already in your PDF", "عدّل النص الموجود في ملف PDF", "PDF'nizdeki mevcut metni düzenleyin", "Bearbeiten Sie den Text, der schon in Ihrem PDF steht", "Edita el texto que ya está en tu PDF", "Modifiez le texte déjà présent dans votre PDF"],
["Click any line and retype it, drag it anywhere, or restyle it. We keep the original font, size, colour and position whenever the file allows it. Everything runs in your browser; your PDF is never uploaded.", "انقر على أي سطر وأعد كتابته، أو اسحبه إلى أي مكان، أو غيّر تنسيقه. نحافظ على الخط والحجم واللون والموضع الأصلي كلما سمح الملف بذلك. كل شيء يعمل داخل متصفحك، ولا يُرفع ملفك أبدًا.", "Herhangi bir satıra tıklayıp yeniden yazın, istediğiniz yere sürükleyin veya biçimini değiştirin. Dosya izin verdiği sürece orijinal yazı tipini, boyutu, rengi ve konumu koruruz. Her şey tarayıcınızda çalışır; PDF'niz asla yüklenmez.", "Klicken Sie auf eine beliebige Zeile und tippen Sie neu, ziehen Sie sie an eine andere Stelle oder ändern Sie ihren Stil. Wir behalten Originalschrift, Größe, Farbe und Position bei, wann immer die Datei es zulässt. Alles läuft in Ihrem Browser; Ihr PDF wird nie hochgeladen.", "Haz clic en cualquier línea y vuelve a escribirla, arrástrala o cambia su estilo. Conservamos la fuente, el tamaño, el color y la posición originales siempre que el archivo lo permita. Todo funciona en tu navegador; tu PDF nunca se sube.", "Cliquez sur n’importe quelle ligne et réécrivez-la, faites-la glisser ou changez son style. Nous gardons la police, la taille, la couleur et la position d’origine chaque fois que le fichier le permet. Tout fonctionne dans votre navigateur ; votre PDF n’est jamais envoyé."],
["Choose a PDF", "اختر ملف PDF", "PDF seçin", "PDF auswählen", "Elegir un PDF", "Choisir un PDF"],
["Try a sample invoice", "جرّب فاتورة تجريبية", "Örnek faturayı deneyin", "Beispielrechnung ausprobieren", "Prueba con una factura de ejemplo", "Essayer une facture d’exemple"],
["Arabic sample", "نموذج عربي", "Arapça örnek", "Arabisches Beispiel", "Ejemplo en árabe", "Exemple en arabe"],
["Loading the editing engine…", "جارٍ تحميل محرّك التعديل…", "Düzenleme motoru yükleniyor…", "Bearbeitungs-Engine wird geladen…", "Cargando el motor de edición…", "Chargement du moteur d’édition…"],
["How to use", "طريقة الاستخدام", "Nasıl kullanılır", "So geht's", "Cómo se usa", "Mode d’emploi"],
["Good to know", "معلومات مفيدة", "Bilmekte fayda var", "Gut zu wissen", "Conviene saberlo", "Bon à savoir"],
["Edits are one line at a time: text does not reflow into the next line. Rotated text and scanned pages are not supported yet.", "التعديل يتم سطرًا بسطر: النص لا ينتقل تلقائيًا إلى السطر التالي. النصوص المائلة والصفحات الممسوحة ضوئيًا غير مدعومة بعد.", "Düzenleme satır satır yapılır: metin bir sonraki satıra kaymaz. Döndürülmüş metin ve taranmış sayfalar henüz desteklenmiyor.", "Bearbeitet wird Zeile für Zeile: Text fließt nicht in die nächste Zeile. Gedrehter Text und gescannte Seiten werden noch nicht unterstützt.", "Se edita una línea cada vez: el texto no pasa a la línea siguiente. El texto girado y las páginas escaneadas aún no son compatibles.", "On modifie une ligne à la fois : le texte ne passe pas à la ligne suivante. Le texte pivoté et les pages numérisées ne sont pas encore pris en charge."],
["Home", "الرئيسية", "Ana sayfa", "Startseite", "Inicio", "Accueil"],
["Privacy", "الخصوصية", "Gizlilik", "Datenschutz", "Privacidad", "Confidentialité"],
["Terms", "الشروط", "Şartlar", "Nutzungsbedingungen", "Términos", "Conditions"],
["Licenses", "التراخيص", "Lisanslar", "Lizenzen", "Licencias", "Licences"],
["ExactPDFEdit home", "الصفحة الرئيسية لـ ExactPDFEdit", "ExactPDFEdit ana sayfa", "ExactPDFEdit Startseite", "Inicio de ExactPDFEdit", "Accueil ExactPDFEdit"],
["@howto",
 "<li><b>تعديل</b>: انقر على سطر نص، اكتب، ثم اضغط Enter. ‏Esc يلغي.</li><li><b>اسحب</b> السطر لنقله. اللوحة تغيّر خطه وحجمه ولونه والعريض والمائل والمحاذاة.</li><li>انقر على <b>صورة</b> لنقلها أو تغيير حجمها أو تدويرها أو قلبها أو تخفيفها أو استبدالها أو تغيير طبقتها.</li><li>مفاتيح الأسهم تحرّك العنصر المحدد (مع Shift خطوات أكبر). <b>Delete</b> يحذفه.</li><li>اختصارات: <kbd><span class=\"kmod\">Ctrl</span>+Z</kbd> تراجع، <kbd><span class=\"kmod\">Ctrl</span>+Shift+Z</kbd> إعادة، <kbd><span class=\"kmod\">Ctrl</span>+S</kbd> تنزيل، <kbd><span class=\"kmod\">Ctrl</span>+O</kbd> فتح، <kbd><span class=\"kmod\">Ctrl</span>+ +/−/0</kbd> تكبير وتصغير، <kbd>E</kbd> تعديل، <kbd>T</kbd> إضافة نص، <kbd>I</kbd> إضافة صورة، <kbd>Esc</kbd> إلغاء التحديد.</li><li><b>إضافة نص</b>: اسحب مربعًا على الصفحة (يلتف النص داخله) أو انقر فقط لسطر واحد. داخل المربع، Enter يبدأ سطرًا جديدًا وCtrl+Enter (أو النقر خارجه) ينهي الكتابة؛ في السطر الواحد Enter ينهي وShift+Enter يضيف سطرًا. انقر <b>إضافة نص</b> مرة أخرى أو اضغط Esc للتوقف.</li><li><b>إضافة صورة</b>: اختر PNG أو JPG، ثم اسحب مربعًا على الصفحة.</li><li><b>توقيع</b>: ارسم توقيعك أو اكتبه أو ارفعه، ثم اسحب مربعًا في مكانه. إذا سجّلت الدخول يمكنك حفظه للمرة القادمة.</li><li><b>حفظ</b> يحتفظ بالملف في حسابك (مجانًا) لتفتحه لاحقًا من <a href=\"/files\">ملفاتي</a>.</li><li><b>إضافة صفحة</b> تضيف صفحة فارغة بعد الصفحة التي تشاهدها. فوق كل صفحة رابط \"حذف الصفحة\".</li><li><b>نسخ صورة</b>: حدّدها واضغط <kbd><span class=\"kmod\">Ctrl</span>+C</kbd>، ثم <kbd><span class=\"kmod\">Ctrl</span>+V</kbd> يلصقها في الصفحة التي تشاهدها (<kbd><span class=\"kmod\">Ctrl</span>+D</kbd> للتكرار). أو استخدم نسخ وتكرار و«الصق الصورة هنا» فوق أي صفحة.</li>",
 "<li><b>Düzenle</b>: bir metin satırına tıklayın, yazın ve Enter'a basın. Esc iptal eder.</li><li>Bir satırı taşımak için <b>sürükleyin</b>. Panel yazı tipini, boyutunu, rengini, kalın, italik ve hizalamayı değiştirir.</li><li>Bir <b>resme</b> tıklayarak taşıyın, boyutlandırın, döndürün, çevirin, soldurun, değiştirin veya katmanını ayarlayın.</li><li>Ok tuşları seçimi kaydırır (Shift ile daha büyük adımlar). <b>Delete</b> siler.</li><li>Kısayollar: <kbd><span class=\"kmod\">Ctrl</span>+Z</kbd> geri al, <kbd><span class=\"kmod\">Ctrl</span>+Shift+Z</kbd> yinele, <kbd><span class=\"kmod\">Ctrl</span>+S</kbd> indir, <kbd><span class=\"kmod\">Ctrl</span>+O</kbd> aç, <kbd><span class=\"kmod\">Ctrl</span>+ +/−/0</kbd> yakınlaştır, <kbd>E</kbd> düzenle, <kbd>T</kbd> metin ekle, <kbd>I</kbd> resim ekle, <kbd>Esc</kbd> seçimi kaldır.</li><li><b>Metin ekle</b>: sayfada bir kutu çizin (metin içinde kayar) veya tek satır için tıklayın. Çizilen kutuda Enter yeni satır açar, Ctrl+Enter (veya dışarı tıklamak) bitirir; tek satırda Enter bitirir, Shift+Enter satır ekler. Durmak için <b>Metin ekle</b>'ye tekrar tıklayın veya Esc'ye basın.</li><li><b>Resim ekle</b>: PNG veya JPG seçin, sonra sayfada bir kutu çizin.</li><li><b>İmzala</b>: imzanızı çizin, yazın veya yükleyin, sonra yerine bir kutu sürükleyin. Giriş yaptıysanız sonraki sefer için kaydedebilirsiniz.</li><li><b>Kaydet</b> PDF'yi hesabınızda (ücretsiz) tutar; <a href=\"/files\">Dosyalarım</a>'dan yeniden açabilirsiniz.</li><li><b>Sayfa ekle</b>, baktığınız sayfanın arkasına boş bir sayfa ekler. Her sayfanın üstünde bir \"Sayfayı sil\" bağlantısı vardır.</li><li><b>Resim kopyalama</b>: resmi seçip <kbd><span class=\"kmod\">Ctrl</span>+C</kbd>'ye basın, <kbd><span class=\"kmod\">Ctrl</span>+V</kbd> onu baktığınız sayfaya yapıştırır (<kbd><span class=\"kmod\">Ctrl</span>+D</kbd> çoğaltır). Ya da Kopyala, Çoğalt ve her sayfanın üstündeki «Resmi buraya yapıştır»ı kullanın.</li>",
 "<li><b>Bearbeiten</b>: Textzeile anklicken, tippen, Enter drücken. Esc bricht ab.</li><li>Eine Zeile <b>ziehen</b>, um sie zu verschieben. Im Bereich ändern Sie Schrift, Größe, Farbe, Fett, Kursiv und Ausrichtung.</li><li>Ein <b>Bild</b> anklicken, um es zu verschieben, zu skalieren, zu drehen, zu spiegeln, abzublenden, zu ersetzen oder die Ebene zu ändern.</li><li>Pfeiltasten verschieben die Auswahl (mit Umschalt in größeren Schritten). <b>Entf</b> löscht sie.</li><li>Tastenkürzel: <kbd><span class=\"kmod\">Strg</span>+Z</kbd> rückgängig, <kbd><span class=\"kmod\">Strg</span>+Umschalt+Z</kbd> wiederholen, <kbd><span class=\"kmod\">Strg</span>+S</kbd> herunterladen, <kbd><span class=\"kmod\">Strg</span>+O</kbd> öffnen, <kbd><span class=\"kmod\">Strg</span>+ +/−/0</kbd> zoomen, <kbd>E</kbd> bearbeiten, <kbd>T</kbd> Text hinzufügen, <kbd>I</kbd> Bild hinzufügen, <kbd>Esc</kbd> Auswahl aufheben.</li><li><b>Text hinzufügen</b>: ein Feld auf der Seite aufziehen (der Text bricht darin um) oder für eine Zeile einfach klicken. Im Feld beginnt Enter eine neue Zeile, Strg+Enter (oder ein Klick daneben) beendet; bei einer Zeile beendet Enter und Umschalt+Enter fügt eine Zeile hinzu. Erneut auf <b>Text hinzufügen</b> klicken oder Esc drücken, um aufzuhören.</li><li><b>Bild hinzufügen</b>: PNG oder JPG wählen und dann ein Feld auf der Seite aufziehen.</li><li><b>Unterschreiben</b>: Unterschrift zeichnen, tippen oder hochladen und ein Feld an die richtige Stelle ziehen. Angemeldet können Sie sie für das nächste Mal speichern.</li><li><b>Speichern</b> legt das PDF in Ihrem Konto ab (kostenlos), damit Sie es unter <a href=\"/files\">Meine Dateien</a> wieder öffnen können.</li><li><b>Seite hinzufügen</b> fügt nach der angezeigten Seite eine leere Seite ein. Über jeder Seite steht ein Link „Seite löschen\".</li><li><b>Bild kopieren</b>: auswählen und <kbd><span class=\"kmod\">Ctrl</span>+C</kbd> drücken, <kbd><span class=\"kmod\">Ctrl</span>+V</kbd> fügt es auf der sichtbaren Seite ein (<kbd><span class=\"kmod\">Ctrl</span>+D</kbd> dupliziert). Oder Kopieren, Duplizieren und „Bild hier einfügen“ über jeder Seite nutzen.</li>",
 "<li><b>Editar</b>: haz clic en una línea de texto, escribe y pulsa Intro. Esc cancela.</li><li><b>Arrastra</b> una línea para moverla. El panel cambia su fuente, tamaño, color, negrita, cursiva y alineación.</li><li>Haz clic en una <b>imagen</b> para moverla, redimensionarla, girarla, voltearla, difuminarla, reemplazarla o cambiar su capa.</li><li>Las flechas del teclado mueven la selección (con Mayús, pasos más grandes). <b>Supr</b> la elimina.</li><li>Atajos: <kbd><span class=\"kmod\">Ctrl</span>+Z</kbd> deshacer, <kbd><span class=\"kmod\">Ctrl</span>+Mayús+Z</kbd> rehacer, <kbd><span class=\"kmod\">Ctrl</span>+S</kbd> descargar, <kbd><span class=\"kmod\">Ctrl</span>+O</kbd> abrir, <kbd><span class=\"kmod\">Ctrl</span>+ +/−/0</kbd> zoom, <kbd>E</kbd> editar, <kbd>T</kbd> añadir texto, <kbd>I</kbd> añadir imagen, <kbd>Esc</kbd> quitar selección.</li><li><b>Añadir texto</b>: dibuja un cuadro en la página (el texto se ajusta dentro) o haz clic para una sola línea. En un cuadro, Intro empieza una línea nueva y Ctrl+Intro (o hacer clic fuera) termina; en una línea, Intro termina y Mayús+Intro añade otra línea. Vuelve a pulsar <b>Añadir texto</b> o Esc para parar.</li><li><b>Añadir imagen</b>: elige un PNG o JPG y dibuja un cuadro en la página.</li><li><b>Firmar</b>: dibuja, escribe o sube tu firma y arrastra un cuadro donde va. Con sesión iniciada puedes guardarla para la próxima vez.</li><li><b>Guardar</b> conserva el PDF en tu cuenta (gratis) para volver a abrirlo desde <a href=\"/files\">Mis archivos</a>.</li><li><b>Añadir página</b> inserta una página en blanco después de la que estás viendo. Cada página tiene un enlace \"Eliminar página\" encima.</li><li><b>Copiar una imagen</b>: selecciónala y pulsa <kbd><span class=\"kmod\">Ctrl</span>+C</kbd>; <kbd><span class=\"kmod\">Ctrl</span>+V</kbd> la pega en la página que estás viendo (<kbd><span class=\"kmod\">Ctrl</span>+D</kbd> la duplica). O usa Copiar, Duplicar y «Pegar imagen aquí» encima de cualquier página.</li>",
 "<li><b>Modifier</b> : cliquez sur une ligne de texte, tapez, puis appuyez sur Entrée. Échap annule.</li><li><b>Faites glisser</b> une ligne pour la déplacer. Le panneau change sa police, sa taille, sa couleur, le gras, l’italique et l’alignement.</li><li>Cliquez sur une <b>image</b> pour la déplacer, la redimensionner, la faire pivoter, la retourner, l’estomper, la remplacer ou changer son plan.</li><li>Les flèches du clavier déplacent la sélection (avec Maj, par pas plus grands). <b>Suppr</b> la supprime.</li><li>Raccourcis : <kbd><span class=\"kmod\">Ctrl</span>+Z</kbd> annuler, <kbd><span class=\"kmod\">Ctrl</span>+Maj+Z</kbd> rétablir, <kbd><span class=\"kmod\">Ctrl</span>+S</kbd> télécharger, <kbd><span class=\"kmod\">Ctrl</span>+O</kbd> ouvrir, <kbd><span class=\"kmod\">Ctrl</span>+ +/−/0</kbd> zoom, <kbd>E</kbd> modifier, <kbd>T</kbd> ajouter du texte, <kbd>I</kbd> ajouter une image, <kbd>Esc</kbd> désélectionner.</li><li><b>Ajouter du texte</b> : tracez une zone sur la page (le texte revient à la ligne dedans) ou cliquez simplement pour une seule ligne. Dans une zone, Entrée commence une nouvelle ligne et Ctrl+Entrée (ou un clic à l’extérieur) termine ; sur une ligne simple, Entrée termine et Maj+Entrée ajoute une ligne. Cliquez à nouveau sur <b>Ajouter du texte</b> ou appuyez sur Échap pour arrêter.</li><li><b>Ajouter une image</b> : choisissez un PNG ou JPG et tracez un cadre sur la page.</li><li><b>Signer</b> : dessinez, tapez ou importez votre signature et tracez un cadre à l’endroit voulu. Une fois connecté, vous pouvez l’enregistrer pour la prochaine fois.</li><li><b>Enregistrer</b> garde le PDF dans votre compte (gratuit) pour le rouvrir depuis <a href=\"/files\">Mes fichiers</a>.</li><li><b>Ajouter une page</b> insère une page blanche après celle que vous regardez. Chaque page a un lien « Supprimer la page » au-dessus.</li><li><b>Copier une image</b> : sélectionnez-la et appuyez sur <kbd><span class=\"kmod\">Ctrl</span>+C</kbd> ; <kbd><span class=\"kmod\">Ctrl</span>+V</kbd> la colle sur la page affichée (<kbd><span class=\"kmod\">Ctrl</span>+D</kbd> la duplique). Ou utilisez Copier, Dupliquer et « Coller l’image ici » au-dessus de n’importe quelle page.</li>"],
["@know1", "النص القديم يُحذف فعلًا من الملف، ولا يُخفى تحت مربع أبيض.", "Eski metin dosyadan gerçekten silinir, beyaz bir kutunun altına gizlenmez.", "Alter Text wird wirklich aus der Datei entfernt und nicht unter einem weißen Feld versteckt.", "El texto antiguo se elimina de verdad del archivo, no se esconde bajo un recuadro blanco.", "L’ancien texte est vraiment supprimé du fichier, pas caché sous un cadre blanc."],
["@know2", "معظم ملفات PDF تحتوي فقط على الحروف التي تستخدمها (خط \"جزئي\"). إذا كتبت حرفًا غير موجود في الملف، يتحول ذلك السطر إلى أقرب خط قياسي (Helvetica أو Times أو Courier) ونخبرك بذلك.", "Çoğu PDF yalnızca kullandığı harfleri içerir (\"alt küme\" yazı tipi). Dosyada olmayan bir harf yazarsanız o satır en yakın standart yazı tipine (Helvetica, Times veya Courier) geçer ve size bildiririz.", "Die meisten PDFs betten nur die verwendeten Buchstaben ein (eine „Teilmenge\" der Schrift). Tippen Sie einen Buchstaben, der nicht in der Datei ist, wechselt diese Zeile zur nächstliegenden Standardschrift (Helvetica, Times oder Courier), und wir sagen es Ihnen.", "La mayoría de los PDF solo incrustan las letras que usan (una fuente \"subconjunto\"). Si escribes una letra que no está en el archivo, esa línea pasa a la fuente estándar más parecida (Helvetica, Times o Courier) y te lo indicamos.", "La plupart des PDF n’intègrent que les lettres qu’ils utilisent (une police « sous-ensemble »). Si vous tapez une lettre absente du fichier, cette ligne passe à la police standard la plus proche (Helvetica, Times ou Courier) et nous vous le signalons."],
["@know3", "<b>العربية</b> تُكتب من اليمين إلى اليسار بحروف متصلة بشكل صحيح، ويمكن مزجها مع الإنجليزية والأرقام. الكلمات العربية الجديدة تُكتب بخط Noto Naskh Arabic أو Noto Sans Arabic (حسب نمط السطر الأصلي)، لأن خط الملف العربي لا يمكن إعادة استخدامه لكلمات جديدة.", "<b>Arapça</b> sağdan sola, harfleri doğru şekilde bitişik yazılır ve Türkçe ile rakamlarla karışabilir. Yeni Arapça kelimeler Noto Naskh Arabic veya Noto Sans Arabic ile yazılır (orijinal stile göre), çünkü dosyanın kendi Arapça yazı tipi yeni kelimeler için kullanılamaz.", "<b>Arabisch</b> wird von rechts nach links mit korrekt verbundenen Buchstaben geschrieben und lässt sich mit lateinischer Schrift und Zahlen mischen. Neue arabische Wörter nutzen Noto Naskh Arabic oder Noto Sans Arabic (passend zum Originalstil), weil die arabische Schrift der Datei für neue Wörter nicht wiederverwendet werden kann.", "El <b>árabe</b> se escribe de derecha a izquierda con las letras bien enlazadas y se puede mezclar con texto latino y números. Las palabras nuevas en árabe usan Noto Naskh Arabic o Noto Sans Arabic (según el estilo original), porque la fuente árabe del archivo no se puede reutilizar para palabras nuevas.", "L’<b>arabe</b> s’écrit de droite à gauche avec des lettres correctement liées, et peut être mélangé avec du texte latin et des chiffres. Les nouveaux mots arabes utilisent Noto Naskh Arabic ou Noto Sans Arabic (selon le style d’origine), car la police arabe du fichier ne peut pas être réutilisée pour de nouveaux mots."],
// Short labels where German words are too long for the phone toolbar (others use the normal words).
["@olbl-up", "", "", "Öffnen", "", ""],
["@mb-edit", "", "", "Ändern", "", ""],
["@mb-sign", "", "", "Signatur", "", ""],
["@mb-undo", "", "", "Zurück", "", ""],
["@mb-dl", "", "", "Download", "", ""],
// ---- editor messages
["Loading fonts for this language…", "جارٍ تحميل خطوط هذه اللغة…", "Bu dilin yazı tipleri yükleniyor…", "Schriften für diese Sprache werden geladen…", "Cargando las fuentes de este idioma…", "Chargement des polices pour cette langue…"],
["Loading the editing engine… {a} of {b} MB (one time)", "جارٍ تحميل محرّك التعديل… {a} من {b} ميغابايت (مرة واحدة فقط)", "Düzenleme motoru yükleniyor… {a} / {b} MB (yalnızca bir kez)", "Bearbeitungs-Engine wird geladen… {a} von {b} MB (nur einmal)", "Cargando el motor de edición… {a} de {b} MB (solo una vez)", "Chargement du moteur d’édition… {a} sur {b} Mo (une seule fois)"],
["Ready. Drop a PDF anywhere on this page.", "جاهز. أفلت ملف PDF في أي مكان في هذه الصفحة.", "Hazır. Bu sayfanın herhangi bir yerine bir PDF bırakın.", "Bereit. Legen Sie ein PDF irgendwo auf dieser Seite ab.", "Listo. Suelta un PDF en cualquier parte de esta página.", "Prêt. Déposez un PDF n’importe où sur cette page."],
["The editing engine could not load in this browser ({err}). Try a recent Chrome, Edge, Firefox or Safari.", "تعذّر تحميل محرّك التعديل في هذا المتصفح ({err}). جرّب إصدارًا حديثًا من Chrome أو Edge أو Firefox أو Safari.", "Düzenleme motoru bu tarayıcıda yüklenemedi ({err}). Güncel bir Chrome, Edge, Firefox veya Safari deneyin.", "Die Bearbeitungs-Engine konnte in diesem Browser nicht geladen werden ({err}). Versuchen Sie ein aktuelles Chrome, Edge, Firefox oder Safari.", "El motor de edición no se pudo cargar en este navegador ({err}). Prueba con una versión reciente de Chrome, Edge, Firefox o Safari.", "Le moteur d’édition n’a pas pu se charger dans ce navigateur ({err}). Essayez une version récente de Chrome, Edge, Firefox ou Safari."],
["Still loading the engine, one moment…", "ما زال المحرّك قيد التحميل، لحظة من فضلك…", "Motor hâlâ yükleniyor, bir saniye…", "Die Engine lädt noch, einen Moment…", "El motor aún se está cargando, un momento…", "Chargement du moteur en cours, un instant…"],
["Couldn't open this file: {err}", "تعذّر فتح هذا الملف: {err}", "Bu dosya açılamadı: {err}", "Diese Datei konnte nicht geöffnet werden: {err}", "No se pudo abrir este archivo: {err}", "Impossible d’ouvrir ce fichier : {err}"],
["Please choose a PDF file.", "يرجى اختيار ملف PDF.", "Lütfen bir PDF dosyası seçin.", "Bitte wählen Sie eine PDF-Datei.", "Elige un archivo PDF.", "Choisissez un fichier PDF."],
["Opened {name} · {n} pages. Click any text to edit it.", "تم فتح {name} · {n} صفحات. انقر على أي نص لتعديله.", "{name} açıldı · {n} sayfa. Düzenlemek için herhangi bir metne tıklayın.", "{name} geöffnet · {n} Seiten. Klicken Sie auf einen Text, um ihn zu bearbeiten.", "Abierto {name} · {n} páginas. Haz clic en cualquier texto para editarlo.", "{name} ouvert · {n} pages. Cliquez sur un texte pour le modifier."],
["Opened {name} · 1 page. Click any text to edit it.", "تم فتح {name} · صفحة واحدة. انقر على أي نص لتعديله.", "{name} açıldı · 1 sayfa. Düzenlemek için herhangi bir metne tıklayın.", "{name} geöffnet · 1 Seite. Klicken Sie auf einen Text, um ihn zu bearbeiten.", "Abierto {name} · 1 página. Haz clic en cualquier texto para editarlo.", "{name} ouvert · 1 page. Cliquez sur un texte pour le modifier."],
["Page {a} of {b}", "صفحة {a} من {b}", "Sayfa {a} / {b}", "Seite {a} von {b}", "Página {a} de {b}", "Page {a} sur {b}"],
["+ Page after", "+ صفحة بعدها", "+ Arkasına sayfa", "+ Seite danach", "+ Página después", "+ Page après"],
["Insert a blank page after this one", "أدرج صفحة فارغة بعد هذه الصفحة", "Bu sayfanın arkasına boş sayfa ekle", "Leere Seite nach dieser einfügen", "Insertar una página en blanco después de esta", "Insérer une page blanche après celle-ci"],
["Delete page", "حذف الصفحة", "Sayfayı sil", "Seite löschen", "Eliminar página", "Supprimer la page"],
["Delete this page (Undo brings it back)", "احذف هذه الصفحة (التراجع يعيدها)", "Bu sayfayı sil (Geri al geri getirir)", "Diese Seite löschen (Rückgängig holt sie zurück)", "Eliminar esta página (Deshacer la recupera)", "Supprimer cette page (Annuler la récupère)"],
["That didn't work: {err}", "لم تنجح العملية: {err}", "Bu işe yaramadı: {err}", "Das hat nicht funktioniert: {err}", "No ha funcionado: {err}", "Cela n’a pas fonctionné : {err}"],
["Open a PDF first.", "افتح ملف PDF أولًا.", "Önce bir PDF açın.", "Öffnen Sie zuerst ein PDF.", "Abre primero un PDF.", "Ouvrez d’abord un PDF."],
["Blank page added as page {n}. Use Add text or Add image to fill it.", "أُضيفت صفحة فارغة برقم {n}. استخدم إضافة نص أو إضافة صورة لملئها.", "{n}. sayfa olarak boş sayfa eklendi. Doldurmak için Metin ekle veya Resim ekle'yi kullanın.", "Leere Seite als Seite {n} eingefügt. Füllen Sie sie mit Text hinzufügen oder Bild hinzufügen.", "Página en blanco añadida como página {n}. Usa Añadir texto o Añadir imagen para rellenarla.", "Page blanche ajoutée en page {n}. Utilisez Ajouter du texte ou Ajouter une image pour la remplir."],
["Page {n} deleted. Undo brings it back.", "حُذفت الصفحة {n}. التراجع يعيدها.", "{n}. sayfa silindi. Geri al geri getirir.", "Seite {n} gelöscht. Rückgängig holt sie zurück.", "Página {n} eliminada. Deshacer la recupera.", "Page {n} supprimée. Annuler la récupère."],
["Image · click to select", "صورة · انقر لتحديدها", "Resim · seçmek için tıklayın", "Bild · zum Auswählen klicken", "Imagen · haz clic para seleccionarla", "Image · cliquez pour la sélectionner"],
["Text box · click to edit, drag to move", "مربع نص · انقر للتعديل واسحب للنقل", "Metin kutusu · düzenlemek için tıklayın, taşımak için sürükleyin", "Textfeld · klicken zum Bearbeiten, ziehen zum Verschieben", "Cuadro de texto · haz clic para editar, arrastra para mover", "Zone de texte · cliquez pour modifier, faites glisser pour déplacer"],
["Rotated text can't be edited yet", "لا يمكن تعديل النص المائل بعد", "Döndürülmüş metin henüz düzenlenemiyor", "Gedrehter Text kann noch nicht bearbeitet werden", "El texto girado aún no se puede editar", "Le texte pivoté ne peut pas encore être modifié"],
["Move", "تحريك", "Taşı", "Verschieben", "Mover", "Déplacer"],
["Move left", "تحريك لليسار", "Sola taşı", "Nach links", "Mover a la izquierda", "Déplacer à gauche"],
["Move up", "تحريك للأعلى", "Yukarı taşı", "Nach oben", "Mover arriba", "Déplacer vers le haut"],
["Move down", "تحريك للأسفل", "Aşağı taşı", "Nach unten", "Mover abajo", "Déplacer vers le bas"],
["Move right", "تحريك لليمين", "Sağa taşı", "Nach rechts", "Mover a la derecha", "Déplacer à droite"],
["Selected text", "النص المحدد", "Seçili metin", "Ausgewählter Text", "Texto seleccionado", "Texte sélectionné"],
["Font", "الخط", "Yazı tipi", "Schrift", "Fuente", "Police"],
["Original: {font}", "الأصلي: {font}", "Orijinal: {font}", "Original: {font}", "Original: {font}", "Originale : {font}"],
["Font size (pt)", "حجم الخط (نقطة)", "Yazı boyutu (pt)", "Schriftgröße (pt)", "Tamaño de fuente (pt)", "Taille de police (pt)"],
["Text colour", "لون النص", "Metin rengi", "Textfarbe", "Color del texto", "Couleur du texte"],
["Bold", "عريض", "Kalın", "Fett", "Negrita", "Gras"],
["Italic", "مائل", "İtalik", "Kursiv", "Cursiva", "Italique"],
["Align left", "محاذاة لليسار", "Sola hizala", "Linksbündig", "Alinear a la izquierda", "Aligner à gauche"],
["Centre", "توسيط", "Ortala", "Zentriert", "Centrar", "Centrer"],
["Align right", "محاذاة لليمين", "Sağa hizala", "Rechtsbündig", "Alinear a la derecha", "Aligner à droite"],
["Size (pt)", "الحجم (نقطة)", "Boyut (pt)", "Größe (pt)", "Tamaño (pt)", "Taille (pt)"],
["Colour", "اللون", "Renk", "Farbe", "Color", "Couleur"],
["Edit text", "تعديل النص", "Metni düzenle", "Text bearbeiten", "Editar texto", "Modifier le texte"],
["Delete", "حذف", "Sil", "Löschen", "Eliminar", "Supprimer"],
["Text removed.", "حُذف النص.", "Metin silindi.", "Text entfernt.", "Texto eliminado.", "Texte supprimé."],
["Drag the line to move it. Alignment sets which edge stays put when the text gets longer or shorter.", "اسحب السطر لنقله. المحاذاة تحدد أي طرف يبقى ثابتًا عندما يطول النص أو يقصر.", "Taşımak için satırı sürükleyin. Hizalama, metin uzayıp kısaldığında hangi kenarın sabit kalacağını belirler.", "Ziehen Sie die Zeile, um sie zu verschieben. Die Ausrichtung bestimmt, welche Kante fest bleibt, wenn der Text länger oder kürzer wird.", "Arrastra la línea para moverla. La alineación decide qué borde se queda fijo cuando el texto se alarga o se acorta.", "Faites glisser la ligne pour la déplacer. L’alignement indique quel bord reste fixe quand le texte s’allonge ou raccourcit."],
["Selected image", "الصورة المحددة", "Seçili resim", "Ausgewähltes Bild", "Imagen seleccionada", "Image sélectionnée"],
["Width (pt)", "العرض (نقطة)", "Genişlik (pt)", "Breite (pt)", "Ancho (pt)", "Largeur (pt)"],
["Height (pt)", "الارتفاع (نقطة)", "Yükseklik (pt)", "Höhe (pt)", "Alto (pt)", "Hauteur (pt)"],
["Keep proportions", "حافظ على النسب", "Oranları koru", "Proportionen beibehalten", "Mantener proporciones", "Garder les proportions"],
["Rotation (degrees)", "الدوران (درجات)", "Döndürme (derece)", "Drehung (Grad)", "Giro (grados)", "Rotation (degrés)"],
["Rotation (°)", "الدوران (°)", "Döndürme (°)", "Drehung (°)", "Giro (°)", "Rotation (°)"],
["Opacity", "الشفافية", "Opaklık", "Deckkraft", "Opacidad", "Opacité"],
["Rotate left 90°", "تدوير لليسار 90°", "Sola 90° döndür", "90° nach links drehen", "Girar 90° a la izquierda", "Pivoter de 90° à gauche"],
["Rotate right 90°", "تدوير لليمين 90°", "Sağa 90° döndür", "90° nach rechts drehen", "Girar 90° a la derecha", "Pivoter de 90° à droite"],
["Flip horizontally", "قلب أفقي", "Yatay çevir", "Horizontal spiegeln", "Voltear horizontalmente", "Retourner horizontalement"],
["Flip vertically", "قلب عمودي", "Dikey çevir", "Vertikal spiegeln", "Voltear verticalmente", "Retourner verticalement"],
["Front", "للأمام", "Öne", "Vorne", "Delante", "Devant"],
["Back", "للخلف", "Arkaya", "Hinten", "Detrás", "Arrière"],
["Bring to front (above text)", "إحضار للأمام (فوق النص)", "Öne getir (metnin üstüne)", "Nach vorne (über den Text)", "Traer al frente (sobre el texto)", "Mettre au premier plan (au-dessus du texte)"],
["Send to back (behind text)", "إرسال للخلف (خلف النص)", "Arkaya gönder (metnin arkasına)", "Nach hinten (hinter den Text)", "Enviar al fondo (detrás del texto)", "Mettre à l’arrière-plan (derrière le texte)"],
["Replace image…", "استبدال الصورة…", "Resmi değiştir…", "Bild ersetzen…", "Reemplazar imagen…", "Remplacer l’image…"],
["Image removed.", "حُذفت الصورة.", "Resim silindi.", "Bild entfernt.", "Imagen eliminada.", "Image supprimée."],
["Copy", "نسخ", "Kopyala", "Kopieren", "Copiar", "Copier"],
["Duplicate", "تكرار", "Çoğalt", "Duplizieren", "Duplicar", "Dupliquer"],
["Paste", "لصق", "Yapıştır", "Einfügen", "Pegar", "Coller"],
["Paste image here", "الصق الصورة هنا", "Resmi buraya yapıştır", "Bild hier einfügen", "Pegar imagen aquí", "Coller l’image ici"],
["Paste the copied image on this page", "الصق الصورة المنسوخة في هذه الصفحة", "Kopyalanan resmi bu sayfaya yapıştır", "Das kopierte Bild auf dieser Seite einfügen", "Pega la imagen copiada en esta página", "Coller l’image copiée sur cette page"],
["Image copied. Press {k} or use Paste image on any page.", "نُسخت الصورة. اضغط {k} أو استخدم «الصق الصورة هنا» في أي صفحة.", "Resim kopyalandı. {k} tuşuna basın veya herhangi bir sayfada «Resmi buraya yapıştır»ı kullanın.", "Bild kopiert. Drücken Sie {k} oder nutzen Sie „Bild hier einfügen“ auf einer beliebigen Seite.", "Imagen copiada. Pulsa {k} o usa «Pegar imagen aquí» en cualquier página.", "Image copiée. Appuyez sur {k} ou utilisez « Coller l’image ici » sur n’importe quelle page."],
["Image pasted.", "لُصقت الصورة.", "Resim yapıştırıldı.", "Bild eingefügt.", "Imagen pegada.", "Image collée."],
["This image can't be copied.", "لا يمكن نسخ هذه الصورة.", "Bu resim kopyalanamıyor.", "Dieses Bild kann nicht kopiert werden.", "Esta imagen no se puede copiar.", "Cette image ne peut pas être copiée."],
["Drag the image to move it, the square handles to resize (corners keep proportions; hold Shift to stretch), and the round handle to rotate (hold Shift for 15° steps).", "اسحب الصورة لنقلها، والمقابض المربعة لتغيير حجمها (الزوايا تحافظ على النسب؛ اضغط Shift للمطّ)، والمقبض الدائري لتدويرها (اضغط Shift لخطوات 15°).", "Taşımak için resmi, boyutlandırmak için kare tutamaçları (köşeler oranı korur; esnetmek için Shift basılı tutun), döndürmek için yuvarlak tutamacı sürükleyin (15° adımlar için Shift).", "Ziehen Sie das Bild zum Verschieben, die eckigen Griffe zum Skalieren (Ecken behalten die Proportionen; Umschalt zum Strecken) und den runden Griff zum Drehen (Umschalt für 15°-Schritte).", "Arrastra la imagen para moverla, los tiradores cuadrados para cambiar su tamaño (las esquinas mantienen las proporciones; Mayús para estirar) y el tirador redondo para girarla (Mayús para pasos de 15°).", "Faites glisser l’image pour la déplacer, les poignées carrées pour la redimensionner (les coins gardent les proportions ; maintenez Maj pour étirer) et la poignée ronde pour la faire pivoter (Maj pour des pas de 15°)."],
["Couldn't load the fonts for this language: {err}", "تعذّر تحميل خطوط هذه اللغة: {err}", "Bu dilin yazı tipleri yüklenemedi: {err}", "Die Schriften für diese Sprache konnten nicht geladen werden: {err}", "No se pudieron cargar las fuentes de este idioma: {err}", "Impossible de charger les polices de cette langue : {err}"],
["Kept the original font ({font}).", "حافظنا على الخط الأصلي ({font}).", "Orijinal yazı tipi korundu ({font}).", "Originalschrift beibehalten ({font}).", "Se conservó la fuente original ({font}).", "Police d’origine conservée ({font})."],
["Written with the Noto font for this language.", "كُتب بخط Noto الخاص بهذه اللغة.", "Bu dil için Noto yazı tipiyle yazıldı.", "Mit der Noto-Schrift für diese Sprache geschrieben.", "Escrito con la fuente Noto de este idioma.", "Écrit avec la police Noto de cette langue."],
["Arabic written right-to-left with joined letters, in {font} (the file's own Arabic font can't be reused for new words).", "كُتبت العربية من اليمين إلى اليسار بحروف متصلة، بخط {font} (لا يمكن إعادة استخدام الخط العربي الموجود في الملف لكلمات جديدة).", "Arapça sağdan sola, bitişik harflerle {font} ile yazıldı (dosyanın kendi Arapça yazı tipi yeni kelimeler için kullanılamaz).", "Arabisch von rechts nach links mit verbundenen Buchstaben in {font} geschrieben (die arabische Schrift der Datei kann für neue Wörter nicht verwendet werden).", "Árabe escrito de derecha a izquierda con letras enlazadas, en {font} (la fuente árabe del archivo no se puede reutilizar para palabras nuevas).", "Arabe écrit de droite à gauche avec des lettres liées, en {font} (la police arabe du fichier ne peut pas être réutilisée pour de nouveaux mots)."],
["The new text is {n} pt wider than before; check it doesn't overlap.", "النص الجديد أعرض من السابق بـ {n} نقطة؛ تأكد أنه لا يتداخل مع غيره.", "Yeni metin öncekinden {n} pt daha geniş; üst üste binmediğini kontrol edin.", "Der neue Text ist {n} pt breiter als vorher; prüfen Sie, dass nichts überlappt.", "El texto nuevo es {n} pt más ancho que antes; comprueba que no se superponga.", "Le nouveau texte est plus large de {n} pt ; vérifiez qu’il ne chevauche rien."],
["same size as {f}", "بنفس مقاس {f}", "{f} ile aynı boyutta", "gleich breit wie {f}", "mismo tamaño que {f}", "même taille que {f}"],
["The file only carries the letters it already used in {font}, and some of what you typed isn't among them, so this line now uses {fb}.", "الملف يحتوي فقط على الحروف التي استخدمها في {font}، وبعض ما كتبته ليس منها، لذلك أصبح هذا السطر بخط {fb}.", "Dosya yalnızca {font} içinde kullandığı harfleri taşıyor ve yazdıklarınızın bazıları bunların arasında yok; bu yüzden bu satır artık {fb} kullanıyor.", "Die Datei enthält nur die Buchstaben, die sie in {font} bereits verwendet, und manches, was Sie getippt haben, gehört nicht dazu. Diese Zeile nutzt daher jetzt {fb}.", "El archivo solo incluye las letras que ya usaba en {font}, y algunas de las que escribiste no están, así que esta línea ahora usa {fb}.", "Le fichier ne contient que les lettres déjà utilisées dans {font}, et une partie de ce que vous avez tapé n’en fait pas partie : cette ligne utilise donc {fb}."],
["The file only carries the letters it already used in {font}, and some of what you typed isn't among them, so this line now uses {fb}, with Noto fonts for the other languages.", "الملف يحتوي فقط على الحروف التي استخدمها في {font}، وبعض ما كتبته ليس منها، لذلك أصبح هذا السطر بخط {fb}، مع خطوط Noto للغات الأخرى.", "Dosya yalnızca {font} içinde kullandığı harfleri taşıyor ve yazdıklarınızın bazıları bunların arasında yok; bu yüzden bu satır artık {fb} kullanıyor, diğer diller için Noto yazı tipleriyle.", "Die Datei enthält nur die Buchstaben, die sie in {font} bereits verwendet, und manches, was Sie getippt haben, gehört nicht dazu. Diese Zeile nutzt daher jetzt {fb}, mit Noto-Schriften für die anderen Sprachen.", "El archivo solo incluye las letras que ya usaba en {font}, y algunas de las que escribiste no están, así que esta línea ahora usa {fb}, con fuentes Noto para los otros idiomas.", "Le fichier ne contient que les lettres déjà utilisées dans {font}, et une partie de ce que vous avez tapé n’en fait pas partie : cette ligne utilise donc {fb}, avec des polices Noto pour les autres langues."],
["Note: {chars} can't be shown and became \"?\".", "ملاحظة: لا يمكن عرض {chars} فأصبحت \"?\".", "Not: {chars} gösterilemiyor ve \"?\" oldu.", "Hinweis: {chars} kann nicht dargestellt werden und wurde zu \"?\".", "Nota: {chars} no se puede mostrar y se convirtió en \"?\".", "Remarque : {chars} ne peut pas être affiché et est devenu « ? »."],
["space", "مسافة", "boşluk", "Leerzeichen", "espacio", "espace"],
["some characters", "بعض الحروف", "bazı karakterler", "einige Zeichen", "algunos caracteres", "certains caractères"],
["Now in {font}.", "الآن بخط {font}.", "Artık {font}.", "Jetzt in {font}.", "Ahora en {font}.", "Maintenant en {font}."],
["Arabic in {font}.", "العربية بخط {font}.", "Arapça, {font}.", "Arabisch in {font}.", "Árabe en {font}.", "Arabe en {font}."],
["Moved.", "تم النقل.", "Taşındı.", "Verschoben.", "Movido.", "Déplacé."],
["Rotate", "تدوير", "Döndür", "Drehen", "Girar", "Pivoter"],
["Image sent behind the text.", "أُرسلت الصورة خلف النص.", "Resim metnin arkasına gönderildi.", "Bild hinter den Text gestellt.", "Imagen enviada detrás del texto.", "Image placée derrière le texte."],
["Image brought in front of the text.", "أُحضرت الصورة أمام النص.", "Resim metnin önüne getirildi.", "Bild vor den Text geholt.", "Imagen traída delante del texto.", "Image placée devant le texte."],
["Done. This image was drawn in a way that needed a wider removal; check nearby images.", "تم. هذه الصورة مرسومة بطريقة احتاجت حذفًا أوسع؛ تحقّق من الصور القريبة.", "Tamam. Bu resim daha geniş bir silme gerektiren bir şekilde çizilmiş; yakındaki resimleri kontrol edin.", "Erledigt. Dieses Bild war so gezeichnet, dass ein größerer Bereich entfernt werden musste; prüfen Sie Bilder in der Nähe.", "Hecho. Esta imagen estaba dibujada de forma que hubo que quitar una zona más amplia; revisa las imágenes cercanas.", "Terminé. Cette image était dessinée d’une façon qui a demandé un retrait plus large ; vérifiez les images voisines."],
["That edit failed: {err}", "فشل هذا التعديل: {err}", "Bu düzenleme başarısız oldu: {err}", "Diese Änderung ist fehlgeschlagen: {err}", "Esa edición falló: {err}", "Cette modification a échoué : {err}"],
["Nothing to undo.", "لا يوجد ما يمكن التراجع عنه.", "Geri alınacak bir şey yok.", "Nichts rückgängig zu machen.", "No hay nada que deshacer.", "Rien à annuler."],
["Nothing to redo.", "لا يوجد ما يمكن إعادته.", "Yinelenecek bir şey yok.", "Nichts zu wiederholen.", "No hay nada que rehacer.", "Rien à rétablir."],
["Back to editing.", "عدت إلى التعديل.", "Düzenlemeye dönüldü.", "Zurück zum Bearbeiten.", "De vuelta a la edición.", "Retour à la modification."],
["Drag a box on the page for wrapped text, or click for a single line. Click Add text again (or Esc) to stop.", "اسحب مربعًا على الصفحة لنص ملتف، أو انقر لسطر واحد. انقر إضافة نص مرة أخرى (أو Esc) للتوقف.", "Kayan metin için sayfada bir kutu çizin veya tek satır için tıklayın. Durmak için Metin ekle'ye tekrar tıklayın (veya Esc).", "Ziehen Sie ein Feld für umbrechenden Text auf oder klicken Sie für eine Zeile. Erneut auf Text hinzufügen klicken (oder Esc), um aufzuhören.", "Dibuja un cuadro en la página para texto con ajuste o haz clic para una sola línea. Vuelve a pulsar Añadir texto (o Esc) para parar.", "Tracez une zone sur la page pour un texte avec retour à la ligne, ou cliquez pour une seule ligne. Cliquez à nouveau sur Ajouter du texte (ou Échap) pour arrêter."],
["Drag a box on the page where the image should go (or just click).", "اسحب مربعًا على الصفحة حيث يجب أن تكون الصورة (أو انقر فقط).", "Resmin gideceği yere sayfada bir kutu çizin (veya sadece tıklayın).", "Ziehen Sie ein Feld an der Stelle auf, an der das Bild hin soll (oder klicken Sie einfach).", "Dibuja un cuadro en la página donde debe ir la imagen (o simplemente haz clic).", "Tracez un cadre sur la page à l’endroit où doit aller l’image (ou cliquez simplement)."],
["Image added. Click it to select or delete.", "أُضيفت الصورة. انقر عليها لتحديدها أو حذفها.", "Resim eklendi. Seçmek veya silmek için tıklayın.", "Bild hinzugefügt. Klicken Sie darauf, um es auszuwählen oder zu löschen.", "Imagen añadida. Haz clic en ella para seleccionarla o eliminarla.", "Image ajoutée. Cliquez dessus pour la sélectionner ou la supprimer."],
["Nothing added. Click or drag on the page to start a text box, or press Esc to stop.", "لم يُضف شيء. انقر أو اسحب على الصفحة لبدء مربع نص، أو اضغط Esc للتوقف.", "Hiçbir şey eklenmedi. Metin kutusu başlatmak için sayfaya tıklayın veya sürükleyin ya da durmak için Esc'ye basın.", "Nichts hinzugefügt. Klicken oder ziehen Sie auf der Seite, um ein Textfeld zu beginnen, oder drücken Sie Esc.", "No se añadió nada. Haz clic o arrastra en la página para empezar un cuadro de texto, o pulsa Esc para parar.", "Rien d’ajouté. Cliquez ou tracez sur la page pour commencer une zone de texte, ou appuyez sur Échap pour arrêter."],
["Added. {chars} can't be shown in the standard fonts and became \"?\".", "تمت الإضافة. لا يمكن عرض {chars} بالخطوط القياسية فأصبحت \"?\".", "Eklendi. {chars} standart yazı tiplerinde gösterilemiyor ve \"?\" oldu.", "Hinzugefügt. {chars} kann in den Standardschriften nicht dargestellt werden und wurde zu \"?\".", "Añadido. {chars} no se puede mostrar con las fuentes estándar y se convirtió en \"?\".", "Ajouté. {chars} ne peut pas être affiché avec les polices standard et est devenu « ? »."],
["Text added. Ctrl+Z removes it; click it to edit, drag to move, drag its side handles to resize.", "أُضيف النص. Ctrl+Z يحذفه؛ انقر عليه للتعديل، واسحبه للنقل، واسحب مقابضه الجانبية لتغيير عرضه.", "Metin eklendi. Ctrl+Z kaldırır; düzenlemek için tıklayın, taşımak için sürükleyin, boyutlandırmak için yan tutamaçları sürükleyin.", "Text hinzugefügt. Strg+Z entfernt ihn; klicken zum Bearbeiten, ziehen zum Verschieben, seitliche Griffe ziehen zum Ändern der Breite.", "Texto añadido. Ctrl+Z lo quita; haz clic para editarlo, arrástralo para moverlo y arrastra sus tiradores laterales para cambiar su tamaño.", "Texte ajouté. Ctrl+Z le retire ; cliquez dessus pour le modifier, faites-le glisser pour le déplacer, tirez ses poignées latérales pour le redimensionner."],
["Text box removed.", "حُذف مربع النص.", "Metin kutusu silindi.", "Textfeld entfernt.", "Cuadro de texto eliminado.", "Zone de texte supprimée."],
["Text box", "مربع نص", "Metin kutusu", "Textfeld", "Cuadro de texto", "Zone de texte"],
["Box width (pt), 0 = fit the text", "عرض المربع (نقطة)، 0 = بحجم النص", "Kutu genişliği (pt), 0 = metne sığdır", "Feldbreite (pt), 0 = an Text anpassen", "Ancho del cuadro (pt), 0 = ajustar al texto", "Largeur de la zone (pt), 0 = s’adapter au texte"],
["Box width (pt, 0 = fit text)", "عرض المربع (نقطة، 0 = بحجم النص)", "Kutu genişliği (pt, 0 = metne sığdır)", "Feldbreite (pt, 0 = an Text anpassen)", "Ancho del cuadro (pt, 0 = ajustar)", "Largeur de la zone (pt, 0 = s’adapter au texte)"],
["Drag the box to move it and its side handles to make it wider or narrower; the text re-wraps. In a drawn box Enter starts a new line; Ctrl+Enter (⌘+Enter) or clicking outside finishes.", "اسحب المربع لنقله ومقابضه الجانبية لتوسيعه أو تضييقه؛ يعاد التفاف النص. داخل المربع Enter يبدأ سطرًا جديدًا؛ Ctrl+Enter (⌘+Enter) أو النقر خارجه ينهي.", "Taşımak için kutuyu, genişletmek veya daraltmak için yan tutamaçlarını sürükleyin; metin yeniden kayar. Çizilen kutuda Enter yeni satır açar; Ctrl+Enter (⌘+Enter) veya dışarı tıklamak bitirir.", "Ziehen Sie das Feld zum Verschieben und die seitlichen Griffe, um es breiter oder schmaler zu machen; der Text bricht neu um. Im Feld beginnt Enter eine neue Zeile; Strg+Enter (⌘+Enter) oder ein Klick daneben beendet.", "Arrastra el cuadro para moverlo y sus tiradores laterales para ensancharlo o estrecharlo; el texto se reajusta. En un cuadro, Intro empieza una línea nueva; Ctrl+Intro (⌘+Intro) o hacer clic fuera termina.", "Faites glisser la zone pour la déplacer et ses poignées latérales pour l’élargir ou la rétrécir ; le texte se réorganise. Dans une zone tracée, Entrée commence une nouvelle ligne ; Ctrl+Entrée (⌘+Entrée) ou un clic à l’extérieur termine."],
["Couldn't build the PDF: {err}", "تعذّر إنشاء ملف PDF: {err}", "PDF oluşturulamadı: {err}", "Das PDF konnte nicht erstellt werden: {err}", "No se pudo crear el PDF: {err}", "Impossible de créer le PDF : {err}"],
["Saved {name}", "تم حفظ {name}", "{name} kaydedildi", "{name} gespeichert", "Guardado {name}", "{name} enregistré"],
["Download unavailable here ({err}).", "التنزيل غير متاح هنا ({err}).", "İndirme burada kullanılamıyor ({err}).", "Herunterladen ist hier nicht möglich ({err}).", "La descarga no está disponible aquí ({err}).", "Téléchargement indisponible ici ({err})."],
["Downloaded {name}", "تم تنزيل {name}", "{name} indirildi", "{name} heruntergeladen", "Descargado {name}", "{name} téléchargé"],
["Page {a} of {b}. Jump to a page", "صفحة {a} من {b}. انتقل إلى صفحة", "Sayfa {a} / {b}. Bir sayfaya git", "Seite {a} von {b}. Zu einer Seite springen", "Página {a} de {b}. Ir a una página", "Page {a} sur {b}. Aller à une page"],
["Sharing failed. Use Download instead.", "فشلت المشاركة. استخدم التنزيل بدلًا منها.", "Paylaşım başarısız oldu. Bunun yerine İndir'i kullanın.", "Teilen fehlgeschlagen. Nutzen Sie stattdessen Herunterladen.", "No se pudo compartir. Usa Descargar en su lugar.", "Le partage a échoué. Utilisez Télécharger à la place."],
// ---- accounts, signing, saving
["That email and password don't match. Check them or reset your password.", "البريد الإلكتروني وكلمة المرور غير متطابقين. تحقّق منهما أو أعد تعيين كلمة المرور.", "E-posta ve şifre eşleşmiyor. Kontrol edin veya şifrenizi sıfırlayın.", "E-Mail und Passwort passen nicht zusammen. Prüfen Sie sie oder setzen Sie Ihr Passwort zurück.", "El correo y la contraseña no coinciden. Revísalos o restablece tu contraseña.", "Cet e-mail et ce mot de passe ne correspondent pas. Vérifiez-les ou réinitialisez votre mot de passe."],
["Please confirm your email first. We sent you a link when you signed up.", "يرجى تأكيد بريدك الإلكتروني أولًا. أرسلنا لك رابطًا عند التسجيل.", "Lütfen önce e-postanızı onaylayın. Kaydolduğunuzda size bir bağlantı gönderdik.", "Bitte bestätigen Sie zuerst Ihre E-Mail. Wir haben Ihnen bei der Registrierung einen Link geschickt.", "Confirma primero tu correo. Te enviamos un enlace al registrarte.", "Confirmez d’abord votre e-mail. Nous vous avons envoyé un lien lors de l’inscription."],
["There is already an account with this email. Sign in instead.", "يوجد حساب بهذا البريد الإلكتروني بالفعل. سجّل الدخول بدلًا من ذلك.", "Bu e-postayla zaten bir hesap var. Bunun yerine giriş yapın.", "Mit dieser E-Mail gibt es bereits ein Konto. Melden Sie sich stattdessen an.", "Ya hay una cuenta con este correo. Inicia sesión.", "Un compte existe déjà avec cet e-mail. Connectez-vous plutôt."],
["Use a password of at least 8 characters.", "استخدم كلمة مرور من 8 أحرف على الأقل.", "En az 8 karakterli bir şifre kullanın.", "Verwenden Sie ein Passwort mit mindestens 8 Zeichen.", "Usa una contraseña de al menos 8 caracteres.", "Utilisez un mot de passe d’au moins 8 caractères."],
["Too many attempts. Please wait a minute and try again.", "محاولات كثيرة. انتظر دقيقة ثم حاول مرة أخرى.", "Çok fazla deneme. Lütfen bir dakika bekleyip tekrar deneyin.", "Zu viele Versuche. Bitte warten Sie eine Minute und versuchen Sie es erneut.", "Demasiados intentos. Espera un minuto y vuelve a intentarlo.", "Trop de tentatives. Patientez une minute et réessayez."],
["You've reached the limit for your account. Delete some items to add more.", "وصلت إلى الحد المسموح لحسابك. احذف بعض العناصر لتضيف المزيد.", "Hesabınızın sınırına ulaştınız. Daha fazla eklemek için bazı öğeleri silin.", "Sie haben das Limit Ihres Kontos erreicht. Löschen Sie einige Einträge, um weitere hinzuzufügen.", "Has llegado al límite de tu cuenta. Elimina algunos elementos para añadir más.", "Vous avez atteint la limite de votre compte. Supprimez des éléments pour en ajouter d’autres."],
["Can't reach the server. Check your connection and try again.", "تعذّر الوصول إلى الخادم. تحقّق من اتصالك وحاول مرة أخرى.", "Sunucuya ulaşılamıyor. Bağlantınızı kontrol edip tekrar deneyin.", "Server nicht erreichbar. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.", "No se puede conectar con el servidor. Revisa tu conexión y vuelve a intentarlo.", "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez."],
["Sign in", "تسجيل الدخول", "Giriş yap", "Anmelden", "Iniciar sesión", "Se connecter"],
["Account", "الحساب", "Hesap", "Konto", "Cuenta", "Compte"],
["My files", "ملفاتي", "Dosyalarım", "Meine Dateien", "Mis archivos", "Mes fichiers"],
["My signatures", "تواقيعي", "İmzalarım", "Meine Unterschriften", "Mis firmas", "Mes signatures"],
["Account settings", "إعدادات الحساب", "Hesap ayarları", "Kontoeinstellungen", "Ajustes de la cuenta", "Paramètres du compte"],
["Sign out", "تسجيل الخروج", "Çıkış yap", "Abmelden", "Cerrar sesión", "Se déconnecter"],
["Create a free account", "أنشئ حسابًا مجانيًا", "Ücretsiz hesap oluştur", "Kostenloses Konto erstellen", "Crea una cuenta gratis", "Créer un compte gratuit"],
["Create account", "إنشاء حساب", "Hesap oluştur", "Konto erstellen", "Crear cuenta", "Créer un compte"],
["Reset your password", "أعد تعيين كلمة المرور", "Şifrenizi sıfırlayın", "Passwort zurücksetzen", "Restablece tu contraseña", "Réinitialiser votre mot de passe"],
["Send reset link", "أرسل رابط إعادة التعيين", "Sıfırlama bağlantısı gönder", "Link zum Zurücksetzen senden", "Enviar enlace", "Envoyer le lien"],
["Name", "الاسم", "Ad", "Name", "Nombre", "Nom"],
["What should we call you?", "بماذا نناديك؟", "Size nasıl hitap edelim?", "Wie sollen wir Sie nennen?", "¿Cómo te llamamos?", "Comment devons-nous vous appeler ?"],
["Email", "البريد الإلكتروني", "E-posta", "E-Mail", "Correo electrónico", "E-mail"],
["Password", "كلمة المرور", "Şifre", "Passwort", "Contraseña", "Mot de passe"],
["At least 8 characters. By creating an account you agree to the <a href=\"/terms\">terms</a> and <a href=\"/privacy\">privacy policy</a>.", "8 أحرف على الأقل. بإنشاء حساب فإنك توافق على <a href=\"/terms\">الشروط</a> و<a href=\"/privacy\">سياسة الخصوصية</a>.", "En az 8 karakter. Hesap oluşturarak <a href=\"/terms\">şartları</a> ve <a href=\"/privacy\">gizlilik politikasını</a> kabul etmiş olursunuz.", "Mindestens 8 Zeichen. Mit dem Erstellen eines Kontos stimmen Sie den <a href=\"/terms\">Nutzungsbedingungen</a> und der <a href=\"/privacy\">Datenschutzerklärung</a> zu.", "Al menos 8 caracteres. Al crear una cuenta aceptas los <a href=\"/terms\">términos</a> y la <a href=\"/privacy\">política de privacidad</a>.", "Au moins 8 caractères. En créant un compte, vous acceptez les <a href=\"/terms\">conditions</a> et la <a href=\"/privacy\">politique de confidentialité</a>."],
["Forgot your password?", "نسيت كلمة المرور؟", "Şifrenizi mi unuttunuz?", "Passwort vergessen?", "¿Olvidaste tu contraseña?", "Mot de passe oublié ?"],
["Back to sign in", "العودة لتسجيل الدخول", "Girişe dön", "Zurück zur Anmeldung", "Volver a iniciar sesión", "Retour à la connexion"],
["Please enter a valid email address.", "يرجى إدخال بريد إلكتروني صحيح.", "Lütfen geçerli bir e-posta adresi girin.", "Bitte geben Sie eine gültige E-Mail-Adresse ein.", "Introduce un correo electrónico válido.", "Saisissez une adresse e-mail valide."],
["One moment…", "لحظة…", "Bir saniye…", "Einen Moment…", "Un momento…", "Un instant…"],
["Signed in.", "تم تسجيل الدخول.", "Giriş yapıldı.", "Angemeldet.", "Sesión iniciada.", "Connecté."],
["Account created. You're signed in.", "تم إنشاء الحساب وتسجيل دخولك.", "Hesap oluşturuldu. Giriş yaptınız.", "Konto erstellt. Sie sind angemeldet.", "Cuenta creada. Has iniciado sesión.", "Compte créé. Vous êtes connecté."],
["Check your inbox: we sent a link to confirm your email. Then sign in here.", "تفقّد بريدك: أرسلنا رابطًا لتأكيد بريدك الإلكتروني. بعدها سجّل الدخول هنا.", "Gelen kutunuzu kontrol edin: e-postanızı onaylamak için bir bağlantı gönderdik. Sonra buradan giriş yapın.", "Sehen Sie in Ihr Postfach: Wir haben einen Link zur Bestätigung Ihrer E-Mail geschickt. Melden Sie sich danach hier an.", "Revisa tu bandeja de entrada: te enviamos un enlace para confirmar tu correo. Después inicia sesión aquí.", "Consultez votre boîte de réception : nous avons envoyé un lien pour confirmer votre e-mail. Connectez-vous ensuite ici."],
["If that email has an account, a reset link is on its way.", "إذا كان لهذا البريد حساب، فرابط إعادة التعيين في طريقه إليك.", "Bu e-postanın bir hesabı varsa sıfırlama bağlantısı yolda.", "Wenn zu dieser E-Mail ein Konto existiert, ist ein Link zum Zurücksetzen unterwegs.", "Si ese correo tiene una cuenta, el enlace para restablecerla va de camino.", "Si cet e-mail a un compte, un lien de réinitialisation est en route."],
["Accounts can't load here. Please try again on exactpdfedit.com.", "لا يمكن تحميل الحسابات هنا. حاول مرة أخرى على exactpdfedit.com.", "Hesaplar burada yüklenemiyor. Lütfen exactpdfedit.com'da tekrar deneyin.", "Konten können hier nicht geladen werden. Bitte versuchen Sie es auf exactpdfedit.com.", "Las cuentas no se pueden cargar aquí. Inténtalo en exactpdfedit.com.", "Les comptes ne peuvent pas se charger ici. Réessayez sur exactpdfedit.com."],
["Please sign in first.", "يرجى تسجيل الدخول أولًا.", "Lütfen önce giriş yapın.", "Bitte melden Sie sich zuerst an.", "Inicia sesión primero.", "Connectez-vous d’abord."],
["This file isn't in your account any more.", "هذا الملف لم يعد موجودًا في حسابك.", "Bu dosya artık hesabınızda değil.", "Diese Datei ist nicht mehr in Ihrem Konto.", "Este archivo ya no está en tu cuenta.", "Ce fichier n’est plus dans votre compte."],
["Close", "إغلاق", "Kapat", "Schließen", "Cerrar", "Fermer"],
["Accounts aren't available here. Use exactpdfedit.com.", "الحسابات غير متاحة هنا. استخدم exactpdfedit.com.", "Hesaplar burada kullanılamıyor. exactpdfedit.com'u kullanın.", "Konten sind hier nicht verfügbar. Nutzen Sie exactpdfedit.com.", "Las cuentas no están disponibles aquí. Usa exactpdfedit.com.", "Les comptes ne sont pas disponibles ici. Utilisez exactpdfedit.com."],
["Sign in to continue", "سجّل الدخول للمتابعة", "Devam etmek için giriş yapın", "Zum Fortfahren anmelden", "Inicia sesión para continuar", "Connectez-vous pour continuer"],
["Your edits stay open while you sign in.", "تعديلاتك تبقى مفتوحة أثناء تسجيل الدخول.", "Giriş yaparken düzenlemeleriniz açık kalır.", "Ihre Änderungen bleiben offen, während Sie sich anmelden.", "Tus cambios siguen abiertos mientras inicias sesión.", "Vos modifications restent ouvertes pendant la connexion."],
["Saving keeps this PDF in your free account so you can open it again later.", "الحفظ يُبقي هذا الملف في حسابك المجاني لتفتحه لاحقًا.", "Kaydetmek bu PDF'yi ücretsiz hesabınızda tutar, böylece daha sonra yeniden açabilirsiniz.", "Speichern legt dieses PDF in Ihrem kostenlosen Konto ab, damit Sie es später wieder öffnen können.", "Guardar conserva este PDF en tu cuenta gratuita para que puedas abrirlo más tarde.", "Enregistrer garde ce PDF dans votre compte gratuit pour le rouvrir plus tard."],
["Saving…", "جارٍ الحفظ…", "Kaydediliyor…", "Wird gespeichert…", "Guardando…", "Enregistrement…"],
["Saved to My files: {name}", "حُفظ في ملفاتي: {name}", "Dosyalarım'a kaydedildi: {name}", "In Meine Dateien gespeichert: {name}", "Guardado en Mis archivos: {name}", "Enregistré dans Mes fichiers : {name}"],
["Couldn't save: {err}", "تعذّر الحفظ: {err}", "Kaydedilemedi: {err}", "Speichern fehlgeschlagen: {err}", "No se pudo guardar: {err}", "Impossible d’enregistrer : {err}"],
["Keep your files", "احتفظ بملفاتك", "Dosyalarınızı saklayın", "Dateien behalten", "Guarda tus archivos", "Gardez vos fichiers"],
["Downloaded. Want to keep a copy?", "تم التنزيل. هل تريد الاحتفاظ بنسخة؟", "İndirildi. Bir kopyasını saklamak ister misiniz?", "Heruntergeladen. Möchten Sie eine Kopie behalten?", "Descargado. ¿Quieres guardar una copia?", "Téléchargé. Voulez-vous en garder une copie ?"],
["Keep your PDFs safe", "احفظ ملفاتك بأمان", "PDF'lerinizi güvende tutun", "Bewahren Sie Ihre PDFs sicher auf", "Guarda tus PDF de forma segura", "Gardez vos PDF en sécurité"],
["Create a free account to save your PDFs and signatures, and come back to them any time from any device.", "أنشئ حسابًا مجانيًا لحفظ ملفاتك وتواقيعك والرجوع إليها في أي وقت ومن أي جهاز.", "PDF'lerinizi ve imzalarınızı kaydetmek ve onlara istediğiniz zaman, her cihazdan dönmek için ücretsiz bir hesap oluşturun.", "Erstellen Sie ein kostenloses Konto, um Ihre PDFs und Unterschriften zu speichern und jederzeit auf jedem Gerät darauf zuzugreifen.", "Crea una cuenta gratis para guardar tus PDF y firmas, y volver a ellos cuando quieras desde cualquier dispositivo.", "Créez un compte gratuit pour enregistrer vos PDF et vos signatures, et les retrouver à tout moment sur n’importe quel appareil."],
["Create free account", "أنشئ حسابًا مجانيًا", "Ücretsiz hesap oluştur", "Kostenloses Konto erstellen", "Crear cuenta gratis", "Créer un compte gratuit"],
["Not now", "ليس الآن", "Şimdi değil", "Nicht jetzt", "Ahora no", "Pas maintenant"],
["Don't show this again", "لا تُظهر هذا مرة أخرى", "Bunu bir daha gösterme", "Nicht mehr anzeigen", "No volver a mostrar", "Ne plus afficher"],
["Account ready. Saving this PDF to My files…", "الحساب جاهز. جارٍ حفظ هذا الملف في ملفاتي…", "Hesap hazır. Bu PDF Dosyalarım'a kaydediliyor…", "Konto bereit. Dieses PDF wird in Meine Dateien gespeichert…", "Cuenta lista. Guardando este PDF en Mis archivos…", "Compte prêt. Enregistrement de ce PDF dans Mes fichiers…"],
["Create your free account", "أنشئ حسابك المجاني", "Ücretsiz hesabınızı oluşturun", "Erstellen Sie Ihr kostenloses Konto", "Crea tu cuenta gratis", "Créez votre compte gratuit"],
["Your edits stay open while you sign up.", "تعديلاتك تبقى مفتوحة أثناء التسجيل.", "Kaydolurken düzenlemeleriniz açık kalır.", "Ihre Änderungen bleiben offen, während Sie sich registrieren.", "Tus cambios siguen abiertos mientras te registras.", "Vos modifications restent ouvertes pendant l’inscription."],
["Opening your saved file…", "جارٍ فتح ملفك المحفوظ…", "Kayıtlı dosyanız açılıyor…", "Ihre gespeicherte Datei wird geöffnet…", "Abriendo tu archivo guardado…", "Ouverture de votre fichier enregistré…"],
["Couldn't open the saved file: {err}", "تعذّر فتح الملف المحفوظ: {err}", "Kayıtlı dosya açılamadı: {err}", "Die gespeicherte Datei konnte nicht geöffnet werden: {err}", "No se pudo abrir el archivo guardado: {err}", "Impossible d’ouvrir le fichier enregistré : {err}"],
["This file is saved in an account.", "هذا الملف محفوظ في حساب.", "Bu dosya bir hesapta kayıtlı.", "Diese Datei ist in einem Konto gespeichert.", "Este archivo está guardado en una cuenta.", "Ce fichier est enregistré dans un compte."],
["Open a PDF first, then add your signature.", "افتح ملف PDF أولًا ثم أضف توقيعك.", "Önce bir PDF açın, sonra imzanızı ekleyin.", "Öffnen Sie zuerst ein PDF und fügen Sie dann Ihre Unterschrift hinzu.", "Abre primero un PDF y luego añade tu firma.", "Ouvrez d’abord un PDF, puis ajoutez votre signature."],
["Add your signature", "أضف توقيعك", "İmzanızı ekleyin", "Unterschrift hinzufügen", "Añade tu firma", "Ajoutez votre signature"],
["Draw", "رسم", "Çiz", "Zeichnen", "Dibujar", "Dessiner"],
["Type", "كتابة", "Yaz", "Tippen", "Escribir", "Taper"],
["Ink", "الحبر", "Mürekkep", "Tinte", "Tinta", "Encre"],
["Black ink", "حبر أسود", "Siyah mürekkep", "Schwarze Tinte", "Tinta negra", "Encre noire"],
["Blue ink", "حبر أزرق", "Mavi mürekkep", "Blaue Tinte", "Tinta azul", "Encre bleue"],
["Red ink", "حبر أحمر", "Kırmızı mürekkep", "Rote Tinte", "Tinta roja", "Encre rouge"],
["Save to my account", "احفظه في حسابي", "Hesabıma kaydet", "In meinem Konto speichern", "Guardar en mi cuenta", "Enregistrer dans mon compte"],
["Save for next time (sign in)", "احفظه للمرة القادمة (سجّل الدخول)", "Sonraki sefer için kaydet (giriş yapın)", "Für nächstes Mal speichern (Anmeldung)", "Guardar para la próxima vez (inicia sesión)", "Garder pour la prochaine fois (connexion)"],
["Language", "اللغة", "Dil", "Sprache", "Idioma", "Langue"],
["Changing the language reloads the editor and closes this PDF. Download or save it first. Continue?", "تغيير اللغة يعيد تحميل المحرّر ويغلق هذا الملف. نزّله أو احفظه أولًا. هل تريد المتابعة؟", "Dili değiştirmek düzenleyiciyi yeniden yükler ve bu PDF'yi kapatır. Önce indirin veya kaydedin. Devam edilsin mi?", "Ein Sprachwechsel lädt den Editor neu und schließt dieses PDF. Laden Sie es vorher herunter oder speichern Sie es. Fortfahren?", "Cambiar el idioma recarga el editor y cierra este PDF. Descárgalo o guárdalo antes. ¿Continuar?", "Changer de langue recharge l’éditeur et ferme ce PDF. Téléchargez-le ou enregistrez-le d’abord. Continuer ?"],
["Cancel", "إلغاء", "İptal", "Abbrechen", "Cancelar", "Annuler"],
["Place signature", "ضع التوقيع", "İmzayı yerleştir", "Unterschrift platzieren", "Colocar firma", "Placer la signature"],
["Your saved signatures", "تواقيعك المحفوظة", "Kayıtlı imzalarınız", "Ihre gespeicherten Unterschriften", "Tus firmas guardadas", "Vos signatures enregistrées"],
["Use this signature", "استخدم هذا التوقيع", "Bu imzayı kullan", "Diese Unterschrift verwenden", "Usar esta firma", "Utiliser cette signature"],
["Couldn't load that signature: {err}", "تعذّر تحميل هذا التوقيع: {err}", "Bu imza yüklenemedi: {err}", "Diese Unterschrift konnte nicht geladen werden: {err}", "No se pudo cargar esa firma: {err}", "Impossible de charger cette signature : {err}"],
["Sign above the line with your mouse, finger or pen", "وقّع فوق الخط بالماوس أو بإصبعك أو بالقلم", "Fare, parmak veya kalemle çizginin üstüne imzalayın", "Unterschreiben Sie über der Linie mit Maus, Finger oder Stift", "Firma sobre la línea con el ratón, el dedo o un lápiz", "Signez au-dessus de la ligne avec la souris, le doigt ou un stylet"],
["Clear", "مسح", "Temizle", "Löschen", "Borrar", "Effacer"],
["Your name", "اسمك", "Adınız", "Ihr Name", "Tu nombre", "Votre nom"],
["Type your name", "اكتب اسمك", "Adınızı yazın", "Namen eingeben", "Escribe tu nombre", "Tapez votre nom"],
["Choose a photo or scan of your signature (PNG or JPG).", "اختر صورة أو مسحًا ضوئيًا لتوقيعك (PNG أو JPG).", "İmzanızın bir fotoğrafını veya taramasını seçin (PNG veya JPG).", "Wählen Sie ein Foto oder einen Scan Ihrer Unterschrift (PNG oder JPG).", "Elige una foto o un escaneo de tu firma (PNG o JPG).", "Choisissez une photo ou une numérisation de votre signature (PNG ou JPG)."],
["A white background is made transparent.", "الخلفية البيضاء تصبح شفافة.", "Beyaz arka plan şeffaf yapılır.", "Ein weißer Hintergrund wird transparent.", "El fondo blanco se vuelve transparente.", "Un fond blanc devient transparent."],
["Your signature", "توقيعك", "İmzanız", "Ihre Unterschrift", "Tu firma", "Votre signature"],
["That image couldn't be read.", "تعذّرت قراءة هذه الصورة.", "Bu resim okunamadı.", "Dieses Bild konnte nicht gelesen werden.", "No se pudo leer esa imagen.", "Impossible de lire cette image."],
["Draw your signature first.", "ارسم توقيعك أولًا.", "Önce imzanızı çizin.", "Zeichnen Sie zuerst Ihre Unterschrift.", "Dibuja primero tu firma.", "Dessinez d’abord votre signature."],
["Type your name first.", "اكتب اسمك أولًا.", "Önce adınızı yazın.", "Geben Sie zuerst Ihren Namen ein.", "Escribe primero tu nombre.", "Tapez d’abord votre nom."],
["Choose an image of your signature first.", "اختر صورة توقيعك أولًا.", "Önce imzanızın bir resmini seçin.", "Wählen Sie zuerst ein Bild Ihrer Unterschrift.", "Elige primero una imagen de tu firma.", "Choisissez d’abord une image de votre signature."],
["The signature looks empty. Try again.", "يبدو التوقيع فارغًا. حاول مرة أخرى.", "İmza boş görünüyor. Tekrar deneyin.", "Die Unterschrift scheint leer zu sein. Versuchen Sie es erneut.", "La firma parece vacía. Vuelve a intentarlo.", "La signature semble vide. Réessayez."],
["Saving your signature lets you reuse it on any PDF.", "حفظ توقيعك يتيح لك استخدامه مجددًا في أي ملف PDF.", "İmzanızı kaydetmek onu her PDF'de yeniden kullanmanızı sağlar.", "Wenn Sie Ihre Unterschrift speichern, können Sie sie in jedem PDF wiederverwenden.", "Guardar tu firma te permite reutilizarla en cualquier PDF.", "Enregistrer votre signature vous permet de la réutiliser sur n’importe quel PDF."],
["Signature saved to your account. Now drag a box where it goes.", "حُفظ التوقيع في حسابك. الآن اسحب مربعًا في مكانه.", "İmza hesabınıza kaydedildi. Şimdi yerine bir kutu sürükleyin.", "Unterschrift in Ihrem Konto gespeichert. Ziehen Sie jetzt ein Feld an die richtige Stelle.", "Firma guardada en tu cuenta. Ahora arrastra un cuadro donde va.", "Signature enregistrée dans votre compte. Tracez maintenant un cadre à l’endroit voulu."],
["Signature placed, but not saved: {err}", "وُضع التوقيع لكن لم يُحفظ: {err}", "İmza yerleştirildi ama kaydedilmedi: {err}", "Unterschrift platziert, aber nicht gespeichert: {err}", "Firma colocada, pero no guardada: {err}", "Signature placée, mais pas enregistrée : {err}"],
// ---- account page
["Your ExactPDFEdit account", "حسابك في ExactPDFEdit", "ExactPDFEdit hesabınız", "Ihr ExactPDFEdit-Konto", "Tu cuenta de ExactPDFEdit", "Votre compte ExactPDFEdit"],
["An account is free and optional. It lets you save your signature and keep PDFs to open again later.", "الحساب مجاني واختياري. يتيح لك حفظ توقيعك والاحتفاظ بملفات PDF لفتحها لاحقًا.", "Hesap ücretsiz ve isteğe bağlıdır. İmzanızı kaydetmenizi ve PDF'leri daha sonra açmak üzere saklamanızı sağlar.", "Ein Konto ist kostenlos und freiwillig. Damit speichern Sie Ihre Unterschrift und bewahren PDFs auf, um sie später wieder zu öffnen.", "La cuenta es gratuita y opcional. Te permite guardar tu firma y conservar PDF para abrirlos más tarde.", "Un compte est gratuit et facultatif. Il vous permet d’enregistrer votre signature et de garder des PDF pour les rouvrir plus tard."],
["Choose a new password", "اختر كلمة مرور جديدة", "Yeni bir şifre seçin", "Neues Passwort wählen", "Elige una contraseña nueva", "Choisissez un nouveau mot de passe"],
["New password", "كلمة المرور الجديدة", "Yeni şifre", "Neues Passwort", "Contraseña nueva", "Nouveau mot de passe"],
["Save new password", "احفظ كلمة المرور الجديدة", "Yeni şifreyi kaydet", "Neues Passwort speichern", "Guardar contraseña nueva", "Enregistrer le mot de passe"],
["Use at least 8 characters.", "استخدم 8 أحرف على الأقل.", "En az 8 karakter kullanın.", "Verwenden Sie mindestens 8 Zeichen.", "Usa al menos 8 caracteres.", "Utilisez au moins 8 caractères."],
["Password changed. You're signed in.", "تم تغيير كلمة المرور وأنت مسجّل الدخول.", "Şifre değiştirildi. Giriş yaptınız.", "Passwort geändert. Sie sind angemeldet.", "Contraseña cambiada. Has iniciado sesión.", "Mot de passe modifié. Vous êtes connecté."],
["Signed in as {email}.", "مسجّل الدخول باسم {email}.", "{email} olarak giriş yapıldı.", "Angemeldet als {email}.", "Sesión iniciada como {email}.", "Connecté en tant que {email}."],
["Open the editor", "افتح المحرّر", "Düzenleyiciyi aç", "Editor öffnen", "Abrir el editor", "Ouvrir l’éditeur"],
["Save name", "احفظ الاسم", "Adı kaydet", "Namen speichern", "Guardar nombre", "Enregistrer le nom"],
["Change password", "تغيير كلمة المرور", "Şifreyi değiştir", "Passwort ändern", "Cambiar contraseña", "Changer le mot de passe"],
["Delete account", "حذف الحساب", "Hesabı sil", "Konto löschen", "Eliminar cuenta", "Supprimer le compte"],
["This permanently deletes your account, your saved signatures and every PDF saved in it. It can't be undone.", "هذا يحذف حسابك وتواقيعك المحفوظة وكل ملفات PDF المحفوظة فيه نهائيًا. لا يمكن التراجع عن ذلك.", "Bu işlem hesabınızı, kayıtlı imzalarınızı ve içindeki tüm PDF'leri kalıcı olarak siler. Geri alınamaz.", "Damit werden Ihr Konto, Ihre gespeicherten Unterschriften und alle darin gespeicherten PDFs endgültig gelöscht. Das lässt sich nicht rückgängig machen.", "Esto elimina para siempre tu cuenta, tus firmas guardadas y todos los PDF guardados en ella. No se puede deshacer.", "Cela supprime définitivement votre compte, vos signatures enregistrées et tous les PDF qu’il contient. C’est irréversible."],
["Type DELETE to confirm", "اكتب DELETE للتأكيد", "Onaylamak için DELETE yazın", "Zur Bestätigung DELETE eingeben", "Escribe DELETE para confirmar", "Tapez DELETE pour confirmer"],
["Delete my account", "احذف حسابي", "Hesabımı sil", "Mein Konto löschen", "Eliminar mi cuenta", "Supprimer mon compte"],
["Saved.", "تم الحفظ.", "Kaydedildi.", "Gespeichert.", "Guardado.", "Enregistré."],
["Password changed.", "تم تغيير كلمة المرور.", "Şifre değiştirildi.", "Passwort geändert.", "Contraseña cambiada.", "Mot de passe modifié."],
["Type DELETE in capitals to confirm.", "اكتب DELETE بأحرف كبيرة للتأكيد.", "Onaylamak için büyük harflerle DELETE yazın.", "Geben Sie zur Bestätigung DELETE in Großbuchstaben ein.", "Escribe DELETE en mayúsculas para confirmar.", "Tapez DELETE en majuscules pour confirmer."],
["Your account is deleted", "تم حذف حسابك", "Hesabınız silindi", "Ihr Konto ist gelöscht", "Tu cuenta se ha eliminado", "Votre compte est supprimé"],
["Everything in it has been removed. Thank you for trying ExactPDFEdit.", "حُذف كل ما فيه. شكرًا لتجربتك ExactPDFEdit.", "İçindeki her şey kaldırıldı. ExactPDFEdit'i denediğiniz için teşekkürler.", "Alles darin wurde entfernt. Danke, dass Sie ExactPDFEdit ausprobiert haben.", "Se ha eliminado todo su contenido. Gracias por probar ExactPDFEdit.", "Tout son contenu a été supprimé. Merci d’avoir essayé ExactPDFEdit."],
["Back to the home page", "العودة إلى الصفحة الرئيسية", "Ana sayfaya dön", "Zurück zur Startseite", "Volver al inicio", "Retour à l’accueil"],
["Accounts are unavailable here", "الحسابات غير متاحة هنا", "Hesaplar burada kullanılamıyor", "Konten sind hier nicht verfügbar", "Las cuentas no están disponibles aquí", "Les comptes ne sont pas disponibles ici"],
["Please open exactpdfedit.com to sign in.", "افتح exactpdfedit.com لتسجيل الدخول.", "Giriş yapmak için exactpdfedit.com'u açın.", "Bitte öffnen Sie exactpdfedit.com, um sich anzumelden.", "Abre exactpdfedit.com para iniciar sesión.", "Ouvrez exactpdfedit.com pour vous connecter."],
// ---- My files page
["Accounts are only available on exactpdfedit.com.", "الحسابات متاحة فقط على exactpdfedit.com.", "Hesaplar yalnızca exactpdfedit.com'da kullanılabilir.", "Konten gibt es nur auf exactpdfedit.com.", "Las cuentas solo están disponibles en exactpdfedit.com.", "Les comptes ne sont disponibles que sur exactpdfedit.com."],
["Sign in to see the PDFs and signatures saved in your account.", "سجّل الدخول لترى ملفات PDF والتواقيع المحفوظة في حسابك.", "Hesabınızda kayıtlı PDF'leri ve imzaları görmek için giriş yapın.", "Melden Sie sich an, um die in Ihrem Konto gespeicherten PDFs und Unterschriften zu sehen.", "Inicia sesión para ver los PDF y las firmas guardados en tu cuenta.", "Connectez-vous pour voir les PDF et signatures enregistrés dans votre compte."],
["PDFs you saved from the editor. Open one to keep editing; saving again updates it.", "ملفات PDF التي حفظتها من المحرّر. افتح أحدها لمتابعة التعديل؛ الحفظ مرة أخرى يحدّثه.", "Düzenleyiciden kaydettiğiniz PDF'ler. Düzenlemeye devam etmek için birini açın; yeniden kaydetmek onu günceller.", "PDFs, die Sie im Editor gespeichert haben. Öffnen Sie eines, um weiterzuarbeiten; erneutes Speichern aktualisiert es.", "PDF que guardaste desde el editor. Abre uno para seguir editando; al guardar de nuevo se actualiza.", "Les PDF enregistrés depuis l’éditeur. Ouvrez-en un pour continuer à le modifier ; l’enregistrer à nouveau le met à jour."],
["Loading…", "جارٍ التحميل…", "Yükleniyor…", "Wird geladen…", "Cargando…", "Chargement…"],
["Signatures you saved with <b>Sign</b> in the editor.", "التواقيع التي حفظتها باستخدام <b>توقيع</b> في المحرّر.", "Düzenleyicide <b>İmzala</b> ile kaydettiğiniz imzalar.", "Unterschriften, die Sie im Editor mit <b>Unterschreiben</b> gespeichert haben.", "Firmas que guardaste con <b>Firmar</b> en el editor.", "Les signatures enregistrées avec <b>Signer</b> dans l’éditeur."],
["No saved PDFs yet. Open a PDF in the editor and press <b>Save</b>.", "لا توجد ملفات محفوظة بعد. افتح ملف PDF في المحرّر واضغط <b>حفظ</b>.", "Henüz kayıtlı PDF yok. Düzenleyicide bir PDF açın ve <b>Kaydet</b>'e basın.", "Noch keine gespeicherten PDFs. Öffnen Sie ein PDF im Editor und klicken Sie auf <b>Speichern</b>.", "Aún no hay PDF guardados. Abre un PDF en el editor y pulsa <b>Guardar</b>.", "Aucun PDF enregistré pour l’instant. Ouvrez un PDF dans l’éditeur et cliquez sur <b>Enregistrer</b>."],
["Pages", "الصفحات", "Sayfa", "Seiten", "Páginas", "Pages"],
["Last saved", "آخر حفظ", "Son kayıt", "Zuletzt gespeichert", "Último guardado", "Dernier enregistrement"],
["Actions", "إجراءات", "İşlemler", "Aktionen", "Acciones", "Actions"],
["Open", "فتح", "Aç", "Öffnen", "Abrir", "Ouvrir"],
["Delete for good?", "حذف نهائي؟", "Kalıcı olarak silinsin mi?", "Endgültig löschen?", "¿Eliminar para siempre?", "Supprimer définitivement ?"],
["No saved signatures yet.", "لا توجد تواقيع محفوظة بعد.", "Henüz kayıtlı imza yok.", "Noch keine gespeicherten Unterschriften.", "Aún no hay firmas guardadas.", "Aucune signature enregistrée pour l’instant."],
["Sure?", "متأكد؟", "Emin misiniz?", "Sicher?", "¿Seguro?", "Sûr ?"],
// ---- header and footer of the account and My files pages
["Main", "القائمة الرئيسية", "Ana menü", "Hauptmenü", "Menú principal", "Principal"],
["Features", "المزايا", "Özellikler", "Funktionen", "Funciones", "Fonctionnalités"],
["Languages", "اللغات", "Diller", "Sprachen", "Idiomas", "Langues"],
["FAQ", "الأسئلة الشائعة", "SSS", "FAQ", "Preguntas", "FAQ"],
["Edit the text already in your PDF, free, right in your browser.", "عدّل النص الموجود في ملف PDF مجانًا، داخل متصفحك مباشرة.", "PDF'nizdeki mevcut metni ücretsiz, doğrudan tarayıcınızda düzenleyin.", "Bearbeiten Sie den vorhandenen Text in Ihrem PDF, kostenlos und direkt im Browser.", "Edita el texto que ya está en tu PDF, gratis y directamente en tu navegador.", "Modifiez le texte déjà présent dans votre PDF, gratuitement et directement dans votre navigateur."],
["Product", "المنتج", "Ürün", "Produkt", "Producto", "Produit"],
["Editor", "المحرّر", "Düzenleyici", "Editor", "Editor", "Éditeur"],
["Legal", "قانوني", "Yasal", "Rechtliches", "Legal", "Mentions légales"],
["Open-source licenses", "تراخيص المصادر المفتوحة", "Açık kaynak lisansları", "Open-Source-Lizenzen", "Licencias de código abierto", "Licences open source"],
["Contact", "تواصل معنا", "İletişim", "Kontakt", "Contacto", "Contact"],
["All rights reserved.", "جميع الحقوق محفوظة.", "Tüm hakları saklıdır.", "Alle Rechte vorbehalten.", "Todos los derechos reservados.", "Tous droits réservés."],
["Developed by", "تطوير", "Geliştirici:", "Entwickelt von", "Desarrollado por", "Développé par"],
["Legal notice", "البيانات القانونية", "Künye", "Impressum", "Aviso legal", "Mentions légales"],
["Free PDF text editing in your browser.", "تعديل نصوص PDF مجانًا في متصفحك.", "Tarayıcınızda ücretsiz PDF metin düzenleme.", "Kostenlose PDF-Textbearbeitung im Browser.", "Edición de texto PDF gratis en tu navegador.", "Modification de texte PDF gratuite dans votre navigateur."],
];
/* ExactPDFEdit interface language for the editor, account and My files pages.
   Picks the language (?lang=, the language of the last site page visited, the saved choice, the browser),
   sets <html lang dir>, and translates text. English text is the key: EPE_T("Save") -> "حفظ".
   Marketing pages are generated per language by site-src/ and only use EPE_T for shared scripts. */
(function () {
  var LANGS = ["en", "ar", "tr", "de", "es", "fr"], d0 = document.documentElement;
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
  var NAMES = { en: "English", ar: "العربية", tr: "Türkçe", de: "Deutsch", es: "Español", fr: "Français" };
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
