---
title: PDF Düzenlerken Arapça Metin Neden Bozulur ve Nasıl Düzeltilir?
description: Ters kelimeler, ayrık harfler ve boş kutular Arapça PDF düzenlerken sık görülür. Nedenini ve Arapça metni doğru şekilde nasıl düzenleyeceğinizi öğrenin.
---
Arapça bir PDF'yi düzenlemeyi denediyseniz muhtemelen şu sorunlardan birini görmüşsünüzdür:

- Kelime **ters**, soldan sağa yazılır.
- Harfler **birleşmez**, "سلام" kelimesi "س ل ا م" gibi görünür.
- Bazı harfler **boş kutulara** dönüşür ya da kaybolur.
- PDF'den kopyalanan metin karışık çıkar.

Bunların hiçbiri PDF'nin bozuk olduğu anlamına gelmez. Arapça, birçok PDF düzenleyicisinin atladığı ek bir işlem gerektirir.

## Arapçayı PDF'de farklı kılan nedir?

Arapça sağdan sola yazılır ve her harfin, komşu harflere göre dört farklı biçimi olabilir: tek başına, başta, ortada ve sonda. Kelime işlemciler bunu **şekillendirme** (shaping) adı verilen bir adımla otomatik yapar.

PDF "سلام kelimesini" saklamaz. Harflerin birleşmiş ve görsel sıraya dizilmiş son biçimlerini saklar. Bir düzenleyici yeni Arapça metni önce şekillendirmeden yazarsa, ters yönde ve ayrık harfler elde edersiniz.

İkinci sorun gömülü yazı tipidir. PDF'ler genellikle yalnızca kullanılan harfleri içerir, bu yüzden yeni bir harf dosyada hiç bulunmayabilir.

## ExactPDFEdit Arapçayı nasıl işler?

[ExactPDFEdit](/tr/edit-arabic-pdf) Arapça düşünülerek geliştirildi:

- **Gerçek şekillendirme.** Yeni Arapça metin, modern tarayıcıların kullandığı motorla şekillendirilir; lam-elif (لا) dahil harfler doğru birleşir.
- **Sağdan sola sıra.** Satırlar sağdan sola yazılır; Arapça bir cümle içindeki sayılar ve Latin harfli kelimeler doğru sırada kalır.
- **Her harfi kapsayan yazı tipleri.** Orijinal yazı tipinde bir harf yoksa, düzenleyici orijinalin tarzına göre Noto Naskh Arabic veya Noto Sans Arabic kullanır.
- **Aranabilir çıktı.** Düzenlenen metin doğru Unicode'u korur, böylece indirilen PDF'de arama ve kopyalama çalışır.

## Arapça bir PDF nasıl düzenlenir?

1. [Düzenleyiciyi](/editor) açın ve PDF'nizi bırakın.
2. Değiştirmek istediğiniz Arapça satıra tıklayın.
3. Yeni metni Arapça klavyeyle yazın ve Enter'a basın.
4. Farklı bir yazı tipi, boyut veya renk isterseniz yan paneli kullanın.
5. **Download PDF** düğmesine tıklayın.

Her şey tarayıcınızda çalışır. PDF yüklenmez.

## Sonuç ne zaman kusursuz olmayabilir?

- **Taranmış belgeler** resimdir, düzenlenecek metin yoktur. Bunun yerine üzerine yeni metin ekleyin.
- **Çok süslü yazı tipleri**, yazdığınız harfleri içermiyorsa birebir eşleşmeyebilir. Yedek yazı tipi temiz ve okunaklı olur, ama aynısı olmaz.
- **Uzun değişiklikler** paragrafı yeniden akıtmaz. Düzenlemeleri yaklaşık aynı uzunlukta tutun ya da satırlara bölün.

Arapça bir PDF doğru düzenlenmiyorsa bunu duymak isteriz, çünkü her gerçek dosya gelişmemize yardımcı olur.
