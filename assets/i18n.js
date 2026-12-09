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
// ---- editor UX (help, tour, recent files, similar-font notice, right-click menu, file name)
["Add new text, images or your signature from here.", "من هنا تضيف نصًا جديدًا أو صورًا أو توقيعك.", "Yeni metin, resim veya imzanızı buradan ekleyin.", "Hier fügen Sie neuen Text, Bilder oder Ihre Unterschrift hinzu.", "Desde aquí añades texto nuevo, imágenes o tu firma.", "Ajoutez ici du texte, des images ou votre signature."],
["Add text here", "أضف نصًا هنا", "Buraya metin ekle", "Hier Text hinzufügen", "Añadir texto aquí", "Ajouter du texte ici"],
["Back to the original font. Retype the line without {chars} to keep it.", "رجعنا للخط الأصلي. أعد كتابة السطر بدون {chars} لتحافظ عليه.", "Orijinal yazı tipine dönüldü. Korumak için satırı {chars} olmadan yeniden yazın.", "Zurück zur Originalschrift. Schreiben Sie die Zeile ohne {chars}, um sie zu behalten.", "Volvimos a la fuente original. Reescribe la línea sin {chars} para conservarla.", "Retour à la police d’origine. Retapez la ligne sans {chars} pour la garder."],
["Back to the original font.", "رجعنا للخط الأصلي.", "Orijinal yazı tipine dönüldü.", "Zurück zur Originalschrift.", "Volvimos a la fuente original.", "Retour à la police d’origine."],
["Click any line to retype it. The font, size and colour stay the same.", "انقر على أي سطر لتعيد كتابته. الخط والحجم واللون يبقون كما هم.", "Yeniden yazmak için herhangi bir satıra tıklayın. Yazı tipi, boyut ve renk aynı kalır.", "Klicken Sie auf eine Zeile, um sie neu zu schreiben. Schrift, Größe und Farbe bleiben gleich.", "Haz clic en cualquier línea para reescribirla. La fuente, el tamaño y el color se mantienen.", "Cliquez sur une ligne pour la retaper. La police, la taille et la couleur restent les mêmes."],
["Continue where you left off", "أكمل من حيث توقفت", "Kaldığınız yerden devam edin", "Dort weitermachen, wo Sie aufgehört haben", "Continúa donde lo dejaste", "Reprenez là où vous vous étiez arrêté"],
["Continue", "متابعة", "Devam et", "Weiter", "Continuar", "Continuer"],
["Copy text", "نسخ النص", "Metni kopyala", "Text kopieren", "Copiar texto", "Copier le texte"],
["File name", "اسم الملف", "Dosya adı", "Dateiname", "Nombre del archivo", "Nom du fichier"],
["Got it", "فهمت", "Anladım", "Verstanden", "Entendido", "Compris"],
["Highlighted: every line you can click and edit.", "مظلّل الآن: كل سطر يمكنك النقر عليه وتعديله.", "Vurgulandı: tıklayıp düzenleyebileceğiniz her satır.", "Hervorgehoben: jede Zeile, die Sie anklicken und bearbeiten können.", "Resaltado: cada línea que puedes pulsar y editar.", "En surbrillance : chaque ligne que vous pouvez cliquer et modifier."],
["Kept only in this browser, never uploaded. The last {n} files are kept.", "محفوظة في هذا المتصفح فقط، ولا تُرفع أبدًا. نحتفظ بآخر {n} ملفات.", "Yalnızca bu tarayıcıda saklanır, asla yüklenmez. Son {n} dosya tutulur.", "Nur in diesem Browser gespeichert, nie hochgeladen. Die letzten {n} Dateien bleiben.", "Se guardan solo en este navegador, nunca se suben. Se conservan los últimos {n} archivos.", "Conservés uniquement dans ce navigateur, jamais envoyés. Les {n} derniers fichiers sont gardés."],
["Next", "التالي", "İleri", "Weiter", "Siguiente", "Suivant"],
["Not in the original font: {chars}", "غير موجود في الخط الأصلي: {chars}", "Orijinal yazı tipinde yok: {chars}", "Nicht in der Originalschrift: {chars}", "No está en la fuente original: {chars}", "Absent de la police d’origine : {chars}"],
["Recent files on this device", "الملفات الأخيرة على هذا الجهاز", "Bu cihazdaki son dosyalar", "Zuletzt geöffnet auf diesem Gerät", "Archivos recientes en este dispositivo", "Fichiers récents sur cet appareil"],
["Remove from this list", "إزالة من القائمة", "Listeden kaldır", "Aus der Liste entfernen", "Quitar de la lista", "Retirer de la liste"],
["Skip", "تخطٍّ", "Geç", "Überspringen", "Omitir", "Passer"],
["Text copied.", "تم نسخ النص.", "Metin kopyalandı.", "Text kopiert.", "Texto copiado.", "Texte copié."],
["That file is no longer stored in this browser.", "هذا الملف لم يعد محفوظًا في هذا المتصفح.", "Bu dosya artık bu tarayıcıda saklanmıyor.", "Diese Datei ist in diesem Browser nicht mehr gespeichert.", "Ese archivo ya no está guardado en este navegador.", "Ce fichier n’est plus conservé dans ce navigateur."],
["This file doesn't include every letter you typed, so this line uses a similar font: {fb}.", "الملف لا يحتوي على كل الحروف التي كتبتها، لذلك استخدمنا لهذا السطر خطًا مشابهًا: {fb}.", "Dosya yazdığınız her harfi içermiyor, bu yüzden bu satırda benzer bir yazı tipi kullanıldı: {fb}.", "Die Datei enthält nicht jeden getippten Buchstaben, daher nutzt diese Zeile eine ähnliche Schrift: {fb}.", "El archivo no incluye todas las letras que escribiste, así que esta línea usa una fuente parecida: {fb}.", "Le fichier ne contient pas toutes les lettres tapées, cette ligne utilise donc une police proche : {fb}."],
["Undo and keep the original font", "تراجع واحتفظ بالخط الأصلي", "Geri al ve orijinal yazı tipini koru", "Rückgängig und Originalschrift behalten", "Deshacer y mantener la fuente original", "Annuler et garder la police d’origine"],
["Uses a similar font: the original font doesn't have every letter of this line", "خط مشابه: الخط الأصلي لا يحتوي على كل حروف هذا السطر", "Benzer yazı tipi: orijinal yazı tipinde bu satırın her harfi yok", "Ähnliche Schrift: die Originalschrift hat nicht jeden Buchstaben dieser Zeile", "Fuente parecida: la fuente original no tiene todas las letras de esta línea", "Police proche : la police d’origine n’a pas toutes les lettres de cette ligne"],
["When you're done, download the edited PDF. Your file never leaves this browser.", "عندما تنتهي، نزّل ملف PDF المعدّل. ملفك لا يغادر هذا المتصفح أبدًا.", "Bitirdiğinizde düzenlenmiş PDF'yi indirin. Dosyanız bu tarayıcıdan hiç çıkmaz.", "Wenn Sie fertig sind, laden Sie das bearbeitete PDF herunter. Ihre Datei verlässt diesen Browser nie.", "Cuando termines, descarga el PDF editado. Tu archivo nunca sale de este navegador.", "Une fois terminé, téléchargez le PDF modifié. Votre fichier ne quitte jamais ce navigateur."],
["edited", "معدّل", "düzenlendi", "bearbeitet", "editado", "modifié"],
["just now", "الآن", "az önce", "gerade eben", "ahora mismo", "à l’instant"],
["{n} h ago", "قبل {n} ساعة", "{n} sa önce", "vor {n} Std.", "hace {n} h", "il y a {n} h"],
["{n} min ago", "قبل {n} دقيقة", "{n} dk önce", "vor {n} Min.", "hace {n} min", "il y a {n} min"],
["All tips and shortcuts", "كل النصائح والاختصارات", "Tüm ipuçları ve kısayollar", "Alle Tipps und Tastenkürzel", "Todos los consejos y atajos", "Toutes les astuces et raccourcis"],
["Help and shortcuts", "المساعدة والاختصارات", "Yardım ve kısayollar", "Hilfe und Tastenkürzel", "Ayuda y atajos", "Aide et raccourcis"],
["Quick start", "بداية سريعة", "Hızlı başlangıç", "Schnellstart", "Inicio rápido", "Démarrage rapide"],
["Show editable text", "أظهر النص القابل للتعديل", "Düzenlenebilir metni göster", "Bearbeitbaren Text zeigen", "Mostrar texto editable", "Afficher le texte modifiable"],
["Show the text you can edit", "أظهر النص الذي يمكنك تعديله", "Düzenleyebileceğiniz metni göster", "Text zeigen, den Sie bearbeiten können", "Mostrar el texto que puedes editar", "Afficher le texte que vous pouvez modifier"],
["Show me around (3 steps)", "جولة سريعة (3 خطوات)", "Bana göster (3 adım)", "Kurze Tour (3 Schritte)", "Hazme un recorrido (3 pasos)", "Visite guidée (3 étapes)"],
["Fit to width (Ctrl+0)", "ملاءمة العرض (Ctrl+0)", "Genişliğe sığdır (Ctrl+0)", "An Breite anpassen (Strg+0)", "Ajustar al ancho (Ctrl+0)", "Ajuster à la largeur (Ctrl+0)"],
["@quick",
 "<li><b>انقر</b> على أي سطر لتعيد كتابته.</li><li><b>اسحب</b> سطرًا أو صورة لنقلها.</li><li><b>Tab</b> ينقلك للسطر التالي.</li>",
 "<li>Yeniden yazmak için herhangi bir satıra <b>tıklayın</b>.</li><li>Taşımak için satırı veya resmi <b>sürükleyin</b>.</li><li><b>Tab</b> sonraki satıra geçer.</li>",
 "<li>Eine Zeile <b>anklicken</b>, um sie neu zu schreiben.</li><li>Zeile oder Bild <b>ziehen</b>, um es zu verschieben.</li><li><b>Tab</b> springt zur nächsten Zeile.</li>",
 "<li><b>Haz clic</b> en cualquier línea para reescribirla.</li><li><b>Arrastra</b> una línea o imagen para moverla.</li><li><b>Tab</b> salta a la siguiente línea.</li>",
 "<li><b>Cliquez</b> sur une ligne pour la retaper.</li><li><b>Faites glisser</b> une ligne ou une image pour la déplacer.</li><li><b>Tab</b> passe à la ligne suivante.</li>"],
["@howto2",
 "<li><b>Tab</b> / <b>Shift+Tab</b> أثناء الكتابة: يحفظ السطر وينتقل للسطر التالي / السابق.</li><li><b>النقر بالزر الأيمن</b> على نص أو صورة أو على الصفحة يعرض إجراءات سريعة.</li><li><kbd>Ctrl</kbd> + عجلة الماوس للتكبير؛ انقر على نسبة التكبير لملاءمة عرض الصفحة.</li><li><b>Shift+نقرة</b> على الأسطر، أو اسحب مربعًا على جزء فارغ من الصفحة، أو <kbd>Ctrl+A</kbd> لتغيير أو نقل عدة أسطر معًا. اضغط <b>Alt</b> أثناء السحب لإيقاف الخطوط الإرشادية.</li><li>الفقرة متعددة الأسطر تُعدَّل ككتلة واحدة: حدد سطرًا ثم <b>عدّل الفقرة كاملة</b>. الأسطر تتوزع من جديد.</li><li>قائمة <b>التعديلات</b> تعرض كل تعديل؛ انقر عليه لتراه أو تراجع إليه.</li><li>عملك يُحفظ في هذا المتصفح أولًا بأول. إذا أغلقت التبويب، افتح المحرّر من جديد واختر <b>متابعة</b>.</li>",
 "<li>Yazarken <b>Tab</b> / <b>Shift+Tab</b>: satırı kaydeder ve sonraki / önceki satıra geçer.</li><li>Hızlı işlemler için metne, resme veya sayfaya <b>sağ tıklayın</b>.</li><li><kbd>Ctrl</kbd> + fare tekerleği yakınlaştırır; sayfa genişliğine sığdırmak için yüzdeye tıklayın.</li><li>Birden çok satırı birlikte değiştirmek veya taşımak için satırlara <b>Shift+tıklayın</b>, sayfanın boş bir yerinde kutu çizin ya da <kbd>Ctrl+A</kbd>. Kılavuzları kapatmak için sürüklerken <b>Alt</b>.</li><li>Çok satırlı bir paragraf tek blok olarak düzenlenebilir: bir satır seçin, sonra <b>Paragrafın tamamını düzenle</b>.</li><li><b>Değişiklikler</b> listesi her düzenlemeyi gösterir; görmek veya oraya kadar geri almak için tıklayın.</li><li>Çalışmanız bu tarayıcıda sürekli saklanır. Sekmeyi kapatırsanız düzenleyiciyi yeniden açıp <b>Devam et</b>'i seçin.</li>",
 "<li><b>Tab</b> / <b>Umschalt+Tab</b> beim Tippen: Zeile speichern und zur nächsten / vorherigen springen.</li><li><b>Rechtsklick</b> auf Text, Bild oder Seite für schnelle Aktionen.</li><li><kbd>Strg</kbd> + Mausrad zoomt; Klick auf die Prozentzahl passt die Seitenbreite an.</li><li><b>Umschalt+Klick</b> auf Zeilen, ein Rahmen auf leerer Fläche oder <kbd>Strg+A</kbd>: mehrere Zeilen gemeinsam ändern oder verschieben. <b>Alt</b> beim Ziehen schaltet die Hilfslinien aus.</li><li>Ein mehrzeiliger Absatz lässt sich als Block bearbeiten: Zeile wählen, dann <b>Ganzen Absatz bearbeiten</b>.</li><li>Die Liste <b>Änderungen</b> zeigt jede Bearbeitung; anklicken zum Anzeigen oder bis dorthin rückgängig machen.</li><li>Ihre Arbeit wird laufend in diesem Browser gespeichert. Tab geschlossen? Editor neu öffnen und <b>Weiter</b> wählen.</li>",
 "<li><b>Tab</b> / <b>Mayús+Tab</b> al escribir: guarda la línea y salta a la siguiente / anterior.</li><li><b>Clic derecho</b> en un texto, una imagen o la página para acciones rápidas.</li><li><kbd>Ctrl</kbd> + rueda del ratón hace zoom; pulsa el porcentaje para ajustar al ancho.</li><li><b>Mayús+clic</b> en líneas, arrastra un recuadro en una zona vacía o pulsa <kbd>Ctrl+A</kbd> para cambiar o mover varias líneas a la vez. Mantén <b>Alt</b> al arrastrar para quitar las guías.</li><li>Un párrafo de varias líneas se edita como un bloque: selecciona una línea y luego <b>Editar el párrafo completo</b>.</li><li>La lista de <b>Cambios</b> muestra cada edición; púlsala para verla o deshacer hasta ahí.</li><li>Tu trabajo se guarda en este navegador sobre la marcha. Si cierras la pestaña, vuelve a abrir el editor y elige <b>Continuar</b>.</li>",
 "<li><b>Tab</b> / <b>Maj+Tab</b> pendant la saisie : enregistre la ligne et passe à la suivante / précédente.</li><li><b>Clic droit</b> sur un texte, une image ou la page pour des actions rapides.</li><li><kbd>Ctrl</kbd> + molette pour zoomer ; cliquez sur le pourcentage pour ajuster à la largeur.</li><li><b>Maj+clic</b> sur des lignes, un cadre tracé sur une zone vide ou <kbd>Ctrl+A</kbd> pour modifier ou déplacer plusieurs lignes à la fois. <b>Alt</b> pendant le glissement désactive les repères.</li><li>Un paragraphe de plusieurs lignes se modifie d’un bloc : sélectionnez une ligne, puis <b>Modifier tout le paragraphe</b>.</li><li>La liste <b>Modifications</b> montre chaque changement ; cliquez pour le voir ou annuler jusque-là.</li><li>Votre travail est gardé dans ce navigateur au fur et à mesure. Onglet fermé ? Rouvrez l’éditeur et choisissez <b>Continuer</b>.</li>"],
// ---- editor: format bar, several lines, paragraph, changes list
["Added image", "إضافة صورة", "Resim eklendi", "Bild hinzugefügt", "Imagen añadida", "Image ajoutée"],
["Added page", "إضافة صفحة", "Sayfa eklendi", "Seite hinzugefügt", "Página añadida", "Page ajoutée"],
["Added text", "إضافة نص", "Metin eklendi", "Text hinzugefügt", "Texto añadido", "Texte ajouté"],
["Alignment", "المحاذاة", "Hizalama", "Ausrichtung", "Alineación", "Alignement"],
["Back to before that change. Redo brings it back.", "رجعنا لما قبل هذا التعديل. زر الإعادة يرجعه.", "O değişiklikten önceki hâline dönüldü. Yinele geri getirir.", "Zurück vor diese Änderung. Wiederholen stellt sie wieder her.", "Volvimos a antes de ese cambio. Rehacer lo recupera.", "Retour avant cette modification. Rétablir la remet."],
["Bigger", "أكبر", "Büyüt", "Größer", "Más grande", "Plus grand"],
["Smaller", "أصغر", "Küçült", "Kleiner", "Más pequeño", "Plus petit"],
["Changed colour", "تغيير اللون", "Renk değişti", "Farbe geändert", "Color cambiado", "Couleur modifiée"],
["Changed font", "تغيير الخط", "Yazı tipi değişti", "Schrift geändert", "Fuente cambiada", "Police modifiée"],
["Changed opacity", "تغيير الشفافية", "Opaklık değişti", "Deckkraft geändert", "Opacidad cambiada", "Opacité modifiée"],
["Changed size", "تغيير الحجم", "Boyut değişti", "Größe geändert", "Tamaño cambiado", "Taille modifiée"],
["Changes", "التعديلات", "Değişiklikler", "Änderungen", "Cambios", "Modifications"],
["Clear selection", "إلغاء التحديد", "Seçimi kaldır", "Auswahl aufheben", "Quitar selección", "Désélectionner"],
["Deleted image", "حذف صورة", "Resim silindi", "Bild gelöscht", "Imagen eliminada", "Image supprimée"],
["Deleted page", "حذف صفحة", "Sayfa silindi", "Seite gelöscht", "Página eliminada", "Page supprimée"],
["Deleted text", "حذف نص", "Metin silindi", "Text gelöscht", "Texto eliminado", "Texte supprimé"],
["Deleted text box", "حذف مربع نص", "Metin kutusu silindi", "Textfeld gelöscht", "Cuadro de texto eliminado", "Zone de texte supprimée"],
["Edit the whole paragraph", "عدّل الفقرة كاملة", "Paragrafın tamamını düzenle", "Ganzen Absatz bearbeiten", "Editar el párrafo completo", "Modifier tout le paragraphe"],
["Edit the whole paragraph ({n} lines)", "عدّل الفقرة كاملة ({n} أسطر)", "Paragrafın tamamını düzenle ({n} satır)", "Ganzen Absatz bearbeiten ({n} Zeilen)", "Editar el párrafo completo ({n} líneas)", "Modifier tout le paragraphe ({n} lignes)"],
["Edited paragraph", "تعديل فقرة", "Paragraf düzenlendi", "Absatz bearbeitet", "Párrafo editado", "Paragraphe modifié"],
["Edited text", "تعديل نص", "Metin düzenlendi", "Text bearbeitet", "Texto editado", "Texte modifié"],
["Edited text box", "تعديل مربع نص", "Metin kutusu düzenlendi", "Textfeld bearbeitet", "Cuadro de texto editado", "Zone de texte modifiée"],
["Editing the whole paragraph: the lines re-wrap to fit. Ctrl+Enter or click outside to finish, Esc cancels.", "تعديل الفقرة كاملة: الأسطر تتوزع من جديد لتناسب العرض. Ctrl+Enter أو النقر خارجها للإنهاء، وEsc للإلغاء.", "Paragrafın tamamı düzenleniyor: satırlar sığacak şekilde yeniden kırılır. Bitirmek için Ctrl+Enter veya dışarı tıklayın, Esc iptal eder.", "Ganzer Absatz: Die Zeilen werden neu umbrochen. Strg+Enter oder Klick daneben beendet, Esc bricht ab.", "Editando el párrafo completo: las líneas se reajustan. Ctrl+Intro o clic fuera para terminar, Esc cancela.", "Modification du paragraphe entier : les lignes se réorganisent. Ctrl+Entrée ou clic à l’extérieur pour terminer, Échap annule."],
["Flipped image", "قلب صورة", "Resim çevrildi", "Bild gespiegelt", "Imagen volteada", "Image retournée"],
["Format", "التنسيق", "Biçim", "Format", "Formato", "Format"],
["Image to back", "صورة للخلف", "Resim arkaya", "Bild nach hinten", "Imagen al fondo", "Image à l’arrière"],
["Image to front", "صورة للأمام", "Resim öne", "Bild nach vorne", "Imagen al frente", "Image au premier plan"],
["Keep each line's font", "احتفظ بخط كل سطر", "Her satırın yazı tipini koru", "Schrift jeder Zeile behalten", "Mantener la fuente de cada línea", "Garder la police de chaque ligne"],
["Moved image", "نقل صورة", "Resim taşındı", "Bild verschoben", "Imagen movida", "Image déplacée"],
["Moved text", "نقل نص", "Metin taşındı", "Text verschoben", "Texto movido", "Texte déplacé"],
["Moved text box", "نقل مربع نص", "Metin kutusu taşındı", "Textfeld verschoben", "Cuadro de texto movido", "Zone de texte déplacée"],
["Page {n}", "صفحة {n}", "Sayfa {n}", "Seite {n}", "Página {n}", "Page {n}"],
["Paragraph updated in the original font.", "تم تحديث الفقرة بالخط الأصلي.", "Paragraf orijinal yazı tipiyle güncellendi.", "Absatz in der Originalschrift aktualisiert.", "Párrafo actualizado con la fuente original.", "Paragraphe mis à jour dans la police d’origine."],
["Paragraph updated. It is {n} line(s) longer now; check it doesn't run into what follows.", "تم تحديث الفقرة. صارت أطول بـ {n} سطر؛ تأكد أنها لا تتداخل مع ما بعدها.", "Paragraf güncellendi. Artık {n} satır daha uzun; sonrakiyle çakışmadığını kontrol edin.", "Absatz aktualisiert. Er ist jetzt {n} Zeile(n) länger; prüfen Sie, dass er nichts überdeckt.", "Párrafo actualizado. Ahora tiene {n} línea(s) más; comprueba que no se monte sobre lo siguiente.", "Paragraphe mis à jour. Il fait {n} ligne(s) de plus ; vérifiez qu’il ne chevauche pas la suite."],
["Paragraph updated. Some letters aren't in the file's font, so it uses a similar font.", "تم تحديث الفقرة. بعض الحروف غير موجودة في خط الملف، لذلك استخدمنا خطًا مشابهًا.", "Paragraf güncellendi. Bazı harfler dosyanın yazı tipinde yok, bu yüzden benzer bir yazı tipi kullanıldı.", "Absatz aktualisiert. Einige Buchstaben fehlen in der Schrift der Datei, daher eine ähnliche Schrift.", "Párrafo actualizado. Algunas letras no están en la fuente del archivo, así que usa una parecida.", "Paragraphe mis à jour. Certaines lettres manquent dans la police du fichier, une police proche est utilisée."],
["Pasted image", "لصق صورة", "Resim yapıştırıldı", "Bild eingefügt", "Imagen pegada", "Image collée"],
["Replaced image", "استبدال صورة", "Resim değiştirildi", "Bild ersetzt", "Imagen reemplazada", "Image remplacée"],
["Resized image", "تغيير حجم صورة", "Resim boyutlandı", "Bildgröße geändert", "Imagen redimensionada", "Image redimensionnée"],
["Resized text box", "تغيير حجم مربع نص", "Metin kutusu boyutlandı", "Textfeldgröße geändert", "Cuadro de texto redimensionado", "Zone de texte redimensionnée"],
["Rotated image", "تدوير صورة", "Resim döndürüldü", "Bild gedreht", "Imagen girada", "Image pivotée"],
["Shift+click adds or removes a line. Drag on an empty part of the page to select the lines inside. Arrow keys move them all.", "Shift+نقرة تضيف سطرًا أو تزيله. اسحب على جزء فارغ من الصفحة لتحديد الأسطر داخله. الأسهم تحرّكها كلها.", "Shift+tıklama satır ekler veya çıkarır. İçindeki satırları seçmek için sayfanın boş bir yerinde sürükleyin. Ok tuşları hepsini taşır.", "Umschalt+Klick fügt eine Zeile hinzu oder entfernt sie. Auf einer leeren Stelle ziehen wählt die Zeilen darin. Pfeiltasten verschieben alle.", "Mayús+clic añade o quita una línea. Arrastra en una zona vacía para seleccionar las líneas de dentro. Las flechas las mueven todas.", "Maj+clic ajoute ou retire une ligne. Glissez sur une zone vide pour sélectionner les lignes à l’intérieur. Les flèches les déplacent toutes."],
["Show on the page", "أظهر على الصفحة", "Sayfada göster", "Auf der Seite zeigen", "Mostrar en la página", "Afficher sur la page"],
["Undo this and everything after it", "تراجع عن هذا وكل ما بعده", "Bunu ve sonrasındakileri geri al", "Dies und alles danach rückgängig machen", "Deshacer esto y todo lo posterior", "Annuler ceci et tout ce qui suit"],
["undone", "متراجَع عنه", "geri alındı", "rückgängig", "deshecho", "annulé"],
["{n} lines", "{n} أسطر", "{n} satır", "{n} Zeilen", "{n} líneas", "{n} lignes"],
["{n} lines removed.", "تم حذف {n} أسطر.", "{n} satır silindi.", "{n} Zeilen entfernt.", "{n} líneas eliminadas.", "{n} lignes supprimées."],
["{n} lines selected", "{n} أسطر محددة", "{n} satır seçildi", "{n} Zeilen ausgewählt", "{n} líneas seleccionadas", "{n} lignes sélectionnées"],
["{n} lines selected. Change them together, drag to move, or press Delete.", "تم تحديد {n} أسطر. غيّرها معًا، أو اسحبها لنقلها، أو اضغط Delete.", "{n} satır seçildi. Birlikte değiştirin, taşımak için sürükleyin veya Delete'e basın.", "{n} Zeilen ausgewählt. Gemeinsam ändern, zum Verschieben ziehen oder Entf drücken.", "{n} líneas seleccionadas. Cámbialas juntas, arrástralas o pulsa Supr.", "{n} lignes sélectionnées. Modifiez-les ensemble, faites-les glisser ou appuyez sur Suppr."],
// ---- editor: Tools panel
["Tools", "الأدوات", "Araçlar", "Werkzeuge", "Herramientas", "Outils"],
["All tools: pages, merge, split, find and replace, page numbers, watermark, stamps…", "كل الأدوات: الصفحات، الدمج، التقسيم، البحث والاستبدال، أرقام الصفحات، العلامة المائية، الأختام…", "Tüm araçlar: sayfalar, birleştirme, bölme, bul ve değiştir, sayfa numaraları, filigran, damgalar…", "Alle Werkzeuge: Seiten, Zusammenfügen, Teilen, Suchen und Ersetzen, Seitenzahlen, Wasserzeichen, Stempel…", "Todas las herramientas: páginas, unir, dividir, buscar y reemplazar, números, marca de agua, sellos…", "Tous les outils : pages, fusion, division, rechercher et remplacer, numéros, filigrane, tampons…"],
["Open a PDF to use the page and editing tools.", "افتح ملف PDF لاستخدام أدوات الصفحات والتعديل.", "Sayfa ve düzenleme araçları için bir PDF açın.", "Öffnen Sie ein PDF, um die Seiten- und Bearbeitungswerkzeuge zu nutzen.", "Abre un PDF para usar las herramientas de páginas y edición.", "Ouvrez un PDF pour utiliser les outils de pages et d’édition."],
["All tools", "كل الأدوات", "Tüm araçlar", "Alle Werkzeuge", "Todas las herramientas", "Tous les outils"],
["Can't read the page list “{s}”.", "لا يمكن قراءة قائمة الصفحات “{s}”.", "“{s}” sayfa listesi okunamadı.", "Die Seitenliste „{s}“ ist unlesbar.", "No se puede leer la lista de páginas “{s}”.", "Liste de pages illisible : « {s} »."],
["Pages must be between 1 and {n}.", "يجب أن تكون الصفحات بين 1 و{n}.", "Sayfalar 1 ile {n} arasında olmalı.", "Seiten müssen zwischen 1 und {n} liegen.", "Las páginas deben estar entre 1 y {n}.", "Les pages doivent être entre 1 et {n}."],
["Drag to reorder", "اسحب لإعادة الترتيب", "Sıralamak için sürükleyin", "Zum Umordnen ziehen", "Arrastra para reordenar", "Glissez pour réordonner"],
["Rotate left", "تدوير لليسار", "Sola döndür", "Nach links drehen", "Girar a la izquierda", "Pivoter à gauche"],
["Rotate right", "تدوير لليمين", "Sağa döndür", "Nach rechts drehen", "Girar a la derecha", "Pivoter à droite"],
["Move earlier", "تقديم", "Öne al", "Nach vorne", "Mover antes", "Avancer"],
["Move later", "تأخير", "Geri al", "Nach hinten", "Mover después", "Reculer"],
["Remove page", "إزالة الصفحة", "Sayfayı kaldır", "Seite entfernen", "Quitar página", "Retirer la page"],
["A PDF needs at least one page.", "ملف PDF يحتاج صفحة واحدة على الأقل.", "Bir PDF en az bir sayfa içermeli.", "Ein PDF braucht mindestens eine Seite.", "Un PDF necesita al menos una página.", "Un PDF doit avoir au moins une page."],
["{n} selected", "{n} محددة", "{n} seçili", "{n} ausgewählt", "{n} seleccionadas", "{n} sélectionnée(s)"],
["Click pages to select them.", "انقر على الصفحات لتحديدها.", "Seçmek için sayfalara tıklayın.", "Seiten zum Auswählen anklicken.", "Pulsa las páginas para seleccionarlas.", "Cliquez sur les pages pour les sélectionner."],
["Drag pages to reorder them (or use the arrows). Changes apply when you press Apply, and Undo brings everything back.", "اسحب الصفحات لإعادة ترتيبها (أو استخدم الأسهم). التغييرات تُطبَّق عند الضغط على تطبيق، والتراجع يعيد كل شيء.", "Sıralamak için sayfaları sürükleyin (veya okları kullanın). Değişiklikler Uygula'ya basınca uygulanır, Geri al her şeyi geri getirir.", "Seiten zum Umordnen ziehen (oder Pfeile nutzen). Änderungen gelten mit „Anwenden“, Rückgängig stellt alles wieder her.", "Arrastra las páginas para reordenarlas (o usa las flechas). Los cambios se aplican al pulsar Aplicar y Deshacer lo revierte todo.", "Glissez les pages pour les réordonner (ou utilisez les flèches). Les changements s’appliquent avec Appliquer ; Annuler rétablit tout."],
["Select all", "تحديد الكل", "Tümünü seç", "Alle auswählen", "Seleccionar todo", "Tout sélectionner"],
["Rotate selected", "تدوير المحدد", "Seçilenleri döndür", "Auswahl drehen", "Girar seleccionadas", "Pivoter la sélection"],
["Remove selected", "إزالة المحدد", "Seçilenleri kaldır", "Auswahl entfernen", "Quitar seleccionadas", "Retirer la sélection"],
["Extract selected as new PDF", "استخراج المحدد كملف PDF جديد", "Seçilenleri yeni PDF olarak çıkar", "Auswahl als neues PDF speichern", "Extraer seleccionadas como PDF nuevo", "Extraire la sélection en nouveau PDF"],
["Select the pages to extract first.", "حدد الصفحات المراد استخراجها أولًا.", "Önce çıkarılacak sayfaları seçin.", "Wählen Sie zuerst die Seiten aus.", "Primero selecciona las páginas a extraer.", "Sélectionnez d’abord les pages à extraire."],
["Downloaded {n} pages as a new PDF.", "تم تنزيل {n} صفحات كملف PDF جديد.", "{n} sayfa yeni PDF olarak indirildi.", "{n} Seiten als neues PDF heruntergeladen.", "Se descargaron {n} páginas como PDF nuevo.", "{n} pages téléchargées en nouveau PDF."],
["Apply", "تطبيق", "Uygula", "Anwenden", "Aplicar", "Appliquer"],
["Pages updated. Undo brings back the old order.", "تم تحديث الصفحات. التراجع يعيد الترتيب القديم.", "Sayfalar güncellendi. Geri al eski sırayı getirir.", "Seiten aktualisiert. Rückgängig stellt die alte Reihenfolge her.", "Páginas actualizadas. Deshacer recupera el orden anterior.", "Pages mises à jour. Annuler rétablit l’ordre précédent."],
["At the end", "في النهاية", "Sona", "Am Ende", "Al final", "À la fin"],
["At the start", "في البداية", "Başa", "Am Anfang", "Al principio", "Au début"],
["After the page I'm viewing", "بعد الصفحة التي أعرضها", "Görüntülediğim sayfadan sonra", "Nach der angezeigten Seite", "Después de la página que estoy viendo", "Après la page affichée"],
["Remove", "إزالة", "Kaldır", "Entfernen", "Quitar", "Retirer"],
["Merge", "دمج", "Birleştir", "Zusammenfügen", "Unir", "Fusionner"],
["Added {n} file(s). Undo removes them again.", "تمت إضافة {n} ملف. التراجع يزيلها.", "{n} dosya eklendi. Geri al bunları kaldırır.", "{n} Datei(en) hinzugefügt. Rückgängig entfernt sie wieder.", "Se añadieron {n} archivo(s). Deshacer los quita.", "{n} fichier(s) ajouté(s). Annuler les retire."],
["Pick one or more PDFs. Their pages are added to the file you're editing, in this order.", "اختر ملف PDF أو أكثر. تُضاف صفحاتها إلى الملف الذي تعدّله بهذا الترتيب.", "Bir veya daha fazla PDF seçin. Sayfaları bu sırayla düzenlediğiniz dosyaya eklenir.", "Wählen Sie ein oder mehrere PDFs. Ihre Seiten werden in dieser Reihenfolge angefügt.", "Elige uno o más PDF. Sus páginas se añaden al archivo que editas, en este orden.", "Choisissez un ou plusieurs PDF. Leurs pages sont ajoutées dans cet ordre."],
["Choose PDFs…", "اختر ملفات PDF…", "PDF seç…", "PDFs wählen…", "Elegir PDF…", "Choisir des PDF…"],
["Where", "المكان", "Nereye", "Wo", "Dónde", "Où"],
["Every page as its own PDF", "كل صفحة كملف PDF مستقل", "Her sayfa ayrı bir PDF", "Jede Seite als eigenes PDF", "Cada página como PDF propio", "Chaque page en PDF séparé"],
["Every N pages", "كل N صفحات", "Her N sayfada", "Alle N Seiten", "Cada N páginas", "Toutes les N pages"],
["Custom ranges", "نطاقات مخصصة", "Özel aralıklar", "Eigene Bereiche", "Rangos personalizados", "Plages personnalisées"],
["Pages per file", "صفحات لكل ملف", "Dosya başına sayfa", "Seiten pro Datei", "Páginas por archivo", "Pages par fichier"],
["Ranges", "النطاقات", "Aralıklar", "Bereiche", "Rangos", "Plages"],
["One file per range, separated by commas. Example: 1-3, 4-6, 7", "ملف لكل نطاق، مفصولة بفواصل. مثال: 1-3, 4-6, 7", "Her aralık için bir dosya, virgülle ayrılmış. Örnek: 1-3, 4-6, 7", "Eine Datei pro Bereich, durch Kommas getrennt. Beispiel: 1-3, 4-6, 7", "Un archivo por rango, separados por comas. Ejemplo: 1-3, 4-6, 7", "Un fichier par plage, séparées par des virgules. Exemple : 1-3, 4-6, 7"],
["This PDF has {n} pages. The parts are downloaded together in a ZIP file.", "هذا الملف فيه {n} صفحات. الأجزاء تُنزَّل معًا في ملف ZIP.", "Bu PDF {n} sayfa. Parçalar tek bir ZIP dosyasında indirilir.", "Dieses PDF hat {n} Seiten. Die Teile kommen zusammen als ZIP-Datei.", "Este PDF tiene {n} páginas. Las partes se descargan juntas en un ZIP.", "Ce PDF a {n} pages. Les parties sont téléchargées ensemble dans un ZIP."],
["Split into", "التقسيم إلى", "Böl", "Teilen in", "Dividir en", "Diviser en"],
["Split and download", "قسّم ونزّل", "Böl ve indir", "Teilen und herunterladen", "Dividir y descargar", "Diviser et télécharger"],
["Enter at least one range.", "أدخل نطاقًا واحدًا على الأقل.", "En az bir aralık girin.", "Mindestens einen Bereich eingeben.", "Escribe al menos un rango.", "Saisissez au moins une plage."],
["Downloaded {n} PDF(s).", "تم تنزيل {n} ملف PDF.", "{n} PDF indirildi.", "{n} PDF(s) heruntergeladen.", "Se descargaron {n} PDF.", "{n} PDF téléchargé(s)."],
["Find", "بحث", "Bul", "Suchen", "Buscar", "Rechercher"],
["Replace with", "استبدل بـ", "Şununla değiştir", "Ersetzen durch", "Reemplazar por", "Remplacer par"],
["{n} found on {p} page(s).", "تم العثور على {n} في {p} صفحة.", "{p} sayfada {n} sonuç.", "{n} Treffer auf {p} Seite(n).", "{n} encontrados en {p} página(s).", "{n} trouvé(s) sur {p} page(s)."],
["Not found.", "لم يُعثر عليه.", "Bulunamadı.", "Nicht gefunden.", "No encontrado.", "Introuvable."],
["{a} of {b} lines", "{a} من {b} أسطر", "{a} / {b} satır", "{a} von {b} Zeilen", "{a} de {b} líneas", "{a} sur {b} lignes"],
["Match case", "مطابقة حالة الأحرف", "Büyük/küçük harf duyarlı", "Groß/Klein beachten", "Coincidir mayúsculas", "Respecter la casse"],
["Whole words", "كلمات كاملة", "Tam kelime", "Ganze Wörter", "Palabras completas", "Mots entiers"],
["Replacing keeps each line's font, size and colour. If the file's font doesn't have a letter you type, that line uses a similar font.", "الاستبدال يحافظ على خط كل سطر وحجمه ولونه. إذا لم يحتوِ خط الملف على حرف كتبته، يستخدم ذلك السطر خطًا مشابهًا.", "Değiştirme her satırın yazı tipini, boyutunu ve rengini korur. Dosyanın yazı tipinde yazdığınız bir harf yoksa o satır benzer bir yazı tipi kullanır.", "Ersetzen behält Schrift, Größe und Farbe jeder Zeile. Fehlt ein Buchstabe in der Schrift, nutzt die Zeile eine ähnliche Schrift.", "Reemplazar mantiene la fuente, el tamaño y el color de cada línea. Si a la fuente le falta una letra, esa línea usa una parecida.", "Le remplacement garde la police, la taille et la couleur. S’il manque une lettre dans la police, la ligne utilise une police proche."],
["Replace in this line", "استبدل في هذا السطر", "Bu satırda değiştir", "In dieser Zeile ersetzen", "Reemplazar en esta línea", "Remplacer dans cette ligne"],
["Replace all", "استبدل الكل", "Tümünü değiştir", "Alle ersetzen", "Reemplazar todo", "Tout remplacer"],
["Page", "صفحة", "Sayfa", "Seite", "Página", "Page"],
["All pages", "كل الصفحات", "Tüm sayfalar", "Alle Seiten", "Todas las páginas", "Toutes les pages"],
["Position", "الموضع", "Konum", "Position", "Posición", "Position"],
["Start at", "البدء من", "Başlangıç", "Beginnen bei", "Empezar en", "Commencer à"],
["Distance from edge (pt)", "المسافة من الحافة (pt)", "Kenardan uzaklık (pt)", "Abstand vom Rand (pt)", "Distancia al borde (pt)", "Distance du bord (pt)"],
["Leave empty for all pages, or e.g. 2-{n}", "اتركه فارغًا لكل الصفحات، أو مثلًا 2-{n}", "Tüm sayfalar için boş bırakın veya ör. 2-{n}", "Leer lassen für alle Seiten, oder z. B. 2-{n}", "Déjalo vacío para todas, o p. ej. 2-{n}", "Laissez vide pour toutes, ou p. ex. 2-{n}"],
["Skip the first page (cover)", "تخطَّ الصفحة الأولى (الغلاف)", "İlk sayfayı atla (kapak)", "Erste Seite auslassen (Deckblatt)", "Omitir la primera página (portada)", "Ignorer la première page (couverture)"],
["Numbers are added as text boxes, so you can still click one to change or delete it.", "تُضاف الأرقام كمربعات نص، فيمكنك النقر على أي منها لتغييره أو حذفه.", "Numaralar metin kutusu olarak eklenir; değiştirmek veya silmek için tıklayabilirsiniz.", "Zahlen werden als Textfelder eingefügt; anklicken zum Ändern oder Löschen.", "Los números se añaden como cuadros de texto; puedes pulsarlos para cambiarlos o borrarlos.", "Les numéros sont des zones de texte : cliquez dessus pour les modifier ou les supprimer."],
["Add page numbers", "أضف أرقام الصفحات", "Sayfa numarası ekle", "Seitenzahlen hinzufügen", "Añadir números de página", "Ajouter les numéros"],
["Page numbers added to {n} page(s).", "تمت إضافة أرقام الصفحات إلى {n} صفحة.", "{n} sayfaya numara eklendi.", "Seitenzahlen auf {n} Seite(n) hinzugefügt.", "Números añadidos a {n} página(s).", "Numéros ajoutés sur {n} page(s)."],
["CONFIDENTIAL", "سري", "GİZLİ", "VERTRAULICH", "CONFIDENCIAL", "CONFIDENTIEL"],
["Diagonal", "قُطري", "Çapraz", "Diagonal", "Diagonal", "Diagonale"],
["Horizontal", "أفقي", "Yatay", "Waagerecht", "Horizontal", "Horizontale"],
["Diagonal (other way)", "قُطري (الاتجاه الآخر)", "Çapraz (diğer yön)", "Diagonal (andere Richtung)", "Diagonal (al revés)", "Diagonale (autre sens)"],
["Large", "كبير", "Büyük", "Groß", "Grande", "Grand"],
["Medium", "متوسط", "Orta", "Mittel", "Mediano", "Moyen"],
["Small", "صغير", "Küçük", "Klein", "Pequeño", "Petit"],
["Over the content", "فوق المحتوى", "İçeriğin üstünde", "Über dem Inhalt", "Sobre el contenido", "Au-dessus du contenu"],
["Behind the content", "خلف المحتوى", "İçeriğin arkasında", "Hinter dem Inhalt", "Detrás del contenido", "Derrière le contenu"],
["Angle", "الزاوية", "Açı", "Winkel", "Ángulo", "Angle"],
["Layer", "الطبقة", "Katman", "Ebene", "Capa", "Calque"],
["Any language works. The watermark is added as a see-through picture; click it on a page to move, resize or delete it.", "تعمل أي لغة. تُضاف العلامة المائية كصورة شفافة؛ انقر عليها في الصفحة لنقلها أو تغيير حجمها أو حذفها.", "Her dil çalışır. Filigran yarı saydam bir resim olarak eklenir; taşımak, boyutlandırmak veya silmek için sayfada tıklayın.", "Jede Sprache geht. Das Wasserzeichen ist ein durchscheinendes Bild; auf der Seite anklicken zum Verschieben, Skalieren oder Löschen.", "Funciona en cualquier idioma. La marca de agua es una imagen translúcida; púlsala en la página para moverla, cambiar su tamaño o borrarla.", "Toutes les langues fonctionnent. Le filigrane est une image transparente ; cliquez dessus pour la déplacer, la redimensionner ou la supprimer."],
["Add watermark", "أضف علامة مائية", "Filigran ekle", "Wasserzeichen hinzufügen", "Añadir marca de agua", "Ajouter le filigrane"],
["Type the watermark text first.", "اكتب نص العلامة المائية أولًا.", "Önce filigran metnini yazın.", "Zuerst den Text eingeben.", "Escribe primero el texto.", "Saisissez d’abord le texte."],
["Watermark added to {n} page(s).", "تمت إضافة العلامة المائية إلى {n} صفحة.", "{n} sayfaya filigran eklendi.", "Wasserzeichen auf {n} Seite(n).", "Marca de agua añadida a {n} página(s).", "Filigrane ajouté sur {n} page(s)."],
["Your own stamp text", "نص ختمك الخاص", "Kendi damga metniniz", "Eigener Stempeltext", "Tu propio texto de sello", "Votre propre texte"],
["Pick a stamp, then click or drag on the page where it goes.", "اختر ختمًا، ثم انقر أو اسحب على الصفحة حيث تريده.", "Bir damga seçin, sonra sayfada yerini tıklayın veya sürükleyin.", "Stempel wählen, dann auf die Seite klicken oder ziehen.", "Elige un sello y luego pulsa o arrastra en la página donde va.", "Choisissez un tampon, puis cliquez ou glissez à l’endroit voulu."],
["Use", "استخدام", "Kullan", "Verwenden", "Usar", "Utiliser"],
["Add today's date", "أضف تاريخ اليوم", "Bugünün tarihini ekle", "Heutiges Datum hinzufügen", "Añadir la fecha de hoy", "Ajouter la date du jour"],
["Organize pages", "ترتيب الصفحات", "Sayfaları düzenle", "Seiten organisieren", "Organizar páginas", "Organiser les pages"],
["Merge PDFs", "دمج ملفات PDF", "PDF birleştir", "PDFs zusammenfügen", "Unir PDF", "Fusionner des PDF"],
["Split PDF", "تقسيم PDF", "PDF böl", "PDF teilen", "Dividir PDF", "Diviser un PDF"],
["Find and replace", "بحث واستبدال", "Bul ve değiştir", "Suchen und ersetzen", "Buscar y reemplazar", "Rechercher et remplacer"],
["Page numbers", "أرقام الصفحات", "Sayfa numaraları", "Seitenzahlen", "Números de página", "Numéros de page"],
["Watermark", "علامة مائية", "Filigran", "Wasserzeichen", "Marca de agua", "Filigrane"],
["Stamps", "أختام", "Damgalar", "Stempel", "Sellos", "Tampons"],
["Add blank page", "إضافة صفحة فارغة", "Boş sayfa ekle", "Leere Seite einfügen", "Añadir página en blanco", "Ajouter une page blanche"],
["Reorder, rotate, delete or extract pages", "أعد الترتيب، دوّر، احذف أو استخرج صفحات", "Sayfaları sırala, döndür, sil veya çıkar", "Seiten umordnen, drehen, löschen oder herauslösen", "Reordena, gira, borra o extrae páginas", "Réordonner, pivoter, supprimer ou extraire des pages"],
["Add pages from other PDFs to this one", "أضف صفحات من ملفات PDF أخرى", "Başka PDF'lerden sayfa ekle", "Seiten aus anderen PDFs anfügen", "Añade páginas de otros PDF", "Ajouter des pages d’autres PDF"],
["Save page ranges as separate PDFs", "احفظ نطاقات الصفحات كملفات منفصلة", "Sayfa aralıklarını ayrı PDF olarak kaydet", "Seitenbereiche als eigene PDFs speichern", "Guarda rangos de páginas como PDF separados", "Enregistrer des plages en PDF séparés"],
["Change a word or number everywhere at once", "غيّر كلمة أو رقمًا في كل مكان دفعة واحدة", "Bir kelimeyi veya sayıyı her yerde tek seferde değiştir", "Ein Wort oder eine Zahl überall auf einmal ändern", "Cambia una palabra o número en todo el documento", "Changer un mot ou un nombre partout d’un coup"],
["Number every page in one click", "رقّم كل الصفحات بنقرة", "Tüm sayfaları tek tıkla numarala", "Alle Seiten mit einem Klick nummerieren", "Numera todas las páginas con un clic", "Numéroter toutes les pages en un clic"],
["Put a text across every page", "ضع نصًا على كل الصفحات", "Her sayfaya bir yazı koy", "Text quer über jede Seite legen", "Pon un texto en todas las páginas", "Placer un texte sur chaque page"],
["Approved, Paid, Draft… with today's date", "معتمد، مدفوع، مسودة… مع تاريخ اليوم", "Onaylandı, Ödendi, Taslak… bugünün tarihiyle", "Genehmigt, Bezahlt, Entwurf… mit heutigem Datum", "Aprobado, Pagado, Borrador… con la fecha de hoy", "Approuvé, Payé, Brouillon… avec la date du jour"],
["After the page you're viewing", "بعد الصفحة التي تعرضها", "Görüntülediğiniz sayfadan sonra", "Nach der angezeigten Seite", "Después de la página que ves", "Après la page affichée"],
["Draw, type or upload your signature", "ارسم توقيعك أو اكتبه أو ارفعه", "İmzanızı çizin, yazın veya yükleyin", "Unterschrift zeichnen, tippen oder hochladen", "Dibuja, escribe o sube tu firma", "Dessinez, tapez ou importez votre signature"],
["Logo, photo or scan anywhere on a page", "شعار أو صورة أو مسح ضوئي في أي مكان", "Logo, fotoğraf veya tarama, sayfanın her yerine", "Logo, Foto oder Scan überall auf der Seite", "Logo, foto o escaneo en cualquier lugar", "Logo, photo ou scan n’importe où"],
["Pages", "الصفحات", "Sayfalar", "Seiten", "Páginas", "Pages"],
["Edit and mark up", "التعديل والتعليق", "Düzenle ve işaretle", "Bearbeiten und markieren", "Editar y marcar", "Modifier et annoter"],
["Protect and export", "الحماية والتصدير", "Koru ve dışa aktar", "Schützen und exportieren", "Proteger y exportar", "Protéger et exporter"],
["Create and convert", "الإنشاء والتحويل", "Oluştur ve dönüştür", "Erstellen und umwandeln", "Crear y convertir", "Créer et convertir"],
["Bottom centre", "أسفل الوسط", "Alt orta", "Unten Mitte", "Abajo centro", "En bas au centre"],
["Bottom right", "أسفل اليمين", "Alt sağ", "Unten rechts", "Abajo derecha", "En bas à droite"],
["Bottom left", "أسفل اليسار", "Alt sol", "Unten links", "Abajo izquierda", "En bas à gauche"],
["Top centre", "أعلى الوسط", "Üst orta", "Oben Mitte", "Arriba centro", "En haut au centre"],
["Top right", "أعلى اليمين", "Üst sağ", "Oben rechts", "Arriba derecha", "En haut à droite"],
["Top left", "أعلى اليسار", "Üst sol", "Oben links", "Arriba izquierda", "En haut à gauche"],
["APPROVED", "معتمد", "ONAYLANDI", "GENEHMIGT", "APROBADO", "APPROUVÉ"],
["PAID", "مدفوع", "ÖDENDİ", "BEZAHLT", "PAGADO", "PAYÉ"],
["RECEIVED", "مستلم", "ALINDI", "EINGEGANGEN", "RECIBIDO", "REÇU"],
["REVIEWED", "تمت المراجعة", "İNCELENDİ", "GEPRÜFT", "REVISADO", "VÉRIFIÉ"],
["DRAFT", "مسودة", "TASLAK", "ENTWURF", "BORRADOR", "BROUILLON"],
["COPY", "نسخة", "KOPYA", "KOPIE", "COPIA", "COPIE"],
["REJECTED", "مرفوض", "REDDEDİLDİ", "ABGELEHNT", "RECHAZADO", "REFUSÉ"],
["URGENT", "عاجل", "ACİL", "DRINGEND", "URGENTE", "URGENT"],
["Replaced {n} in {l} line(s).", "تم استبدال {n} في {l} سطر.", "{l} satırda {n} değiştirildi.", "{n} in {l} Zeile(n) ersetzt.", "Reemplazados {n} en {l} línea(s).", "{n} remplacé(s) dans {l} ligne(s)."],
["{n} line(s) now use a similar font because the file's font lacks some letters.", "{n} سطر يستخدم الآن خطًا مشابهًا لأن خط الملف ينقصه بعض الحروف.", "{n} satır artık benzer bir yazı tipi kullanıyor çünkü dosyanın yazı tipinde bazı harfler yok.", "{n} Zeile(n) nutzen jetzt eine ähnliche Schrift, da Buchstaben fehlen.", "{n} línea(s) usan ahora una fuente parecida porque faltan letras.", "{n} ligne(s) utilisent une police proche car il manque des lettres."],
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
