"use strict";

module.exports = {
  "how-to-sign-a-pdf-without-printing": {
    title: "Yazdırmadan PDF İmzalama Rehberi (Ücretsiz ve Gizli)",
    meta: "PDF sözleşme, kira kontratı veya formları yazdırmadan çevrimiçi imzalayın. İmzanızı tarayıcınızda güvenle çizin veya yazın.",
    intro: "Bir PDF dosyasını yalnızca kalemle imzalayıp tekrar taramak için yazdırmak hem kâğıt israfına yol açar hem belge kalitesini düşürür hem de onay süreçlerini yavaşlatır. Adobe Acrobat kurmadan veya gizli sözleşmelerinizi üçüncü taraf sunuculara yüklemeden, saniyeler içinde herhangi bir PDF sayfasına net bir çizilmiş ya da yazılmış imza ekleyebilirsiniz.",
    sections: [
      {
        h2: "PDF Üzerindeki Elektronik İmza Ne Zaman Geçerlidir?",
        p: [
          "Günlük ticari ve kişisel evraklarda—kira sözleşmeleri, gizlilik sözleşmeleri (NDA), serbest çalışma kontratları, izin belgeleri ve İK işe alım formları gibi—PDF içine yerleştirilmiş el yazısı görünümlü elektronik imza ABD (ESIGN Act), Birleşik Krallık, Kanada, Avustralya ve AB (eIDAS basit elektronik imza) genelinde yaygın olarak kabul edilir.",
          "Yalnızca noter onaylı senetler veya kriptografik sertifika gerektiren kamu ihaleleri gibi özel hukuki başvurular PKI dijital sertifikasına ihtiyaç duyar. Diğer tüm belgelerde imza satırına temiz bir imza görseli yerleştirmek hem hızlı hem de geçerlidir."
        ]
      },
      {
        h2: "Adım Adım: Tarayıcınızda PDF İmzalama",
        steps: [
          "Quicktoolls PDF İmzalama aracını açın ve PDF dosyanızı yükleme alanına sürükleyin (50 MB'a kadar, cihazınızda yerel olarak işlenir).",
          "İmza satırının bulunduğu tam sayfa numarasını seçin; ardından imza boyutunu (Küçük, Orta veya Büyük) ve konumunu (Sol alt, Alt orta veya Sağ alt) belirleyin.",
          "Beyaz imza panelinde fare, dokunmatik yüzey, parmak veya kalemle imzanızı çizin—ya da düzenli bir italik imza için Yazılı imza alanına adınızı yazın. İhtiyacınıza göre siyah veya mavi mürekkep arasında geçiş yapın.",
          "PDF'yi İmzala ve İndir düğmesine tıklayın. Araç imzanızın çevresindeki fazla boşlukları kırpar, döndürülmüş sayfaları dikkate alır ve orijinal dosyanıza dokunmadan yeni bir imzalı kopya kaydeder."
        ]
      },
      {
        h2: "Çizilmiş, Yazılmış ve Sertifika Tabanlı İmzaların Karşılaştırması",
        table: {
          headers: ["İmza Türü", "En Uygun Kullanım Alanları", "Gizlilik ve Kurulum", "Sertifika Gerekli mi?"],
          rows: [
            ["Tuval üzerine çizilmiş", "Sözleşmeler, kira kontratları, okul ve İK formları", "%100 tarayıcı içi, sıfır yükleme", "Hayır"],
            ["Yazılmış italik metin", "Masaüstü klavyelerde hızlı onay", "%100 tarayıcı içi, erişilebilir", "Hayır"],
            ["Sertifika tabanlı (PKI)", "Resmî başvurular, noter onaylı senetler", "Ücretli CA token/akıllı kart gerektirir", "Evet"]
          ]
        }
      },
      {
        h2: "Pratik Örnek: 4 Sayfalık Kira Sözleşmesini İmzalama",
        p: [
          "Ev sahibinizin 4. sayfanın sağ alt köşesinde kiracı imza alanı bulunan 4 sayfalık bir PDF kira sözleşmesi gönderdiğini varsayalım. Yazıcı aramak yerine sözleşmeyi PDF İmzalama aracında açın, Sayfa numarasını 4 olarak ayarlayın, Sağ alt ve Orta boyutu seçin, imzanızı mavi mürekkeple çizin (basılı siyah metinden görsel olarak ayrışması için) ve e-postayla yanıtlamaya hazır imzalı PDF'yi indirin."
        ]
      }
    ],
    faq: [
      ["PDF'yi çevrimiçi imzalarken sözleşmem sunucuya yükleniyor mu?", "Hayır. Quicktoolls, yerleşik PDF motorunu kullanarak imzanızı tarayıcınızın içinde yerel olarak ekler; gizli sözleşmeler cihazınızdan asla dışarı çıkmaz."],
      ["iPhone veya Android telefondan PDF imzalayabilir miyim?", "Evet. İmza paneli mobil tarayıcılarda uygulama kurmaya gerek kalmadan dokunmatik ve kalem girişini destekler."],
      ["İmzalama işlemi orijinal PDF dosyamın üzerine mi yazar?", "Hayır. Tarayıcınız -signed.pdf uzantılı ayrı bir dosya indirir ve orijinal belgenizi olduğu gibi korur."],
      ["PDF sayfam yan dönmüşse ne olur?", "Araç her sayfanın döndürme açısını ve kırpma kutusunu okuduğu için imzanız yan değil dik şekilde yerleşir."]
    ],
    conclusion: "Gelen kutunuza bir form düştüğünde yazıcı ve tarayıcıyla uğraşmayın. Ücretsiz Quicktoolls PDF İmzalama aracını açın, çizilmiş veya yazılmış imzanızı yerel olarak ekleyin ve bir dakikadan kısa sürede net, okunaklı bir PDF gönderin."
  },
  "extract-text-from-scanned-pdf-ocr": {
    title: "Taranmış PDF'den Ücretsiz Metin Çıkarma (OCR Rehberi)",
    meta: "Tarayıcı tabanlı ücretsiz OCR ile taranmış PDF sayfalarını ve belge fotoğraflarını düzenlenebilir, kopyalanabilir metne dönüştürün.",
    intro: "Taranmış bir PDF içindeki metni seçmeye çalışıp tüm sayfanın düz bir görsel olduğunu fark ettiyseniz Optik Karakter Tanıma (OCR) aracına ihtiyacınız var demektir. Modern tarayıcı tabanlı OCR sayesinde hassas taramaları bulut API'lerine göndermeden taranmış PDF'lerden ve belge fotoğraflarından düzenlenebilir metin çıkarabilirsiniz.",
    sections: [
      {
        h2: "Taranmış PDF'lerden Neden Metin Kopyalanamaz?",
        p: [
          "PDF dosyaları iki türe ayrılır: dijital olarak oluşturulan PDF'ler (Word veya Google Docs'tan dışa aktarılan ve gerçek metin karakterleri barındıran dosyalar) ve görsel tabanlı PDF'ler (tarayıcılar veya telefon kameralarıyla oluşturulan ve yalnızca piksel barındıran dosyalar).",
          "Görsel tabanlı PDF'lerde metin katmanı bulunmadığından Ctrl+F araması ve kopyala-yapıştır işe yaramaz. OCR, piksel şekillerini analiz eder, satırları ve harfleri algılar ve düzenleyebileceğiniz, alıntılayabileceğiniz veya çevirebileceğiniz düz metin üretir."
        ]
      },
      {
        h2: "Adım Adım: Yerel Tarayıcı OCR ile Metin Çıkarma",
        steps: [
          "Quicktoolls OCR PDF aracını açın ve taranmış PDF dosyanızı (10 sayfaya ve 20 MB'a kadar) veya net bir PNG/JPG/WebP belge fotoğrafını seçin.",
          "Belgenin ana dilini seçin (İngilizce, Arapça, İspanyolca veya Hintçe). Doğru dil modelini eşleştirmek tanıma doğruluğunu ciddi ölçüde artırır.",
          "PDF'den Metin Çıkar düğmesine tıklayın. İlk çalıştırmada tarayıcı yerel dil modelini doğrudan Quicktoolls üzerinden indirir ve Tesseract WebAssembly motorunu cihazınızda çalıştırır.",
          "Çıkarılan metni sayfa sayfa gözden geçirin, ardından Kopyala veya TXT İndir seçeneğiyle düzenlenebilir .txt dosyasını kaydedin."
        ]
      },
      {
        h2: "OCR Doğruluğunu En Üst Düzeye Çıkarma İpuçları",
        table: {
          headers: ["Tarama Faktörü", "Önerilen Ayar", "Neden Önemlidir?"],
          rows: [
            ["Çözünürlük", "200–300 DPI", "Küçük 9–10 pt gövde metinleri 150 DPI altında bulanıklaşır"],
            ["Işık ve Kontrast", "Dengeli ışık, beyaz üzerinde koyu metin", "Gölgeler ve kırışıklıklar hatalı karakterler üretir"],
            ["Yönlendirme", "Dik (0°)", "Yan taramaları önce PDF Döndür aracıyla düzeltin"],
            ["Dil Modeli", "Ana alfabe ile eşleştirin", "Aksanların, Arapça veya Devanagari harflerinin yanlış okunmasını önler"]
          ]
        }
      },
      {
        h2: "Pratik Örnek: Taranmış Fatura veya Sözleşmeden Madde Çekme",
        p: [
          "3 sayfalık taranmış bir ekipman faturasını elektronik tabloya elle yeniden yazmak yerine İngilizce seçili olarak OCR PDF aracından geçirin. Saniyeler içinde Excel, Notion veya Word'e doğrudan kopyalayabileceğiniz sayfa blokları elde edersiniz—tarama yan duruyorsa daha temiz satır algılama için önce PDF Sayfalarını Döndür aracıyla düzeltin."
        ]
      }
    ],
    faq: [
      ["Taranmış belgelerim harici bir OCR sunucusuna yükleniyor mu?", "Hayır. Hem PDF işleme hem de Tesseract OCR, WebAssembly kullanarak doğrudan tarayıcı sekmenizde yerel olarak çalışır."],
      ["PDF yerine normal bir JPG veya PNG fotoğrafında OCR yapabilir miyim?", "Evet. Araç hem PDF dosyalarını hem de PNG, JPG veya WebP görsellerini doğrudan kabul eder."],
      ["OCR el yazısı notları neden bazen yanlış okur?", "Tesseract LSTM modelleri ağırlıklı olarak basılı yazı tipleriyle eğitilmiştir; düzgün matbaa benzeri el yazıları makul sonuç verirken bitişik el yazısı genellikle elle kontrol gerektirir."],
      ["Bu araç aranabilir PDF mi yoksa düzenlenebilir metin mi oluşturur?", "Doğrudan kopyalayabileceğiniz veya .txt dosyası olarak indirebileceğiniz temiz, düzenlenebilir düz metin üretir."]
    ],
    conclusion: "Taranmış sayfaları elle yeniden yazmayı bırakın. Taramalarınızı ücretsiz Quicktoolls OCR PDF aracından geçirin ve tarayıcınızda gizlilikle düzenlenebilir metin çıkarın."
  },
  "remove-pdf-metadata-before-sharing": {
    title: "Paylaşmadan Önce PDF Meta Verilerini Temizleme Rehberi",
    meta: "Paylaşmadan önce herhangi bir PDF dosyasındaki gizli yazar adı, yazılım etiketi, zaman damgası ve XMP meta verilerini tarayıcınızda yerel olarak silin.",
    intro: "Word, macOS Önizleme veya Adobe InDesign'dan dışa aktarılan her PDF, arka planda gizli meta veriler taşır: tam adınız, şirket kullanıcı adınız, düzenleme yazılımı, oluşturma tarihleri ve gömülü XML (XMP) akışları. Anonim bir iş başvurusu, müşteri teklifi veya kamuya açık rapor göndermeden önce bu meta verileri temizlemek yalnızca saniyeler sürer.",
    sections: [
      {
        h2: "Bir PDF İçinde Hangi Gizli Meta Veriler Bulunur?",
        p: [
          "PDF dosyaları belge özelliklerini iki ayrı yerde saklar: klasik Info sözlüğü (Title, Author, Subject, Keywords, Creator, Producer, CreationDate, ModDate) ve belge kataloğuna veya tekil sayfalara eklenen modern XML tabanlı XMP /Metadata akışları.",
          "Pek çok basit çevrimiçi temizleyici yalnızca Info sözlüğünü boşaltır—hatta daha kötüsü, Creator ve Producer alanlarına kendi web sitesi adını yazar—ve XMP akışlarına hiç dokunmaz. Doğru bir temizlik, yerine yeni etiket eklemeden hem Info sözlüğü kayıtlarını hem de XMP meta veri akışlarını siler."
        ]
      },
      {
        h2: "Adım Adım: PDF Meta Verilerini Gizlilikle Temizleme",
        steps: [
          "Quicktoolls PDF Meta Veri Temizleyici aracını açın ve PDF dosyanızı seçin veya sürükleyip bırakın.",
          "PDF Meta Verilerini Temizle düğmesine tıklayın. Araç, Info sözlüğünü ve XMP akışlarını tarayıcınızda yerel olarak inceler.",
          "Temizlenmiş kopyayı (-metadata-clean.pdf) indirin ve hangi meta veri alanlarının silindiğini gösteren ekran özetini kontrol edin.",
          "İndirdiğiniz PDF'yi Adobe Reader, Chrome veya Önizleme'de açıp Ctrl+D (Mac'te Cmd+D) tuşlarına basarak Belge Özelliklerinin boş olduğunu doğrulayın."
        ]
      },
      {
        h2: "Meta Veri Temizleme Neleri Siler, Neleri Silmez?",
        table: {
          headers: ["Veri Öğesi", "Silinir mi?", "Notlar"],
          rows: [
            ["Yazar, Başlık, Konu, Anahtar Kelimeler", "Evet", "Info sözlüğünden temizlenir"],
            ["Oluşturucu, Üretici ve Zaman Damgaları", "Evet", "updateMetadata: false ile kaydedilir"],
            ["XMP /Metadata XML akışları", "Evet", "Katalog ve sayfalardan silinir"],
            ["Görünür metin, üstbilgiler, görseller", "Hayır", "Elle düzenleme veya karartma gerektirir"]
          ]
        }
      },
      {
        h2: "Pratik Örnek: Anonim Akademik Makale veya İhale Teklifi Gönderme",
        p: [
          "Çift kör hakem değerlendirmeleri ve rekabetçi ihale teklifleri, Belge Özelliklerinde yazarın adını veya kurumunu ortaya çıkaran dosyaları sıklıkla eler. Son dışa aktarımınızı PDF Meta Veri Temizleyici aracından geçirmek, her sayfanın görsel düzenini korurken kullanıcı adınızın ve yazılım etiketlerinizin tamamen silinmesini garanti eder."
        ]
      }
    ],
    faq: [
      ["Meta verileri silmek PDF'min görünümünü veya baskısını değiştirir mi?", "Hayır. Görsel sayfa içeriği, yazı tipleri ve düzen tamamen aynı kalır; yalnızca gizli belge özellik sözlükleri ve XMP akışları temizlenir."],
      ["Quicktoolls PDF Üreticisi olarak kendi adını ekler mi?", "Hayır. Dosya, meta veri güncellemeleri devre dışı bırakılarak kaydedilir; bu nedenle yeni bir Creator, Producer veya zaman damgası yazılmaz."],
      ["Meta veri temizlemek hassas metni karartmakla aynı şey mi?", "Hayır. Meta veri temizleme yalnızca gizli dosya özelliklerini siler; sayfadaki görünür adlar, logolar veya yorumlar dışa aktarmadan önce ayrıca kaldırılmalıdır."],
      ["Dosyalarım bir sunucuya yükleniyor mu?", "Hayır. Tüm PDF işlemleri tarayıcınızda yerel olarak gerçekleşir."]
    ],
    conclusion: "Gönder düğmesine basmadan önce gizliliğinizi koruyun. Hazır belgenizi Quicktoolls PDF Meta Veri Temizleyici aracından geçirerek gizli özellikleri saniyeler içinde yerel olarak temizleyin."
  },
  "flatten-fillable-pdf-form-before-sending": {
    title: "Göndermeden Önce Doldurulabilir PDF Formunu Düzleştirme",
    meta: "Doldurulmuş PDF form alanlarını sabit sayfa içeriğine dönüştürün; yanıtlarınız başka görüntüleyicilerde kaybolmasın veya değiştirilemesin.",
    intro: "Bir PDF başvuru formunu doldurup e-postayla gönderdikten sonra formun tamamen boş ulaştığı yanıtını aldığınız oldu mu? Bunun nedeni, farklı PDF görüntüleyicilerin etkileşimli AcroForm alanlarını tutarsız şekilde işlemesi ve düzenlenebilir bırakmasıdır. PDF'yi düzleştirmek, yazdığınız yanıtları kalıcı olarak sayfaya işler.",
    sections: [
      {
        h2: "Etkileşimli PDF Formları Görüntüleyiciler Arasında Neden Bozulur?",
        p: [
          "Etkileşimli PDF formları, yazdığınız yanıtları sayfanın üzerinde yüzen ayrı form alanı nesnelerinde (AcroForm bileşenleri) saklar. Alıcı dosyayı Apple Önizleme, mobil tarayıcı veya matbaa RIP yazılımında açtığında düzleştirilmemiş alanlar boş görünebilir, hizası kayabilir veya yanlışlıkla düzenlenebilir kalabilir.",
          "Düzleştirme işlemi her metin kutusunu, onay kutusunu, radyo düğmesini ve açılır liste seçimini doğrudan altındaki sayfa grafiğine birleştirerek belgenin her cihazda birebir aynı görünmesini sağlar."
        ]
      },
      {
        h2: "Adım Adım: PDF Formunu Saniyeler İçinde Düzleştirme",
        steps: [
          "PDF formunuzu doldurmayı tamamlayın ve cihazınıza kaydedin.",
          "Quicktoolls PDF Düzleştir aracını açın ve doldurulmuş PDF'yi dosya seçiciye bırakın.",
          "PDF'yi Düzleştir düğmesine tıklayın. Araç, AcroForm alanlarının varlığını doğrular, bunları statik sayfa içeriğine dönüştürür ve kilitlenen alan sayısını raporlar.",
          "İndirilen -flattened.pdf dosyasını açarak yanıtlarınızın net göründüğünü ve tıklanıp düzenlenemediğini doğrulayın."
        ]
      },
      {
        h2: "Düzleştirilmiş PDF ve Parola Korumalı PDF Karşılaştırması",
        table: {
          headers: ["Özellik", "Düzleştirilmiş PDF", "Parola Korumalı PDF"],
          rows: [
            ["Form alanı değerlerini kilitler", "Evet (kalıcı)", "Yalnızca görüntüleyici izinlere uyarsa"],
            ["Boş alan görüntüleyici hatalarını çözer", "Evet", "Hayır"],
            ["Açmak için parola gerektirir", "Hayır", "İsteğe bağlı (kullanıcı parolası)"],
            ["En uygun kullanım", "İK, vergi, okul ve müşteri formları", "Gizli dosyaları şifreleme"]
          ]
        }
      },
      {
        h2: "Pratik Örnek: Doldurulmuş Vergi veya İşe Alım Formunu Kilitleme",
        p: [
          "Doldurulabilir bir vergi veya tedarikçi işe alım formuna işletme bilgilerinizi girdikten sonra PDF İmzalama aracıyla imzalayın ve ardından PDF Düzleştir aracından geçirin. Windows, macOS ve mobil cihazlardaki tüm alıcılar aynı kilitli değerleri görür; kimse yanlışlıkla vergi numarasını veya bir onay kutusunu değiştiremez."
        ]
      }
    ],
    faq: [
      ["Düzleştirilmiş PDF form alanları daha sonra tekrar düzenlenebilir mi?", "Hayır. Düzleştirme, form bileşenlerini kalıcı olarak statik sayfa içeriğine dönüştürür; bu yüzden revizyon ihtimaline karşı orijinal düzenlenebilir PDF'yi saklayın."],
      ["Etkileşimli form alanı içermeyen bir PDF yüklersem ne olur?", "Quicktoolls, AcroForm alanı bulunmadığını algılar ve dosyayı gereksiz yere değiştirmek yerine sizi uyarır."],
      ["Düzleştirme işlemi bağlantıları veya yapışkan not yorumlarını siler mi?", "Düzleştirme özellikle etkileşimli form alanlarını hedefler; standart sayfa bağlantıları ve form dışı açıklamalar etkileşimli kalabilir."],
      ["Doldurduğum form bir sunucuya yükleniyor mu?", "Hayır. Tüm işlemler tarayıcınızda yerel olarak çalışır; kişisel ve finansal bilgileriniz cihazınızda kalır."]
    ],
    conclusion: "Doldurduğunuz formların alıcıya tam da yazdığınız gibi ulaşmasını sağlayın. E-postayla göndermeden veya yazdırmadan önce ücretsiz Quicktoolls PDF Düzleştir aracıyla etkileşimli alanları yerel olarak kilitleyin."
  },
  "split-large-pdf-for-email-attachment": {
    title: "Büyük PDF Dosyalarını E-posta Eki İçin Bölme Rehberi",
    meta: "Büyük PDF dosyalarını Gmail, Outlook ve portal yüklemeleri için 5 MB, 10 MB veya 20 MB altı parçalara tarayıcınızda gizlilikle bölün.",
    intro: "Bir teslim tarihini 'Ek boyutu maksimum sınırı aşıyor' uyarısıyla geri dönen bir e-postadan daha hızlı aksatan pek az şey vardır. Çok sayfalı ağır bir PDF'yi sıkıştırmak yetmediğinde—ya da fotoğraf kalitesinden ödün veremediğinizde—PDF'yi hedef dosya boyutuna göre bölmek, net sayfaları her sınıra uygun şekilde göndermenizi sağlar.",
    sections: [
      {
        h2: "Yaygın E-posta ve Yükleme Portalı Boyut Sınırları",
        table: {
          headers: ["Hizmet / Platform", "Maksimum Ek Boyutu", "Önerilen Bölme Hedefi"],
          rows: [
            ["Gmail (giden)", "Toplam 25 MB", "15–18 MB (Base64 ek yükü dahil)"],
            ["Outlook / Microsoft 365", "Varsayılan 20 MB", "12–15 MB"],
            ["Yahoo Mail", "Toplam 25 MB", "15–18 MB"],
            ["İş, vize ve üniversite portalları", "2 MB – 10 MB", "2 MB, 5 MB veya 8 MB"]
          ]
        }
      },
      {
        h2: "E-posta Sınırları Neden Göründüğünden Daha Küçüktür?",
        p: [
          "E-posta protokolleri ikili ekleri Base64 ile kodlar ve bu işlem bir PDF'nin boyutunu yaklaşık %33 artırır. 19 MB'lık bir PDF aktarım sırasında yaklaşık 25,3 MB'a çıkar ve 25 MB sınırındaki bir posta kutusundan geri dönebilir. Belirtilen e-posta sınırının %25–30 altında bir bölme hedefi seçmek gönderim hatalarını önler."
        ]
      },
      {
        h2: "Adım Adım: PDF'yi Hedef Megabayta Göre Bölme",
        steps: [
          "Quicktoolls Boyuta Göre PDF Böl aracını açın ve büyük PDF dosyanızı seçin (150 MB'a kadar).",
          "Parça başına hedef boyutunuzu megabayt cinsinden girin—örneğin sıkı portallar için 5 MB veya Gmail/Outlook için 15 MB (0.5 MB veya 2.5 MB gibi ondalık değerler de desteklenir).",
          "Boyuta Göre PDF'yi Böl düğmesine tıklayın. Tarayıcı, sayfaları yeniden sıkıştırmadan veya bulanıklaştırmadan ardışık sayfaları parçalar halinde gruplar.",
          "Parçaları tek tek indirin veya tüm numaralı parçaları tek seferde kaydetmek için Tümünü İndir (ZIP) seçeneğine tıklayın."
        ]
      },
      {
        h2: "Pratik Örnek: 38 MB Mimarlık Portfolyosunu Outlook ile Gönderme",
        p: [
          "24 sayfalık portfolyonuz 38 MB ise ve Outlook ekleri 20 MB ile sınırlandırıyorsa hedef boyut olarak 12 MB girin. Quicktoolls, PDF'yi tam sayfa aralıkları gösterilen üç temiz sıralı parçaya (bölüm 1, bölüm 2, bölüm 3) ayırır; böylece açıkça etiketlenmiş üç e-postayla gönderebilirsiniz."
        ]
      }
    ],
    faq: [
      ["PDF'yi boyuta göre bölmek görsel veya metin kalitesini düşürür mü?", "Hayır. Sayfalar yeniden işlenmeden veya görseller bulanıklaştırılmadan kayıpsız biçimde daha küçük PDF dosyalarına kopyalanır."],
      ["Bölünen bir parça neden hedef boyutumun biraz üzerinde çıkabilir?", "Tek bir sayfa hedefinizden daha büyük yüksek çözünürlüklü bir tarama içeriyorsa o sayfa daha fazla bölünemez—araç onu ayrı bir parçaya koyar ve sizi uyarır."],
      ["PDF'yi bölmek yerine ne zaman sıkıştırmalıyım?", "Bir portal yalnızca 200 KB veya 1 MB altında tek dosya kabul ediyorsa PDF'yi 200KB'a Sıkıştır aracını kullanın; birden fazla dosya gönderebiliyorsanız ve tam baskı kalitesi gerekiyorsa boyuta göre bölün."],
      ["Bölme sırasında PDF dosyalarım sunucuya yükleniyor mu?", "Hayır. Tüm bölme ve ZIP paketleme işlemleri tarayıcınızda yerel olarak çalışır."]
    ],
    conclusion: "Belge kalitesinden ödün vermeden e-posta boyut sınırlarını aşın. Büyük PDF'leri saniyeler içinde temiz, gönderime hazır parçalara ayırmak için Quicktoolls Boyuta Göre PDF Böl aracını kullanın."
  },
  "add-page-numbers-to-pdf-skip-cover": {
    title: "PDF'ye Sayfa Numarası Ekleme (Kapak Sayfasını Atlayarak)",
    meta: "PDF sayfalarını alt veya üst kenar boşluğuna göre numaralandırın, istediğiniz sayıdan başlayın ve kapak sayfasını atlayın—ücretsiz ve gizli.",
    intro: "Ayrı PDF'leri tek bir rapor, tez veya müşteri teklifinde birleştirdikten sonra sayfalarda tutarlı numaralandırma nadiren bulunur—ve neredeyse kimse kapak sayfasında '1' yazmasını istemez. Bir dakikadan kısa sürede kapak sayfasını atlayarak herhangi bir PDF'ye temiz, düzgün hizalanmış sayfa numaraları ekleyebilirsiniz.",
    sections: [
      {
        h2: "Kapak Sayfaları Neden Numarasız Bırakılmalıdır?",
        p: [
          "Standart yazım kılavuzları (APA, MLA, Chicago ve kurumsal rapor şablonları) tasarımın temiz kalması için kapak veya başlık sayfasını numarasız bırakır, ardından numaralandırmayı 2. sayfadan—'1' (içerik sayfası 1) veya '2' (belge sayfası 2) olarak—başlatır.",
          "Farklı uygulamalardan dışa aktarılan bölümleri PDF Birleştirme ile birleştirdiğinizde, en sonunda yeni sayfa numaraları eklemek tüm pakete kesintisiz tek bir sıra kazandırır."
        ]
      },
      {
        h2: "Adım Adım: PDF Sayfalarını Numaralandırma ve 1. Sayfayı Atlama",
        steps: [
          "Quicktoolls PDF'ye Sayfa Numarası Ekle aracını açın ve birleştirilmiş PDF'nizi dosya seçiciye bırakın.",
          "Başlangıç numarasını 1 (veya ikinci sayfanın '2' olarak etiketlenmesini istiyorsanız 2) olarak ayarlayın.",
          "Tercih ettiğiniz Konumu seçin: Alt orta, Sağ alt, Üst orta veya Sağ üst.",
          "İlk sayfayı atla (kapak sayfası) kutusunu işaretleyin ve numaralandırılmış PDF'nizi indirmek için Sayfa Numarası Ekle düğmesine tıklayın."
        ]
      },
      {
        h2: "En Uygun Sayfa Numarası Konumunu Seçme",
        table: {
          headers: ["Belge Türü", "Önerilen Konum", "Kapak Ayarı"],
          rows: [
            ["İş raporları ve teklifler", "Sağ alt", "İlk sayfayı atla, 1'den başla"],
            ["Akademik makaleler (APA / MLA)", "Sağ üst", "Gerekirse başlık sayfasını atla"],
            ["Basılı kılavuzlar ve kitapçıklar", "Alt orta", "Kapağı atla, 1'den başla"],
            ["Hukuki ekler ve dosyalar", "Sağ alt", "Tüm sayfaları 1'den numaralandır"]
          ]
        }
      },
      {
        h2: "Pratik Örnek: 15 Sayfalık Çeyreklik Yönetim Sunumu Hazırlama",
        p: [
          "Kapak sayfanızı, yönetici özetini ve finansal eki PDF Birleştirme ile birleştirin, ardından PDF'ye Sayfa Numarası Ekle aracını açın. Sağ alt konumunu seçin, İlk sayfayı atla seçeneğini etkinleştirin ve 1'den başlayın. Araç her sayfanın döndürme açısını ve kırpma kutusunu hesaba kattığından tüm yatay ve dikey sayfalar kusursuz hizalanır."
        ]
      }
    ],
    faq: [
      ["Sayfa numaraları mevcut altbilgi metnimle çakışır mı?", "Numaralar dıştaki 24 pt kenar boşluğuna temiz biçimde yerleştirilir. Belgenizde çok dar altbilgiler varsa ilk ve son numaralı sayfaları mutlaka önizleyin."],
      ["Karışık dikey ve yatay PDF'lerde çalışır mı?", "Evet. Araç her sayfanın görünür boyutlarını ve döndürme açısını okur; böylece numaralar doğru kenar boşluğunda dik kalır."],
      ["Numaralandırmayı 1'den büyük bir sayıdan başlatabilir miyim?", "Evet. Başlangıç numarası alanına herhangi bir tam sayı (örneğin Bölüm 2 için 15) girebilirsiniz."],
      ["PDF dosyam bir sunucuya yükleniyor mu?", "Hayır. Sayfa numaralandırma tarayıcınızda yerel olarak çalışır."]
    ],
    conclusion: "Birleştirilmiş rapor ve tekliflerinize profesyonel bir son dokunuş kazandırın. Sayfalarınızı temizce numaralandırmak ve kapağı dokunulmadan bırakmak için Quicktoolls PDF'ye Sayfa Numarası Ekle aracını açın."
  },
  "convert-iphone-heic-photos-to-jpg-windows": {
    title: "Windows'ta iPhone HEIC Fotoğraflarını JPG'ye Dönüştürme",
    meta: "Windows'ta veya herhangi bir tarayıcıda iPhone HEIC ve HEIF fotoğraflarını standart JPG dosyalarına dönüştürün—20 fotoğrafa kadar gizli toplu dönüşüm.",
    intro: "Apple iPhone cihazları depolama alanından tasarruf etmek için fotoğrafları varsayılan olarak HEIC (High Efficiency Image Container) biçiminde kaydeder; ancak Windows bilgisayarlar, eski fotoğraf düzenleyiciler ve birçok resmî kurum ya da iş başvuru sitesi .heic yüklemelerini hâlâ reddeder. Ücretli Windows uzantıları almadan veya özel fotoğraflarınızı sunucuya yüklemeden 20 adede kadar iPhone HEIC fotoğrafını doğrudan tarayıcınızda standart JPG'ye dönüştürebilirsiniz.",
    sections: [
      {
        h2: "Windows ve Web Portalları HEIC Dosyalarını Neden Reddeder?",
        p: [
          "HEIC, patent lisanslama gereksinimleri taşıyan HEVC (H.265) kodeğini kullanır. Bu nedenle Windows, HEIC dosyalarını yerel olarak önizlemek için ayrı bir HEVC Video Uzantısı ister ve çoğu web formu yalnızca .jpg, .png ve .webp uzantılarına izin verir.",
          "HEIC'yi JPG'ye dönüştürmek size her işletim sisteminde, e-posta istemcisinde, içerik yönetim sisteminde (CMS) ve baskı noktasında evrensel uyumluluk sağlar."
        ]
      },
      {
        h2: "Adım Adım: HEIC Fotoğraflarını Gizlilikle Toplu Olarak JPG'ye Dönüştürme",
        steps: [
          "Quicktoolls HEIC - JPG Dönüştürücü aracını açın ve 20 adede kadar .heic veya .heif fotoğrafını dosya alanına sürükleyin.",
          "Tercih ettiğiniz JPG kalitesini seçin: Daha küçük dosya (%78), Dengeli (%88 — çoğu fotoğraf için önerilir) veya Yüksek kalite (%94).",
          "HEIC'yi JPG'ye Dönüştür düğmesine tıklayın. Yerleşik yerel WebAssembly çözücüsü her görseli doğrudan cihazınızda dönüştürür.",
          "Fotoğrafları tek tek indirin veya tüm grubu tek seferde kaydetmek için Tüm JPG'leri İndir (ZIP) seçeneğine tıklayın."
        ]
      },
      {
        h2: "HEIC ve JPG: Hızlı Karşılaştırma",
        table: {
          headers: ["Özellik", "HEIC (.heic / .heif)", "JPG (.jpg / .jpeg)"],
          rows: [
            ["Tipik dosya boyutu", "JPG'den %30–50 daha küçük", "Biraz daha büyük, yaygın optimizasyonlu"],
            ["Windows ve web portalı desteği", "Uzantı olmadan sınırlı", "Evrensel (%100 destek)"],
            ["E-posta ve sosyal paylaşım", "Genellikle otomatik dönüştürülür", "Her yerde anında çalışır"],
            ["En uygun kullanım", "iPhone depolama verimliliği", "Yükleme, baskı ve paylaşım"]
          ]
        }
      },
      {
        h2: "Bonus İpucu: Gelecekteki iPhone Aktarımlarının HEIC Olmasını Önleyin",
        p: [
          "iPhone'unuzda Ayarlar → Fotoğraflar → Mac'e veya PC'ye Aktar yolunu izleyin ve Otomatik seçeneğini işaretleyin. Telefonunuzu USB ile Windows'a bağladığınızda iOS uyumlu JPG dosyalarını otomatik olarak aktarır—bilgisayarınızda zaten bulunan HEIC dosyalarını ise Quicktoolls saniyeler içinde dönüştürür."
        ]
      }
    ],
    faq: [
      ["Kişisel iPhone fotoğraflarım bir bulut sunucusuna yükleniyor mu?", "Hayır. Quicktoolls, HEIC çözücüsünü WebAssembly kullanarak tarayıcınızda yerel olarak çalıştırır; fotoğraflarınız cihazınızdan asla çıkmaz."],
      ["Birden fazla HEIC fotoğrafını aynı anda dönüştürebilir miyim?", "Evet. 20 adede kadar HEIC veya HEIF dosyası (her biri 30 MB'a kadar) seçip tek tek veya tek bir ZIP arşivi olarak indirebilirsiniz."],
      ["HEIC'yi JPG'ye dönüştürmek fotoğraf kalitesini düşürür mü?", "Dengeli (%88) veya Yüksek kalite (%94) ayarlarında görsel fark insan gözüyle neredeyse hiç algılanmaz."],
      ["Bu araç Mac, Chromebook ve Android'de de çalışır mı?", "Evet. Modern tüm masaüstü ve mobil tarayıcılarda çalışır."]
    ],
    conclusion: "iPhone fotoğraflarınıza hemen JPG olarak mı ihtiyacınız var? Ücretsiz Quicktoolls HEIC - JPG Dönüştürücü aracını açın ve saniyeler içinde gizlilikle toplu dönüştürün."
  },
  "convert-avif-images-to-jpg-for-compatibility": {
    title: "AVIF Görsellerini Her Uygulama İçin JPG'ye Dönüştürme",
    meta: "Photoshop, Word veya CMS'inizin açmadığı bir .avif web görseli mi indirdiniz? AVIF dosyalarını tarayıcınızda yerel olarak standart JPG'ye dönüştürün.",
    intro: "Modern web siteleri sayfa boyutunu ciddi ölçüde küçülttüğü için görselleri giderek daha fazla AVIF biçiminde sunuyor. Ancak bir görseli bilgisayarınıza kaydettiğinizde Microsoft Word, PowerPoint, eski Photoshop sürümleri veya e-posta araçlarının .avif dosyalarını açmadığını fark edebilirsiniz. AVIF'yi JPG'ye dönüştürmek bu sorunu anında çözer.",
    sections: [
      {
        h2: "İndirilen Web Görselleri Neden .avif Olarak Kaydedilir?",
        p: [
          "AVIF (AV1 Image File Format), JPEG ve WebP'den daha küçük dosya boyutlarına ulaşır; bu yüzden Cloudflare gibi CDN'ler ve büyük e-ticaret siteleri onu Chrome, Edge, Firefox ve Safari'ye otomatik olarak sunar.",
          "Tarayıcılar AVIF'yi yerleşik olarak çözebilse de pek çok masaüstü uygulaması, ofis paketi ve baskı hizmeti hâlâ standart JPEG veya PNG dosyaları bekler."
        ]
      },
      {
        h2: "Adım Adım: AVIF Dosyasını Yerel Olarak JPG'ye Dönüştürme",
        steps: [
          "Quicktoolls AVIF - JPG Dönüştürücü aracını açın ve .avif dosyanızı seçiciye sürükleyin.",
          "JPG kalite kaydırıcısını ayarlayın (%85–92 aralığı sunumlar ve web yayını için keskin ayrıntı sunar).",
          "JPG'ye Dönüştür düğmesine tıklayın. Tarayıcınızda zaten yerel bir AVIF çözücü bulunduğundan dönüşüm sıfır yüklemeyle anında gerçekleşir.",
          "Önizlemeyi kontrol edin ve uyumlu görselinizi kaydetmek için JPG İndir düğmesine tıklayın."
        ]
      },
      {
        h2: "AVIF, WebP ve JPG Karşılaştırması",
        table: {
          headers: ["Biçim", "Sıkıştırma", "Şeffaflık", "Masaüstü ve Uygulama Desteği"],
          rows: [
            ["AVIF", "En küçük dosyalar", "Evet", "Gelişiyor (eski uygulamalarda sıkça desteklenmez)"],
            ["WebP", "Çok iyi", "Evet", "Tarayıcılarda güçlü, ofis uygulamalarında değişken"],
            ["JPG", "İyi", "Hayır (beyaz dolgu)", "Her uygulama ve cihazda evrensel"]
          ]
        }
      },
      {
        h2: "Pratik Örnek: PowerPoint veya Word'e Ürün Fotoğrafı Ekleme",
        p: [
          "Bir tedarikçinin web sitesi ürün görsellerini .avif olarak kaydediyor ve PowerPoint bunları eklemeyi reddediyorsa her dosyayı AVIF - JPG Dönüştürücü ile %90 kalitede dönüştürün. Şeffaf ürün kesimleri otomatik olarak temiz bir beyaz arka plan alır ve beyaz slaytlara kusursuz şekilde uyum sağlar."
        ]
      }
    ],
    faq: [
      ["AVIF'yi JPG'ye dönüştürürken şeffaf alanlara ne olur?", "JPEG şeffaflığı desteklemediği için şeffaf pikseller siyaha dönmek yerine temiz bir beyaz arka planla doldurulur."],
      ["Bu araç sayfa yüklendikten sonra çevrimdışı çalışır mı?", "Evet. Tarayıcınızın yerleşik AVIF çözücüsüne ve HTML5 tuvaline dayanır; hiçbir harici sunucuyla iletişim kurulmaz."],
      ["Dönüştürmeden sonra görseli yeniden boyutlandırabilir miyim?", "Evet. Blog veya form için tam piksel boyutlarına ihtiyacınız varsa Piksel Bazlı Görsel Boyutlandırıcı aracını açabilirsiniz."],
      ["Tarayıcım neden bir AVIF dosyasını açamadığını söyledi?", "Yerel AVIF çözme desteği içeren güncel bir Chrome, Edge, Firefox veya Safari (16+) sürümü kullandığınızdan emin olun."]
    ],
    conclusion: "Bir daha açılmayan .avif dosyalarıyla vakit kaybetmeyin. Quicktoolls AVIF - JPG Dönüştürücü ile herhangi bir AVIF görselini gizlilikle evrensel JPG'ye dönüştürün."
  },
  "resize-photos-for-websites-without-losing-quality": {
    title: "Kalite Kaybetmeden Web Siteleri İçin Fotoğraf Boyutlandırma",
    meta: "Hızlı web siteleri ve Core Web Vitals için doğru piksel boyutlarını ve biçimleri (WebP, JPG, PNG) öğrenerek fotoğraflarınızı optimize edin.",
    intro: "4000×3000 boyutunda ham bir akıllı telefon fotoğrafını doğrudan bir blog yazısına veya çevrimiçi mağazaya yüklemek tek bir sayfaya 4 MB gereksiz ağırlık ekleyerek Google Core Web Vitals (LCP) skorunu ve mobil dönüşümleri olumsuz etkiler. Tasarımınızın gerçekten gösterdiği maksimum piksel boyutuna küçültmek, fotoğrafları çok daha küçük dosya boyutlarında jilet gibi keskin tutar.",
    sections: [
      {
        h2: "Yaygın Web Kullanımları İçin Önerilen Piksel Boyutları",
        table: {
          headers: ["Yerleşim", "Önerilen Genişlik", "En-Boy Oranı", "En İyi Biçim"],
          rows: [
            ["Tam genişlik hero banner", "1600–1920 px", "16:9", "WebP veya JPG (%80–85)"],
            ["Blog yazısı içerik görseli", "1200 px", "16:9 veya 4:3", "WebP veya JPG (%82)"],
            ["E-ticaret ürün fotoğrafı", "1000–1200 px", "1:1", "WebP veya JPG (%85)"],
            ["Open Graph / sosyal önizleme", "1200 × 630 px", "1.91:1", "JPG veya PNG"],
            ["Avatar / profil fotoğrafı", "400 × 400 px", "1:1", "WebP veya PNG"]
          ]
        }
      },
      {
        h2: "Bozulma Olmadan Keskin Boyutlandırma İçin 3 Kural",
        p: [
          "1. En-boy oranını her zaman koruyun: 4:3 bir fotoğrafı pikselleri uzatarak 16:9 kutuya sığdırmaya çalışmayın; farklı bir oran gerekiyorsa önce kırpın.",
          "2. Küçük görselleri asla büyütmeyin: 400 px'lik bir küçük resmi 1200 px'e çıkarmak yalnızca bulanıklık ve gereksiz dosya boyutu üretir.",
          "3. Orijinalden yalnızca bir kez boyutlandırın: Bir JPEG dosyasını tekrar tekrar kaydetmek her seferinde sıkıştırma bloklarını yeniden kodlayarak kaliteyi düşürür."
        ]
      },
      {
        h2: "Adım Adım: Görselleri Piksel Bazında Yerel Olarak Boyutlandırma",
        steps: [
          "Quicktoolls Piksel Bazlı Görsel Boyutlandırıcı aracını açın ve orijinal fotoğrafınızı bırakın.",
          "Hedef Maksimum genişlik değerini girin (ör. 1200) ve orantılı ölçekleme için Maksimum yüksekliği boş bırakın ya da bir sınır kutusu belirleyin.",
          "Çıktı biçimini seçin (en küçük web sayfaları için WebP, evrensel fotoğraflar için JPG, keskin arayüz grafikleri için PNG) ve Kaliteyi ayarlayın.",
          "Görseli Boyutlandır düğmesine tıklayarak tam piksel boyutlarını ve bayt cinsinden dosya boyutunu önizleyin, ardından hazır dosyayı indirin."
        ]
      }
    ],
    faq: [
      ["Genişlik girip yüksekliği boş bırakırsam ne olur?", "Quicktoolls orantılı yüksekliği otomatik olarak hesaplar; böylece fotoğrafınız asla uzamaz veya basıklaşmaz."],
      ["Araç, hedef genişliğimden daha küçük bir fotoğrafı büyütür mü?", "Hayır. Küçük görselleri asla büyütmez; böylece yumuşak, piksellenmiş sonuçları önler."],
      ["Web sitem için WebP, JPG yoksa PNG mi seçmeliyim?", "Çoğu web fotoğrafı için WebP (%80–85 kalite) kullanın—eşdeğer görsel kalitede JPG'den genellikle %25–35 daha küçüktür. PNG'yi yalnızca kayıpsız kenar gerektiren keskin simgeler veya ekran görüntüleri için kullanın."],
      ["Görsellerim herhangi bir yere yükleniyor mu?", "Hayır. Boyutlandırma tarayıcınızın tuvalinde yerel olarak çalışır."]
    ],
    conclusion: "Daha hızlı görseller, daha iyi arama sıralamaları ve daha memnun ziyaretçiler demektir. Quicktoolls Piksel Bazlı Görsel Boyutlandırıcı ile fotoğraflarınızı tam piksel boyutlarına temizce getirin."
  },
  "how-to-watermark-photos-before-posting-online": {
    title: "Çevrimiçi Paylaşmadan Önce Fotoğraflara Filigran Ekleme",
    meta: "Portfolyo, Etsy ilanları ve emlak fotoğrafları için temiz, zarif metin filigranları ekleyin—tarayıcınızda ücretsiz ve gizli.",
    intro: "İster müşteri önizlemeleri paylaşın, ister Etsy'de el yapımı ürünler listeleyin ya da emlak fotoğrafları yayınlayın; ölçülü bir filigran görseli bozmadan emeğinizi korur. Ağır düzenleme yazılımları kurmadan profesyonel ve etkili filigranları yerel olarak nasıl yerleştireceğinizi adım adım inceleyelim.",
    sections: [
      {
        h2: "Filigran İşe Yaraması İçin Nereye Yerleştirilmeli?",
        p: [
          "En alt köşeye sıkıştırılmış küçücük bir filigran iki saniyede kırpılarak kaldırılabilir. Öte yandan tam ortadan geçen parlak ve opak bir şerit, fotoğrafı gerçek alıcılar için kullanılamaz hâle getirir.",
          "En ideal denge, yarı saydam bir metin filigranını (%20–35 opaklık) ayrıntılı bir alanın hafifçe merkez dışına yerleştirmek veya müşteri taslak görsellerinin üzerine nazikçe döşemektir."
        ]
      },
      {
        h2: "Adım Adım: Tarayıcınızda Metin Filigranı Ekleme",
        steps: [
          "Quicktoolls Görsel Filigran aracını açın ve fotoğrafınızı seçin.",
          "Filigran metni alanına marka adınızı, alan adınızı (ör. © studio.example) veya 'TASLAK' ifadesini yazın.",
          "Canlı önizlemeyi izleyerek yazı tipi boyutunu, opaklığı (%25–35 civarından başlayın), rengi ve konumu (köşe, orta veya döşeli) ayarlayın.",
          "Orijinal dosyanızı temiz tutarken filigranlı kopyayı kaydetmek için Filigran Uygula ve İndir düğmesine tıklayın."
        ]
      },
      {
        h2: "Kullanım Senaryosuna Göre Filigran Ayarları",
        table: {
          headers: ["Kullanım Senaryosu", "Opaklık", "Konum", "Önerilen Metin"],
          rows: [
            ["Portfolyo / Blog Fotoğrafları", "%20–30", "Sağ alt (içeriden)", "© Markaniz.com"],
            ["Müşteri Taslakları", "%30–40", "Orta veya Döşeli", "TASLAK — BASILMAZ"],
            ["Emlak / İlan Görselleri", "%25–35", "Alt orta", "Ofis / Ajans Adı"],
            ["Dijital Ürün Önizlemeleri", "%35–45", "Çapraz / Döşeli", "YALNIZCA ÖNİZLEME"]
          ]
        }
      }
    ],
    faq: [
      ["Filigran eklemek orijinal fotoğraf dosyamı değiştirir mi?", "Hayır. Tarayıcınız yeni bir filigranlı görsel dışa aktarır ve orijinal dosyanızın üzerine asla yazmaz."],
      ["Filigran için beyaz mı yoksa siyah metin mi kullanmalıyım?", "%25–35 opaklıkta açık beyaz metin koyu veya karışık arka planlarda iyi çalışır; koyu metin ise parlak gökyüzü veya beyaz stüdyo fonlarında en iyi sonucu verir."],
      ["Bir PDF belgesine de filigran ekleyebilir miyim?", "Evet. Çok sayfalı PDF belgeleri için (Arapça ve Unicode metinler dahil) Quicktoolls PDF'ye Filigran Ekle aracını kullanabilirsiniz."],
      ["Fotoğraflarım bir sunucuya yükleniyor mu?", "Hayır. Her şey tarayıcınızda yerel olarak çizilir."]
    ],
    conclusion: "Yayınlamadan önce fotoğraflarınızı ve ürün görsellerinizi koruyun. Quicktoolls Görsel Filigran aracıyla saniyeler içinde temiz ve özel filigran ekleyin."
  },
  "embed-images-as-base64-data-uri-when-to-use": {
    title: "Görselden Base64 Data URI'ye: Ne Zaman Kullanılmalı?",
    meta: "HTML ve CSS için görselleri Base64 data URI'ye dönüştürmeyi, %33 boyut farkını ve satır içi gömmenin ne zaman faydalı olduğunu öğrenin.",
    intro: "Bir görseli Base64 data URI biçimine dönüştürmek, onu doğrudan bir HTML <img> etiketinin veya CSS background-image kuralının içine gömerek fazladan bir ağ isteğini ortadan kaldırır. Küçük arayüz simgelerinde sayfa çizimini hızlandırabilir; ancak büyük fotoğraflarda stil dosyasını şişirir ve önbelleklemeyi bozar. Doğru sınırı bilmek gerçek milisaniyeler kazandırır.",
    sections: [
      {
        h2: "Base64 Data URI Nasıl Çalışır?",
        p: [
          "Bir data URI, ham ikili görsel baytlarını data:image/png;base64,iVBORw0KGgo... gibi bir MIME türü önekiyle yazdırılabilir ASCII karakterlerine kodlar. Tarayıcı görsel baytlarını zaten HTML veya CSS yanıtının içinde aldığı için ikinci bir HTTP gidiş-dönüşü beklemeden anında ekrana çizer.",
          "Ödün verilen nokta şudur: Base64 kodlaması veri boyutunu yaklaşık %33 artırır (her 3 ikili bayt, 4 ASCII karakterine dönüşür) ve satır içi gömülü görseller HTML veya CSS dosyasından bağımsız olarak önbelleğe alınamaz."
        ]
      },
      {
        h2: "Ne Zaman Satır İçi Gömmeli, Ne Zaman Normal Görsel Sunmalı?",
        table: {
          headers: ["Varlık Türü", "Tipik Boyut", "Base64 Data URI Kullanılsın mı?", "Neden?"],
          rows: [
            ["Küçük arayüz simgeleri / madde işaretleri", "< 2 KB", "Evet (iyi seçim)", "Fazladan istek ek yükünü ortadan kaldırır"],
            ["Tek dosyalık HTML e-postalar / raporlar", "< 20 KB", "Evet", "Kırık bağlantı olmadan kendi kendine yeterlidir"],
            ["Hero banner ve fotoğraflar", "> 20 KB", "Hayır", "HTML/CSS'i şişirir ve tarayıcı önbelleğini bozar"],
            ["Vektör logolar", "Herhangi biri", "Satır içi <svg> tercih edin", "Base64 PNG'den daha küçük ve daha keskindir"]
          ]
        }
      },
      {
        h2: "Adım Adım: Hazır HTML ve CSS Kod Parçaları Oluşturma",
        steps: [
          "Quicktoolls Görselden Base64'e Dönüştürücü aracını açın ve simgenizi veya küçük görselinizi (10 MB'a kadar) bırakın.",
          "Otomatik olarak gösterilen orijinal dosya boyutu ile Base64 metin boyutunu karşılaştırın.",
          "Tam Data URI'yi, ham Base64 dizesini veya kopyalamaya hazır CSS background-image ve HTML <img> kod parçalarını kopyalayın.",
          "Mevcut bir Base64 dizesini mi incelemek istiyorsunuz? Alttaki Data URI → görsel paneline yapıştırarak çözümlenen dosyayı önizleyip indirebilirsiniz."
        ]
      }
    ],
    faq: [
      ["Base64 neden orijinal görsel dosyasından yaklaşık %33 daha büyüktür?", "Base64, her 3 baytlık (24 bit) ikili veriyi 4 ASCII karakteri (her biri 6 bit) olarak temsil eder; bu da gzip/Brotli öncesinde 4:3 (~%33,3) oranında boyut artışına yol açar."],
      ["Base64, HTML e-posta imzalarında çalışır mı?", "Bazı e-posta istemcileri (örneğin Gmail web) güvenlik gerekçesiyle data: URI'leri engeller. Hedef istemcide test edin veya herkese açık e-posta logolarını HTTPS üzerinden barındırın."],
      ["Bir Base64 data URI'yi tekrar PNG veya JPG'ye çevirebilir miyim?", "Evet. Herhangi bir data:image/...;base64,... dizesini Görselden Base64'e Dönüştürücü aracının alt paneline yapıştırıp doğru uzantıyla önizleyebilir ve indirebilirsiniz."],
      ["Görselim dönüştürülmek için sunucuya yükleniyor mu?", "Hayır. Dönüşüm tarayıcınızın yerel FileReader API'si ile yapılır."]
    ],
    conclusion: "Hızlı bir HTML veya CSS data URI'ye mi ihtiyacınız var ya da kodlanmış bir görseli mi incelemek istiyorsunuz? Quicktoolls Görselden Base64'e Dönüştürücü aracını tarayıcınızda yerel olarak kullanın."
  },
  "decode-and-inspect-jwt-tokens-safely": {
    title: "JWT Token'larını Güvenle Çözümleme ve İnceleme Rehberi",
    meta: "JSON Web Token başlıklarını, yüklerini ve exp/nbf/iat alanlarını tarayıcınızda yerel olarak çözümleyin—JWT güvenlik tuzaklarından kaçının.",
    intro: "Bir API aniden 401 Unauthorized döndürdüğünde JSON Web Token (JWT) içeriğini incelemek sorunu genellikle saniyeler içinde ortaya çıkarır: süresi dolmuş bir exp alanı, uyuşmayan aud hedefi veya eksik bir yetki kapsamı. JWT yükleri şifrelenmiş değil yalnızca Base64URL ile kodlanmış olduğundan, üretim gizli verilerini uzak sunuculara yapıştırmak yerine bunları her zaman tarayıcınızda yerel olarak çözümlemelisiniz.",
    sections: [
      {
        h2: "JSON Web Token Yapısı (Header.Payload.Signature)",
        p: [
          "Standart bir imzalı JWT (JWS), noktayla ayrılmış üç Base64URL kodlu bölümden oluşur: Header (alg ve typ bilgisini belirtir), Payload (iss, sub, aud, exp, nbf, iat gibi kayıtlı talepler ile özel alanları içerir) ve Signature (bütünlüğü kriptografik olarak doğrular).",
          "Şifrelenmiş bir token (JWE) ise noktayla ayrılmış beş bölüme sahiptir ve şifre çözme anahtarı olmadan okunamaz."
        ]
      },
      {
        h2: "Adım Adım: JWT'yi Yüklemeden Yerel Olarak İnceleme",
        steps: [
          "Quicktoolls JWT Çözücü aracını açın ve token'ınızı yapıştırın ('Bearer ' önekiyle veya öneksiz).",
          "Biçimlendirilmiş Header ve Payload JSON bloklarını inceleyin; gerektiğinde Başlığı Kopyala veya Yükü Kopyala seçeneklerini kullanın.",
          "Kayıtlı talepler tablosunu kontrol edin: exp, nbf ve iat zaman damgaları otomatik olarak okunabilir ISO 8601 UTC tarihlerine çevrilir ve süresi dolmuş ya da henüz aktif olmayan token'lar işaretlenir.",
          "İmzasız ve güvensiz bir token'a işaret eden kırmızı alg: 'none' uyarısına özellikle dikkat edin."
        ]
      },
      {
        h2: "Yaygın Kayıtlı JWT Taleplerinin Açıklaması",
        table: {
          headers: ["Talep (Claim)", "Anlamı", "Hata Ayıklama İpucu"],
          rows: [
            ["exp", "Son Kullanma Zamanı (Unix saniye)", "Geçerli UTC saatiyle karşılaştırın; saat kayması 401 hatasına yol açar"],
            ["nbf", "Başlangıç Zamanı (Unix saniye)", "Bu zaman damgası geçene kadar token geçersizdir"],
            ["iat", "Oluşturulma Zamanı (Unix saniye)", "Token yaşını ve yenileme zamanlamasını kontrol etmek için yararlıdır"],
            ["iss / aud", "Yayıncı / Hedef Kitle", "Kimlik doğrulama sağlayıcınız ve API kimliğinizle birebir eşleşmelidir"],
            ["sub", "Özne (Kullanıcı Kimliği)", "Kimliği doğrulanan kullanıcıyı veya servis hesabını tanımlar"]
          ]
        }
      },
      {
        h2: "Kritik Güvenlik Hatırlatması: Çözümleme Doğrulama Değildir",
        p: [
          "Herkes bir JWT başlığını ve yükünü çözümleyebilir—ve herkes imzasız bir yük uydurabilir. Tarayıcı taraflı bir çözücü yalnızca token'ın yapısal olarak okunabilir olduğunu gösterir. Sunucu tarafınız kriptografik imzayı mutlaka güvenilir gizli anahtarınız veya JWKS ortak anahtarıyla doğrulamalı ve alg: 'none' değerini açıkça reddetmelidir."
        ]
      }
    ],
    faq: [
      ["Quicktoolls JWT Çözücü'ye bir JWT yapıştırmak güvenli midir?", "Çözümleme %100 yerel olarak JavaScript içinde, sıfır ağ isteğiyle çalışır. Yine de iyi bir güvenlik alışkanlığı olarak herhangi bir web sitesinde canlı yönetici token'ları yerine test veya süresi dolmuş token'ları kullanın."],
      ["JWT'mde neden 3 yerine noktayla ayrılmış 5 bölüm var?", "5 bölümlü bir token, imzalı JWS yerine şifrelenmiş bir JWE (JSON Web Encryption) token'ıdır; yükü şifrelidir ve özel anahtar olmadan okunamaz."],
      ["exp neden milisaniye yerine saniye cinsinden gösterilir?", "RFC 7519 standardı NumericDate değerlerini (exp, nbf, iat) JavaScript milisaniyesi olarak değil, 1970-01-01T00:00:00Z'den itibaren geçen Unix saniyesi olarak tanımlar."],
      ["Bu araç HMAC veya RSA imzamı doğrulayabilir mi?", "Hayır. İmza doğrulaması gizli anahtarınızı veya JWKS uç noktanızı gerektirir ve arka uç kodunuzda ya da yerel test ortamınızda yapılmalıdır."]
    ],
    conclusion: "Token'ları üçüncü taraf sunuculara sızdırmadan kimlik doğrulama başlıklarında daha hızlı hata ayıklayın. Anında yerel inceleme için token'ınızı Quicktoolls JWT Çözücü'ye yapıştırın."
  },
  "javascript-regex-cheat-sheet-with-examples": {
    title: "Örneklerle JavaScript Regex Hızlı Başvuru Rehberi",
    meta: "E-posta, URL, yakalama grupları ve bayraklar (g, i, m, s, u) için pratik örneklerle JavaScript düzenli ifadelerinde ustalaşın.",
    intro: "Düzenli ifadeler (regex), 40 satırlık kırılgan metin parçalama kodunu tek bir temiz desene dönüştürebilir—ya da tek bir bayrak eksikse uç durumlarda sessizce bozulabilir. Bu pratik JavaScript regex başvuru rehberi, geliştiricilerin her gün gerçekten kullandığı desenleri ve canlı test ipuçlarını bir araya getirir.",
    sections: [
      {
        h2: "Temel JavaScript Regex Bayrakları",
        table: {
          headers: ["Bayrak", "Adı", "Neyi Değiştirir?"],
          rows: [
            ["g", "Global", "İlk eşleşmede durmak yerine tüm eşleşmeleri bulur"],
            ["i", "Büyük/küçük harf duyarsız", "A ve a harflerini aynı kabul eder"],
            ["m", "Çok satırlı (Multiline)", "^ ve $ tüm metin yerine her satırın başı ve sonuyla eşleşir"],
            ["s", "dotAll", ". karakterinin satır sonu karakterleriyle (\\n) de eşleşmesini sağlar"],
            ["u", "Unicode", "Tam Unicode özellik kaçışlarını (\\p{L}) ve emoji vekil çiftlerini etkinleştirir"]
          ]
        }
      },
      {
        h2: "Kopyalamaya Hazır 6 JavaScript Regex Deseni",
        steps: [
          "ISO Tarihi (YYYY-MM-DD): (?<year>\\d{4})-(?<month>0[1-9]|1[0-2])-(?<day>0[1-9]|[12]\\d|3[01]) — adlandırılmış yakalama grupları kullanır.",
          "URL Slug doğrulaması: ^[a-z0-9]+(?:-[a-z0-9]+)*$ — yalnızca küçük harfler, rakamlar ve tekli tireler içerdiğini garantiler.",
          "Hex Renk Kodu (#RGB veya #RRGGBB): ^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$.",
          "Tüm etiketleri (hashtag) çıkarma (u bayrağıyla Unicode uyumlu): #[\\p{L}\\p{N}_]+.",
          "Temel E-posta biçim kontrolü: ^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$ (tam RFC teslim doğrulamasını onay e-postasına bırakın).",
          "Yinelenen bitişik kelimeler: \\b(\\w+)\\s+\\1\\b (gi bayraklarıyla) — 've ve' gibi yazım hatalarını yakalar."
        ]
      },
      {
        h2: "Adım Adım: Yayına Almadan Önce Desenleri Güvenle Test Etme",
        p: [
          "Quicktoolls Regex Test Aracı'nı açın, deseninizi girin, ilgili bayrakları (g, i, m, s, u) seçin ve gerçekçi çok satırlı örnek metin yapıştırın. Eşleşmeler gerçek zamanlı vurgulanır; hem numaralı ($1, $2) hem de adlandırılmış yakalama grupları temiz bir tabloda listelenir, böylece üretim koduna aktarmadan önce tüm indeksleri doğrulayabilirsiniz."
        ]
      },
      {
        h2: "Yıkıcı Geri İzlemeden (ReDoS) Kaçınma",
        p: [
          "Güvenilmeyen kullanıcı girdilerinde (a+)+$ gibi belirsiz iç içe niceleyiciler asla kullanmayın—tek bir hatalı metin Node.js olay döngüsünü kilitleyebilir. [^\\s@]+ gibi açık karakter sınıflarını tercih edin ve desenlerinizi sınırlandırın."
        ]
      }
    ],
    faq: [
      ["g bayrağını kaldırdığımda regex neden yalnızca bir kez eşleşiyor?", "Global (g) bayrağı olmadan JavaScript'in RegExp.exec() yöntemi ilk eşleşmeden sonra durur; bu, JS kodundaki String.prototype.match() davranışıyla birebir aynıdır."],
      ["u (Unicode) bayrağını ne zaman açmalıyım?", "Latin dışındaki alfabeleri (Arapça, Hintçe, CJK), aksanlı harfleri veya emojileri eşleştirirken u bayrağını her zaman açın; u olmadan JavaScript 4 baytlık emojileri iki UTF-16 birimine böler."],
      ["Quicktoolls Regex Test Aracı tarayıcımla aynı motoru mu kullanır?", "Evet. Tarayıcınızın yerel JavaScript RegExp motorunu kullanır; bu sayede söz dizimi ve adlandırılmış yakalama grupları gerçek JS davranışıyla örtüşür."],
      ["Test metinlerim bir sunucuya gönderiliyor mu?", "Hayır. Tüm işlemler tarayıcınızda yerel olarak çalışır."]
    ],
    conclusion: "Kodu göndermeden önce her yakalama grubunu ve uç durumu doğrulayın. Desenlerinizi Quicktoolls Regex Test Aracı'nda canlı olarak test edin."
  },
  "unix-timestamp-seconds-vs-milliseconds-guide": {
    title: "Unix Zaman Damgası: Saniye ve Milisaniye Farkı Rehberi",
    meta: "10 haneli Unix saniye ile 13 haneli JavaScript milisaniye farkını, UTC ve ISO 8601 dönüşümlerini anlayarak 1970 tarih hatalarını çözün.",
    intro: "Uygulamanız bir kullanıcının kayıt tarihini 20 Ocak 1970—ya da 56.942 yılı—olarak gösterdiyse klasik Unix zaman damgası birim uyuşmazlığıyla karşılaşmışsınız demektir. Saniye (10 hane) ve milisaniye (13 hane) JSON kayıtlarında birbirine çok benzer, ancak bunları karıştırmak süre sonu kontrollerini, analiz grafiklerini ve JWT'leri bozar.",
    sections: [
      {
        h2: "Popüler Diller ve API'lerde Saniye ve Milisaniye Kullanımı",
        table: {
          headers: ["Platform / Standart", "Varsayılan Birim", "Örnek (2026-11-30T12:00:00Z)", "Hane Sayısı"],
          rows: [
            ["JavaScript (Date.now())", "Milisaniye", "1796040000000", "13 hane"],
            ["Java / Kotlin (System.currentTimeMillis)", "Milisaniye", "1796040000000", "13 hane"],
            ["Python (time.time()) / PHP / Go", "Saniye", "1796040000", "10 hane"],
            ["JWT (exp, iat, nbf) ve Stripe API", "Saniye", "1796040000", "10 hane"],
            ["PostgreSQL / MySQL UNIX_TIMESTAMP()", "Saniye", "1796040000", "10 hane"]
          ]
        }
      },
      {
        h2: "new Date() İçine Saniye Vermek Neden Ocak 1970 Gösterir?",
        p: [
          "JavaScript'in new Date(değer) yapıcısı milisaniye bekler. 1796040000 gibi 10 haneli bir Unix zaman damgasını doğrudan new Date(1796040000) şeklinde verirseniz JavaScript bunu 1,79 milyar milisaniye (1 Ocak 1970'ten yaklaşık 20,7 gün sonrası) olarak yorumlar. 1000 ile çarpmak sorunu anında çözer: new Date(ts * 1000)."
        ]
      },
      {
        h2: "Adım Adım: Herhangi Bir Epoch veya ISO Tarihini Dönüştürme",
        steps: [
          "Quicktoolls Unix Zaman Damgası Dönüştürücü aracını açın ve 10 haneli, 13 haneli, negatif (1970 öncesi) veya ISO 8601 tarih dizesini yapıştırın.",
          "Birim ayarını Otomatik algıla olarak bırakın ya da özellikle Saniye veya Milisaniye seçin (1970'e yakın tarihlerde oldukça yararlıdır).",
          "Kesin Unix saniye, Unix milisaniye, ISO 8601 (UTC), UTC saati, yerel saat ve görece zaman sonuçlarını aynı anda okuyun.",
          "Güncel epoch değerini almak için Şu anki zamanı kullan düğmesine veya hata raporuna yapıştırmak için Tümünü Kopyala seçeneğine tıklayın."
        ]
      }
    ],
    faq: [
      ["Negatif Unix zaman damgası nedir?", "Negatif bir Unix zaman damgası, 1 Ocak 1970 UTC öncesindeki bir tarihi temsil eder—örneğin -86400 saniye, 31 Aralık 1969 00:00:00 UTC'dir."],
      ["Unix zaman damgaları saat dilimlerinden veya yaz saati uygulamasından etkilenir mi?", "Hayır. Bir Unix epoch zaman damgası her zaman UTC olarak sayılır. Saat dilimleri yalnızca bu zaman damgasını insan için biçimlendirirken devreye girer."],
      ["2038 Yılı sorunu nedir?", "İşaretli 32-bit tam sayılar 2.147.483.647 değerinde (19 Ocak 2038 UTC) taşar. Modern 64-bit sistemler ve JavaScript IEEE-754 sayıları 2038'in binlerce yıl ötesindeki tarihleri güvenle işler."],
      ["Quicktoolls zaman damgalarını yerel olarak mı dönüştürür?", "Evet. Tüm tarih çözümleme ve saat dilimi biçimlendirmeleri tarayıcınızda yerel olarak çalışır."]
    ],
    conclusion: "Geçici konsol kodları yazmadan herhangi bir epoch değerini saniye, milisaniye, UTC ve yerel saat olarak inceleyin—Quicktoolls Unix Zaman Damgası Dönüştürücü aracını açın."
  },
  "how-to-format-sql-queries-for-readability": {
    title: "Temiz Kod İncelemeleri İçin SQL Sorgusu Biçimlendirme",
    meta: "Karmaşık tek satırlık SQL sorgularını okunaklı, girintili bloklara dönüştürün—metinleri, yorumları ve operatörleri yerel olarak koruyun.",
    intro: "Bir ORM kaydından veya analiz panosundan kopyalanan 600 karakterlik tek satırlık bir SQL sorgusunda hata ayıklamak neredeyse imkânsızdır—yanlış yerleştirilmiş bir OR veya hatalı bir JOIN koşulu gelir rakamlarınızı sessizce ikiye katlayabilir. SQL'i tutarlı biçimde düzenlemek, hata ayıklama ve kod incelemeleri sırasında mantık hatalarını anında görünür kılar.",
    sections: [
      {
        h2: "Kıdemli Mühendislerin Vazgeçemediği 5 SQL Biçimlendirme Alışkanlığı",
        steps: [
          "SQL anahtar kelimelerini (SELECT, FROM, LEFT JOIN, WHERE, GROUP BY, ORDER BY) büyük harfle yazarken tablo ve sütun adlarını küçük harf veya snake_case tutun.",
          "Her ana ifadeyi (SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT) kendi yeni satırında başlatın.",
          "Filtre mantığının tek bakışta okunabilmesi için mantıksal devamları (AND, OR, ON) WHERE ve JOIN altında bir düzey girintileyin.",
          "Anlamlı tablo takma adları kullanın (users için u, orders için o—asla anlamsız a, b, c değil) ve çoklu tablo birleştirmelerinde sütun adlarını tablo önekiyle belirtin.",
          "Metin sabitlerine ve yorumlara dokunmayın—ham SQL üzerinde asla körlemesine bul-değiştir çalıştırmayın."
        ]
      },
      {
        h2: "Önce ve Sonra: Biçimlendirme Hataları Nasıl Yakalar?",
        table: {
          headers: ["Biçimlendirilmemiş Kayıt Sorgusu", "Okunaklı Biçimlendirilmiş Yapı"],
          rows: [
            ["OR etrafındaki eksik parantezleri fark etmek zordur", "Her AND/OR kendi satırında girintili durur"],
            ["JOIN koşulları satır ortasında kaybolur", "LEFT JOIN ve ON açıkça hizalanır"],
            ["Kod inceleme farkları tüm sorguyu değişmiş gösterir", "Satır bazlı farklar yalnızca düzenlenen filtreyi vurgular"]
          ]
        }
      },
      {
        h2: "Adım Adım: SQL Sorgularını Gizlilikle Biçimlendirme",
        p: [
          "Quicktoolls SQL Biçimlendirici aracını açın, uygulama kayıtlarından veya psql'den aldığınız sorguyu yapıştırın ve SQL'i Biçimlendir düğmesine tıklayın. Sözcüksel çözümleyici tabanlı biçimlendirici tırnak içi metinleri ('a = b'), -- satır yorumlarını, /* blok yorumlarını */ ve çok karakterli operatörleri (!=, <>, <=, >=, ::) bozmadan korur; ardından sonucu Kopyala veya .sql dosyası olarak İndir seçeneklerini sunar—üstelik tamamı yerel çalıştığı için şema adlarınız cihazınızdan dışarı çıkmaz."
        ]
      }
    ],
    faq: [
      ["SQL biçimlendirici tek tırnak içindeki metinleri bozar mı?", "Hayır. Metin sabitlerini, çift tırnaklı tanımlayıcıları, köşeli parantezli adları ve SQL yorumlarını ayrı ayrı ayrıştırdığı için içerikleri bozulmadan kalır."],
      ["PostgreSQL :: tür dönüşümlerini veya != operatörlerini bozar mı?", "Hayır. !=, <>, <=, >=, :=, => ve :: dahil çok karakterli operatörler temiz şekilde korunur."],
      ["Veritabanı sorgum bir sunucuya yükleniyor mu?", "Hayır. Biçimlendirme tarayıcınızda yerel olarak gerçekleşir; özel tablo adları ve kimlik bilgileri asla iletilmez."],
      ["Sorguyu kendi veritabanı şemama göre doğrular mı?", "SQL söz dizimini okunabilirlik için biçimlendirir; şema ve performans doğrulaması için sorgularınızı mutlaka test veritabanınızda EXPLAIN ile çalıştırın."]
    ],
    conclusion: "Bir sonraki sorgunuzu okumayı, hata ayıklamayı ve incelemeyi kolaylaştırın. Anında yerel biçimlendirme için herhangi bir ham sorguyu Quicktoolls SQL Biçimlendirici'ye yapıştırın."
  },
  "minify-css-and-html-for-faster-page-loads": {
    title: "Daha Hızlı Sayfalar İçin CSS ve HTML Küçültme Rehberi",
    meta: "Core Web Vitals skorlarını artırmak için calc(), .card :hover, <script> ve satır içi boşlukları koruyarak CSS ve HTML boyutunu güvenle küçültün.",
    intro: "Oluşturmayı engelleyen her kilobayt CSS, özellikle mobil ağlarda İlk İçerikli Boyama (FCP) ve En Büyük İçerikli Boyama (LCP) sürelerini geciktirir. CSS ve HTML küçültme (minification) işlemi yorumları, girintileri ve gereksiz noktalı virgülleri kaldırarak daha gzip veya Brotli sıkıştırması başlamadan ham dosya boyutunu genellikle %15–35 azaltır.",
    sections: [
      {
        h2: "Güvenli CSS ve HTML Küçültme Neleri Kaldırır, Neleri Korur?",
        table: {
          headers: ["Kod Öğesi", "Küçültme Sırasındaki İşlem", "Neden Önemlidir?"],
          rows: [
            ["/* CSS yorumları */ ve <!-- HTML yorumları -->", "Kaldırılır (<!--[if]> korunur)", "Çalışma zamanına etkisi sıfırdır; saf bayt tasarrufu sağlar"],
            ["CSS bildirimlerindeki { } ; , çevresi boşluklar", "Kaldırılır", "Basamaklamayı (cascade) değiştirmeden kompakt çıktı üretir"],
            ["Seçicilerde : öncesi boşluk (.card :hover)", "Korunur!", "Silinirse alt öğe seçicisi .card:hover hâline gelerek bozulur"],
            ["calc(100% - 20px) içindeki boşluklar", "Korunur!", "CSS calc() işlevi + ve - çevresinde boşluk zorunlu kılar"],
            ["<script>, <style>, <pre>, <textarea>", "Aynen korunur", "JS söz diziminin veya kod bloklarının bozulmasını önler"],
            ["<b>Merhaba</b> <i>dünya</i> arası boşluk", "Tek boşluk olarak korunur", "Kelimelerin Merhabadünya şeklinde birleşmesini engeller"]
          ]
        }
      },
      {
        h2: "Adım Adım: Stil Dosyalarını ve HTML Kodunu Yerel Olarak Küçültme",
        steps: [
          "Quicktoolls CSS Küçültücü (stil dosyaları için) veya HTML Küçültücü (işaretleme kodları için) aracını açın.",
          "Kaynak kodunuzu yapıştırın ve CSS'yi Küçült veya HTML'yi Küçült düğmesine tıklayın.",
          "Durum çubuğunda kesin bayt tasarrufunu (önce → sonra ve azalma yüzdesi) kontrol edin.",
          "Küçültülmüş .css veya .html dosyasını kaydetmek için Sonucu Kopyala veya İndir düğmesine tıklayın."
        ]
      },
      {
        h2: "Sunucunuz Brotli veya Gzip Kullanıyorsa Yine de Küçültme Gerekir mi?",
        p: [
          "Evet. Brotli ve Gzip tekrarlanan boşlukları iyi sıkıştırsa da önce küçültme yapmak aktarılan baytlarda ek %5–15 azalma sağlar ve daha düşük güçlü mobil işlemcilerde tarayıcı ayrıştırma süresini kısaltır."
        ]
      }
    ],
    faq: [
      ["Quicktoolls CSS Küçültücü, --x: ; gibi CSS özel özellik boşluk anahtarlarını bozar mı?", "Hayır. Durum makinesi tabanlı küçültücü : ile ; arasındaki boşluk anahtarlarını, tırnaklı metinleri ve url(...) değerlerini korur."],
      ["HTML Küçültücü, <script> etiketleri içindeki satır içi JavaScript kodunu bozar mı?", "Hayır. Ham metin etiketleri (<script>, <style>, <pre>, <code> ve <textarea>) birebir korunur."],
      ["Küçültülmüş dosyaları daha sonra doğrudan düzenlemeli miyim?", "Hayır. Okunabilir biçimlendirilmiş kaynak dosyalarınızı her zaman Git'te tutun ve küçültülmüş çıktıyı yalnızca dağıtım ürünü olarak değerlendirin."],
      ["Stil dosyalarım veya şablonlarım sunucuya yükleniyor mu?", "Hayır. Her iki küçültücü de tarayıcınızda tamamen çevrimdışı çalışır."]
    ],
    conclusion: "Stil dosyalarınızdaki ve HTML kodunuzdaki gereksiz baytları güvenle temizleyin. Quicktoolls CSS Küçültücü ve HTML Küçültücü araçlarını doğrudan tarayıcınızda deneyin."
  },
  "base64-encoding-explained-for-developers": {
    title: "Base64 Kodlama Rehberi: UTF-8, URL-Safe ve Kullanım Alanları",
    meta: "Base64 kodlamanın nasıl çalıştığını, JWT ve URL'ler için Standart ve Base64URL farkını, UTF-8 desteğini ve neden şifreleme olmadığını öğrenin.",
    intro: "Base64 web geliştirmede her yerde karşımıza çıkar: HTTP Basic Auth başlıkları, JWT bölümleri, Kubernetes Secrets, e-posta ekleri (MIME) ve satır içi data URI'ler. Buna rağmen Base64—özellikle Unicode metinler ve güvenlik konusunda—en çok yanlış anlaşılan kodlamalardan biridir.",
    sections: [
      {
        h2: "Base64 Gerçekte Ne Yapar (ve Neden Şifreleme DEĞİLDİR)?",
        p: [
          "Base64, ikili verilerin JSON, HTTP başlıkları ve SMTP e-postası gibi yalnızca metin tabanlı protokollerden bozulmadan geçebilmesi için ham baytları 64 güvenli yazdırılabilir ASCII karakterine (A–Z, a–z, 0–9, +, / ve dolgu için =) dönüştürür.",
          "Base64 hiçbir gizlilik sağlamaz: herkes herhangi bir anahtar olmadan anında geri çözebilir. Parolaları veya API anahtarlarını 'gizlemek' için asla Base64'e güvenmeyin."
        ]
      },
      {
        h2: "Standart Base64 ve Base64URL Karşılaştırması",
        table: {
          headers: ["Varyant", "62. ve 63. Karakterler", "Dolgu (=)", "Nerede Kullanılır?"],
          rows: [
            ["Standart Base64 (RFC 4648 §4)", "+ ve /", "Genellikle zorunlu", "HTTP Basic Auth, MIME e-posta, Data URI, K8s Secrets"],
            ["Base64URL (RFC 4648 §5)", "- ve _", "Çoğunlukla atlanır", "JWT başlık ve yükleri, OAuth PKCE, URL sorgu parametreleri"]
          ]
        }
      },
      {
        h2: "JavaScript btoa() Fonksiyonu Emojilerde ve Türkçe/Arapça Metinlerde Neden Hata Verir?",
        p: [
          "Tarayıcıdaki btoa() yalnızca Latin-1 (0–255) karakterlerini kabul eder; emojiler, Türkçe özel karakterlerin bir kısmı, Arapça, Hintçe veya CJK metinlerde InvalidCharacterError fırlatır. Doğru kodlama önce TextEncoder ile metni UTF-8 baytlarına çevirir—Quicktoolls Base64 Kodla ve Çöz aracı bunu otomatik olarak halleder."
        ]
      },
      {
        h2: "Adım Adım: UTF-8 ve Base64URL'yi Yerel Olarak Kodlama veya Çözme",
        steps: [
          "Quicktoolls Base64 Kodla ve Çöz aracını açın ve Standart Base64 veya URL güvenli Base64 seçeneğini belirleyin.",
          "Kodla paneline UTF-8 metin (Latin dışı alfabeler veya JSON dahil) yazın/yapıştırın ya da Çöz paneline Base64 dizesi yapıştırın.",
          "Canlı çıktıyı kopyalayın—veya bozuk karakterler ile geçersiz UTF-8 bayt dizilerini anında yakalayın."
        ]
      }
    ],
    faq: [
      ["Base64 metnimi küçültür veya sıkıştırır mı?", "Hayır. Her 3 ikili bayt 4 ASCII karakterine dönüştüğü için Base64 veriyi yaklaşık %33 büyütür."],
      ["Bazı Base64 dizeleri neden = veya == ile biter?", "Girdi bayt uzunluğu 3'ün katı olmadığında son 4 karakterlik bloğu tamamlamak için = dolgu karakteri eklenir. Base64URL çoğunlukla bu dolguyu kullanmaz."],
      ["Base64 parola saklamak için güvenli midir?", "Asla. Parolalar Base64 ile kodlanmamalı, yavaş ve tuzlanmış bir özetleme algoritmasıyla (Argon2id, bcrypt veya scrypt) saklanmalıdır."],
      ["Quicktoolls Base64 dizelerimi bir sunucuya gönderiyor mu?", "Hayır. Kodlama ve çözme işlemleri %100 yerel olarak tarayıcınızda çalışır."]
    ],
    conclusion: "Quicktoolls Base64 Kodla ve Çöz aracıyla sunucuya hiçbir veri yüklemeden UTF-8 metinlerini kodlayın veya Base64 ve Base64URL dizelerini temizce çözümleyin."
  },
  "seo-url-slug-best-practices-guide": {
    title: "SEO URL Slug Rehberi: Sıralama Kazandıran Temiz Bağlantılar",
    meta: "Temiz ve okunaklı URL slug'ları yazmayı öğrenin—tire ve alt çizgi farkı, uzunluk sınırları, gereksiz kelimeler ve karakter dönüşümü.",
    intro: "Temiz bir URL slug'ı hem okuyuculara hem de Google'a daha tıklamadan sayfanın ne hakkında olduğunu anlatır. Büyük harflerle, rastgele kimliklerle, alt çizgilerle veya 18 kelimelik başlıklarla dolu karmaşık bağlantılar arama sonuçlarında güvensiz görünür ve paylaşıldığında kolayca bozulur. Birkaç basit kurala uymak her sayfayı daha düzenli kılar.",
    sections: [
      {
        h2: "Yüksek Performanslı SEO URL Slug'ları İçin 7 Kural",
        steps: [
          "Alt çizgi (_) yerine tire (-) kullanın: Google, arama motorlarının kelimeleri temizce ayırabilmesi için kelime ayırıcı olarak açıkça tire önerir.",
          "Yalnızca küçük harf ve rakam kullanın: Linux tabanlı web sunucuları büyük/küçük harfe duyarlıdır ve karışık harfli URL'ler yinelenen içerik sorunlarına yol açar.",
          "Slug'ları kısa tutun (3–6 açıklayıcı kelime, yaklaşık 60 karakterin altında) ki arama sonuçlarında kesilmeden tam görünsünler.",
          "Sayfanın ana konusunu doğal biçimde ekleyin—asla anahtar kelime yığmayın.",
          "Anlamı bozmayan gereksiz dolgu kelimelerini ('bir', 've', 'ile', 'için') çıkarın, ancak doğal okunabilirliği koruyun.",
          "Paylaşıldığında %C3%A9 gibi çirkin dizelere dönüşmemesi için aksanlı ve özel harfleri (ğ → g, ş → s, é → e, ß → ss) ASCII uyumlu harflere dönüştürün.",
          "Kalıcı içeriklerin URL'lerine yıl eklemekten kaçının (/seo-url-slug-rehberi-2026/ yerine /seo-url-slug-rehberi/) ki 301 yönlendirmesi yapmadan içeriği güncelleyebilin."
        ]
      },
      {
        h2: "İyi ve Kötü URL Slug Örnekleri",
        table: {
          headers: ["Makale Başlığı", "Zayıf Slug", "Temiz SEO Slug"],
          rows: [
            ["Sitenizi Hızlandırmanın 10 Yolu", "/10_Ways_To_Speed_Up_Your_Site_2026/", "/sitenizi-hizlandirma-yollari/"],
            ["Café & Straße Rehberi", "/caf%C3%A9-%26-stra%C3%9Fe/", "/cafe-strasse-rehberi/"],
            ["Aylık Kredi Taksiti Nasıl Hesaplanır", "/post?id=4821", "/aylik-kredi-taksiti-hesaplama/"]
          ]
        }
      },
      {
        h2: "Adım Adım: Temiz Slug'ları Otomatik Oluşturma",
        p: [
          "Quicktoolls URL Slug Oluşturucu aracını açın, başlığınızı yapıştırın; isteğe bağlı olarak Yaygın dolgu kelimelerini kaldır ve Yalnızca ASCII (aksanları dönüştür) seçeneklerini işaretleyin, gerekirse maksimum uzunluk belirleyin (kelimeleri ortadan bölmeden tam kelime sınırında keser) ve Slug'ı Kopyala düğmesine tıklayın."
        ]
      }
    ],
    faq: [
      ["Google'da zaten sıralama alan mevcut URL slug'larını değiştirmeli miyim?", "Gerekmedikçe canlı ve sıralama alan URL'leri değiştirmekten kaçının. Bir slug'ı mutlaka değiştirmeniz gerekiyorsa eski URL'den yenisine kalıcı 301 yönlendirmesi ekleyin."],
      ["SEO açısından tire gerçekten alt çizgiden daha mı iyidir?", "Evet. Google'ın URL yapısı belgeleri kelimeleri ayırmak için alt çizgi (_) yerine tire (-) kullanılmasını özel olarak tavsiye eder."],
      ["Her URL'den dolgu kelimelerini çıkarmalı mıyım?", "Yalnızca slug netliğini koruyorsa. 'en-iyi-kahve-ogutuculeri' gibi ifadeleri sadeleştirmek yararlıdır; ancak 'yazdirmadan-pdf-imzalama' ifadesinden olumsuzluk anlamını çıkarmak anlamı tamamen bozar."],
      ["URL Slug Oluşturucu İngilizce dışındaki başlıkları destekler mi?", "Evet. Unicode slug'ları yerleşik olarak destekler (Arapça ve Devanagari dahil) ve ß, ø, æ, ł gibi Avrupa karakterleri için isteğe bağlı ASCII dönüşümü sunar."]
    ],
    conclusion: "Quicktoolls URL Slug Oluşturucu ile herhangi bir başlığı bir saniye içinde temiz ve arama dostu kalıcı bağlantıya dönüştürün."
  },
  "compare-two-text-files-find-differences": {
    title: "İki Metni Çevrimiçi Karşılaştırma ve Farkları Bulma",
    meta: "Sözleşme, makale veya yapılandırma dosyasının iki sürümünü satır satır karşılaştırın—eklemeleri ve silmeleri tarayıcınızda gizlilikle görün.",
    intro: "Bir müşteri 'ufak düzeltmeler' yaptığı bir sözleşmeyi geri gönderdiğinde veya bir ekip arkadaşınız değişiklik takibi açmadan bir yapılandırma dosyasını güncellediğinde, iki sürümü gözle yan yana taramak neredeyse her zaman kritik bir rakam veya kelime değişikliğini gözden kaçırır. Tarayıcı tabanlı bir fark denetleyici her ekleme ve silmeyi anında vurgular.",
    sections: [
      {
        h2: "Satır Satır Metin Karşılaştırması Sizi Ne Zaman Kurtarır?",
        p: [
          "Hukuki ve serbest çalışma taslakları: karşı tarafın ödeme koşullarını, sorumluluk sınırlarını veya teslim tarihlerini sessizce değiştirmediğini doğrulayın.",
          "İçerik düzenleme ve çeviriler: bir editörün 1. taslak ile 2. taslak arasında tam olarak neleri sadeleştirdiğini görün.",
          "Yapılandırma ve .env dosyaları: gizli anahtarları bulut karşılaştırma sitelerine sızdırmadan test ve üretim ortamı .env veya JSON ayarlarını yerel olarak karşılaştırın."
        ]
      },
      {
        h2: "Adım Adım: Gizli Metin Karşılaştırması Yapma",
        steps: [
          "Quicktoolls Metin Farkı Karşılaştırıcı aracını açın; özgün belgeyi Orijinal metin alanına, güncellenen sürümü Değiştirilen metin alanına yapıştırın.",
          "İhtiyacınıza göre yardımcı seçenekleri açın: Büyük/küçük harfi yoksay, Fazla boşlukları yoksay (girintiler değiştiğinde idealdir) veya uzun dosyalar için Yalnızca değişen satırları göster.",
          "Kesin satır numaraları ve özet sayımla birlikte renk kodlu eklemeleri (+) ve silmeleri (−) görmek için Metinleri Karşılaştır düğmesine tıklayın."
        ]
      },
      {
        h2: "Doğru Karşılaştırma Seçeneklerini Belirleme",
        table: {
          headers: ["Senaryo", "Harf Boyutunu Yoksay", "Fazla Boşlukları Yoksay", "Yalnızca Değişiklikler"],
          rows: [
            ["Sözleşme / hukuki inceleme", "Kapalı", "Kapalı", "Açık (uzun belgelerde)"],
            ["Kod veya JSON yapılandırması", "Kapalı", "İsteğe bağlı", "Açık"],
            ["Blog yazısı / makale düzenleme", "İsteğe bağlı", "Açık", "Kapalı (bağlamı koru)"]
          ]
        }
      }
    ],
    faq: [
      ["Özel sözleşmelerim veya yapılandırma dosyalarım karşılaştırma için sunucuya yükleniyor mu?", "Hayır. Karşılaştırma algoritması sıfır ağ isteğiyle tamamen tarayıcı sekmenizde çalışır."],
      ["İki büyük çok sayfalı belgeyi karşılaştırabilir miyim?", "Evet. Değişmeyen bölümleri kaydırmadan doğrudan düzenlenen paragraflara odaklanmak için Yalnızca değişen satırları göster seçeneğini etkinleştirin."],
      ["Yalnızca tek bir kelime değiştiği hâlde neden her satır değişmiş göründü?", "Bir sürümde satır sonu boşlukları veya farklı girintiler olup olmadığını kontrol edin—Fazla boşlukları yoksay seçeneğini açmak yalnızca boşluk kaynaklı gürültüyü temizler."],
      ["Karşılaştırmadan önce karmaşık metni temizleyebilir miyim?", "Evet. Taslaklardan biri PDF'den kopyalandıysa önce ikisini de Quicktoolls Metin Temizleyici aracından geçirin."]
    ],
    conclusion: "Bir daha hiçbir gizli değişikliği gözden kaçırmayın. Saniyeler içinde her farkı gizlilikle vurgulamak için iki sürümü Quicktoolls Metin Farkı Karşılaştırıcı'ya yapıştırın."
  },
  "clean-up-text-copied-from-pdf-or-word": {
    title: "PDF veya Word'den Kopyalanan Metinleri Temizleme Rehberi",
    meta: "PDF, e-posta veya Word'den metin kopyalarken oluşan bozuk satır sonlarını, çift boşlukları, kıvrımlı tırnakları ve HTML etiketlerini düzeltin.",
    intro: "Bir PDF'den paragraf kopyalamak neredeyse her zaman geride dağınık bir metin bırakır: her cümlenin ortasında kırılmış satırlar, çift boşluklar, tutarsız akıllı tırnaklar ve gereksiz boş satırlar. Bunları Backspace tuşuyla elle düzeltmek saatler alırken özel bir metin temizleyici tüm sayfayı tek tıkla toparlar.",
    sections: [
      {
        h2: "PDF'den Kopyala-Yapıştır Neden Her Satırı Böler?",
        p: [
          "Akışkan paragraflar saklayan Word veya HTML belgelerinin aksine PDF dosyaları her metin satırını sayfa üzerinde sabit X/Y koordinatlarına yerleştirir. Bir PDF görüntüleyiciden metin kopyaladığınızda her görsel satırın sonuna sabit bir satır sonu eklenir ve tek bir paragraf 12 parçaya bölünür."
        ]
      },
      {
        h2: "Yaygın Kopyala-Yapıştır Sorunları ve Çözümleri",
        table: {
          headers: ["Sorun", "Nereden Kaynaklanır?", "Quicktoolls Metin Temizleyici Seçeneği"],
          rows: [
            ["Cümle ortasında bölünmüş satırlar", "PDF görüntüleyiciler ve düz metin e-postalar", "Bölünmüş satırları birleştir"],
            ["Çift veya üçlü boşluklar", "İki yana yaslı PDF sütunları ve OCR", "Tekrarlayan boşlukları tekilleştir + Satırları kırp"],
            ["Kodu/CSV'yi bozan kıvrımlı tırnaklar (“ ” ‘ ’)", "Microsoft Word ve Google Docs", "Kıvrımlı tırnakları düzleştir"],
            ["Artık <span> veya <p> etiketleri", "Web sayfaları ve zengin metin düzenleyiciler", "HTML etiketlerini temizle"]
          ]
        }
      },
      {
        h2: "Adım Adım: Dağınık Metni Saniyeler İçinde Temizleme",
        steps: [
          "Quicktoolls Metin Temizleyici aracını açın ve dağınık metninizi üst kutuya yapıştırın.",
          "İhtiyacınız olan temizleme kurallarını açın (Satırları kırp ve Tekrarlayan boşlukları tekilleştir varsayılan olarak açıktır; PDF metni için Bölünmüş satırları birleştir veya kod için Kıvrımlı tırnakları düzleştir seçeneğini ekleyin).",
          "Çıktı kutusunda canlı güncellenen temizlenmiş metni kontrol edin ve Kopyala düğmesine tıklayın."
        ]
      }
    ],
    faq: [
      ["Bölünmüş satırları birleştir seçeneği ayrı paragrafları birbirine karıştırır mı?", "Paragraflar arasındaki boş satırlar paragraf sınırı olarak korunur; yalnızca bir paragraf içindeki tekil satır kırılmaları akıcı cümlelere dönüştürülür."],
      ["Kıvrımlı tırnaklar JSON, SQL veya CSV'de neden hata verir?", "Programlama dilleri ve ayrıştırıcılar Word'ün eklediği tipografik tırnakları (“ ve ”) değil, düz ASCII tırnaklarını (\" ve ') bekler."],
      ["Yinelenen satırları silebilir veya bir listeyi sıralayabilir miyim?", "Evet. Alfabetik sıralamak, yinelenenleri kaldırmak veya ön/son ek eklemek için Quicktoolls Satır Araçları'nı açabilirsiniz."],
      ["Yapıştırdığım metin saklanıyor veya sunucuya yükleniyor mu?", "Hayır. Temizleme işlemi tarayıcınızda JavaScript ile yerel olarak çalışır."]
    ],
    conclusion: "Bozuk PDF satır kırılmalarını elle düzeltmekle uğraşmayın. Metninizi Quicktoolls Metin Temizleyici'ye yapıştırın ve saniyeler içinde tertemiz kopyalayın."
  },
  "how-compound-interest-works-with-examples": {
    title: "Bileşik Faiz Nasıl Çalışır? Formül, Örnekler ve Tablo",
    meta: "Gerçek örnekler, aylık ve yıllık bileşik getiri farkı ve ücretsiz hesaplayıcıyla bileşik faizin birikimleri nasıl büyüttüğünü görün.",
    intro: "Bileşik faiz, yalnızca ilk yatırdığınız anapara üzerinden değil, daha önce kazandığınız faiz üzerinden de faiz elde etmenizdir. 5, 10 veya 30 yıl içinde—ister yüksek getirili bir mevduat hesabında ister emeklilik fonunda ya da endeks fonunda olsun—bu kartopu etkisi düzenli aylık katkıları ciddi bir birikime dönüştürür.",
    sections: [
      {
        h2: "Bileşik Faiz Formülünün Basit Açıklaması",
        p: [
          "Düzenli ek katkı olmadan tek seferlik bir yatırım için formül A = P × (1 + r / n)^(n × t) şeklindedir: burada P başlangıç anaparası, r ondalık cinsinden yıllık faiz oranı (ör. %7 için 0,07), n faizin yılda kaç kez bileşikleştiği (aylık için 12, yıllık için 1) ve t yıl sayısıdır.",
          "Buna düzenli aylık katkı eklediğinizde her yeni yatırım kendi takvimiyle bileşik getiri üretmeye başlar—bu yüzden yatırıma yalnızca 5 yıl erken başlamak bile devasa bir fark yaratır."
        ]
      },
      {
        h2: "Gerçek Örnek: $5.000 Başlangıç + Aylık $250 Katkı, Yıllık %7 Getiri (Aylık Bileşik)",
        table: {
          headers: ["Süre", "Toplam Yatırılan", "Kazanılan Faiz", "Dönem Sonu Bakiye"],
          rows: [
            ["5 yıl", "$20.000", "$4.987", "$24.987"],
            ["10 yıl", "$35.000", "$18.319", "$53.319"],
            ["20 yıl", "$65.000", "$85.427", "$150.427"],
            ["30 yıl", "$95.000", "$250.552", "$345.552"]
          ]
        }
      },
      {
        h2: "Adım Adım: Kendi Birikim veya Yatırım Planınızı Modelleme",
        steps: [
          "Quicktoolls Bileşik Faiz Hesaplayıcı aracını açın ve Başlangıç tutarı ile Aylık katkı değerlerinizi girin.",
          "Beklenen Yıllık faiz oranını (%) ve yıl cinsinden Süreyi yazın.",
          "Kesin toplamları karşılaştırmak ve tutarın ne kadarının kendi katkınızdan, ne kadarının bileşik büyümeden geldiğini görmek için Bileşikleşme sıklığını (Aylık, Üç Aylık, Günlük veya Yıllık) seçin."
        ]
      }
    ],
    faq: [
      ["Aylık ve yıllık bileşik faiz arasında ne kadar fark olur?", "$10.000 üzerinde 20 yıl boyunca %7 oranla yıllık bileşik getiri $38.697'ye ulaşırken aylık bileşik getiri $40.387'ye çıkar—daha sık bileşikleşme sayesinde $1.690 ek kazanç sağlar."],
      ["72 Kuralı nedir?", "Paranızın ikiye katlanmasının yaklaşık kaç yıl süreceğini tahmin etmek için 72'yi yıllık faiz oranına bölün—%7 getiriyle paranız kabaca 10,3 yılda bir ikiye katlanır."],
      ["Bu hesaplayıcı enflasyon veya vergileri hesaba katar mı?", "Nominal büyümeyi hesaplar; enflasyondan arındırılmış ('reel') alım gücünü tahmin etmek için yıllık getiri oranınızdan beklenen enflasyonu (ör. %2,5–3) çıkarabilirsiniz."],
      ["Finansal verilerim kaydediliyor veya bir yere gönderiliyor mu?", "Hayır. Tüm hesaplamalar tarayıcınızda gizlilikle çalışır."]
    ],
    conclusion: "Farklı aylık katkı tutarlarını ve faiz oranlarını ücretsiz Quicktoolls Bileşik Faiz Hesaplayıcı aracında hemen test edin."
  },
  "how-to-calculate-loan-monthly-payments": {
    title: "Aylık Kredi Taksiti ve Toplam Faiz Hesaplama Rehberi",
    meta: "Yıllık maliyet oranı (APR), vade ve amortismanın taşıt, ihtiyaç ve konut kredilerinde aylık taksitleri nasıl etkilediğini örneklerle öğrenin.",
    intro: "Bir taşıt kredisi, ihtiyaç kredisi veya konut kredisi imzalamadan önce yalnızca aylık taksite bakmak yanıltıcı olabilir. Kredi vadesini 3 yıldan 6 yıla uzatmak aylık ödemeyi düşürür—ancak ödeyeceğiniz toplam faizi iki katından fazla artırabilir. Hem aylık taksiti hem toplam faizi önceden hesaplamak bütçenizi korur.",
    sections: [
      {
        h2: "Sabit Faizli Kredi Amortismanı Nasıl Çalışır?",
        p: [
          "Sabit faizli eşit taksitli bir kredide aylık ödemeniz her ay aynı kalır ve M = P × [r(1 + r)^n] / [(1 + r)^n − 1] formülüyle hesaplanır: burada P kredi anaparası, r aylık faiz oranı (yıllık oran ÷ 12) ve n toplam taksit sayısıdır.",
          "İlk aylarda her taksitin büyük bölümü faize gider; kalan anapara azaldıkça giderek daha büyük bir pay anaparayı kapatmaya başlar."
        ]
      },
      {
        h2: "Gerçek Örnek: %6,5 APR ile $25.000 Taşıt Kredisinin Vadeye Göre Maliyeti",
        table: {
          headers: ["Kredi Vadesi", "Aylık Taksit", "Ödenen Toplam Faiz", "Toplam Geri Ödeme"],
          rows: [
            ["36 ay (3 yıl)", "$766,23", "$2.584", "$27.584"],
            ["48 ay (4 yıl)", "$592,87", "$3.458", "$28.458"],
            ["60 ay (5 yıl)", "$489,15", "$4.349", "$29.349"],
            ["72 ay (6 yıl)", "$420,25", "$5.258", "$30.258"]
          ]
        }
      },
      {
        h2: "Adım Adım: Kredi Tekliflerini Saniyeler İçinde Karşılaştırma",
        steps: [
          "Quicktoolls Kredi Hesaplayıcı aracını açın ve Kredi tutarı, Yıllık faiz oranı (APR %) ve Yıl cinsinden vade bilgilerini girin.",
          "İki veya üç farklı vade süresi için Aylık taksit, Toplam faiz ve Toplam geri ödeme tutarlarını karşılaştırın.",
          "Başka bir bankadan veya kredi kuruluşundan teklif almanın kredi boyunca ne kadar tasarruf sağlayacağını görmek için %0,5 veya %1 daha düşük bir oranı test edin."
        ]
      }
    ],
    faq: [
      ["Faiz oranı %0 olursa ne olur?", "%0 faizli kampanyalı finansmanda aylık taksitiniz yalnızca anaparanın ay sayısına bölünmesiyle bulunur ve sıfır faiz ödersiniz."],
      ["Faiz oranı ile APR (yıllık maliyet oranı) arasındaki fark nedir?", "Faiz oranı borçlanmanın temel maliyetidir; APR ise dosya masrafı ve ek ücretleri de içerdiği için bankaları karşılaştırmak açısından daha sağlıklıdır."],
      ["Konut kredisi taksitine emlak vergisi ve sigorta dahil midir?", "Standart kredi hesaplayıcıları Anapara ve Faiz tutarını hesaplar; tam aylık konut bütçeniz için emlak vergisi, konut sigortası ve aidat giderlerini ayrıca eklemeyi unutmayın."],
      ["Kredi bilgilerim bir sunucuda saklanıyor mu?", "Hayır. Tüm hesaplamalar tarayıcınızda yerel olarak yapılır."]
    ],
    conclusion: "Bir bankayla anlaşmadan önce aylık taksitleri ve toplam faiz yükünü karşılaştırın. Kendi rakamlarınızı Quicktoolls Kredi Hesaplayıcı'da hemen deneyin."
  },
  "how-to-calculate-percentage-increase-and-discount": {
    title: "Yüzde Artış, Azalış ve İndirim Hesaplama Rehberi",
    meta: "Yüzde değişim, katlamalı indirimler, satış vergisi ve kâr marjı ile fiyat artışı farkı için pratik formüller ve örnekler.",
    intro: "Yüzde hesapları her gün insanların kafasını karıştırır—aritmetik zor olduğundan değil, baz alınan sayı değiştiği için. %25 zamdan sonra yapılan %25 indirim fiyatı başlangıç noktasına GERİ GETİRMEZ; %20 indirime ek %10 indirim ise %30 değil %28 indirim anlamına gelir.",
    sections: [
      {
        h2: "Günlük Hayatta En Çok Kullanılan 4 Yüzde Formülü",
        table: {
          headers: ["Soru", "Formül", "Çözümlü Örnek"],
          rows: [
            ["Y sayısının %X'i kaçtır?", "(X ÷ 100) × Y", "$240'ın %15'i = $36"],
            ["X, Y'nin yüzde kaçıdır?", "(X ÷ Y) × 100", "45, 200'ün %22,5'idir"],
            ["Yüzde artış / azalış", "((Yeni − Eski) ÷ Eski) × 100", "$80 → $100 = +%25 artış"],
            ["%D indirim sonrası fiyat", "Orijinal × (1 − D ÷ 100)", "%20 indirimli $120 = $96"]
          ]
        }
      },
      {
        h2: "+%25 Ardından −%25 Neden Başlangıçtan Daha Düşük Çıkar?",
        p: [
          "$100 ile başlayalım. %25 artış fiyatı $125'e çıkarır. Şimdi $125'ten %25 indirim yapın: $125'in %25'i $31,25'tir ve sonuç $100 değil $93,75 olur. Azalış daha büyük bir tabana uygulandığı için yüzdesel artış ve azalışlar hiçbir zaman simetrik değildir."
        ]
      },
      {
        h2: "Maliyet Üzeri Kâr (Markup) ve Kâr Marjı (İşletme Sahipleri İçin)",
        p: [
          "Bir ürün $60'a mal olup $100'a satılıyorsa kârınız $40'tır. Maliyet üzeri kâr oranınız (markup) $40 ÷ $60 = %66,7 iken satış geliri üzerinden kâr marjınız $40 ÷ $100 = %40'tır. Bu ikisini karıştırmak ürünleri olması gerekenden ucuza fiyatlandırmanın en yaygın nedenidir."
        ]
      }
    ],
    faq: [
      ["Katlamalı indirimler (%20 + ek %10 gibi) nasıl hesaplanır?", "Kalan oranları çarpın: 0,80 × 0,90 = 0,72; yani toplam indirim %30 değil %28'dir."],
      ["İndirimden önceki orijinal fiyatı nasıl bulurum?", "İndirimli fiyatı (1 − indirim oranı) değerine bölün. %20 indirimle $80 olan bir ürünün orijinal fiyatı $80 ÷ 0,80 = $100'dır."],
      ["KDV / satış vergisi ve bahşiş de hesaplayabilir miyim?", "Evet. Quicktoolls ayrıca özel İndirim Hesaplayıcı, Satış Vergisi Hesaplayıcı ve Bahşiş Hesaplayıcı araçlarına sahiptir."],
      ["Hesaplayıcı negatif yüzde değişimlerini destekler mi?", "Evet. Herhangi bir eski ve yeni değer girerek kesin pozitif artışları veya negatif azalışları görebilirsiniz."]
    ],
    conclusion: "Formülden şüphe etmeden her türlü yüzde değişimi, kâr marjını veya indirimi saniyeler içinde kontrol edin—Quicktoolls Yüzde Hesaplayıcı aracını açın."
  },
  "mean-median-mode-and-standard-deviation-explained": {
    title: "Ortalama, Medyan, Mod ve Standart Sapma Rehberi",
    meta: "Ortalama yerine ne zaman medyan kullanılacağını, örneklem ve kitle standart sapmasını ve IQR aykırı değer tespitini örneklerle öğrenin.",
    intro: "On çalışan $55.000 kazanırken tek bir üst düzey yönetici $1,2 milyon kazanıyorsa 'ortalama maaş $95.000' demek dinleyicileri tamamen yanıltır. Ortalama yerine ne zaman medyan kullanılacağını—ve örneklem mi yoksa kitle standart sapması mı seçileceğini—bilmek ham sayıları doğru içgörülere dönüştürür.",
    sections: [
      {
        h2: "Ortalama, Medyan ve Mod: Hangi Merkez Ölçüsünü Seçmelisiniz?",
        table: {
          headers: ["Ölçü", "Nasıl Hesaplanır?", "En Uygun Kullanım"],
          rows: [
            ["Ortalama (Aritmetik)", "Tüm değerlerin toplamı ÷ adet", "Aşırı uç değerler olmadan yaklaşık simetrik veriler"],
            ["Medyan (Ortanca)", "Sıralandığında ortadaki değer", "Aykırı değer içeren çarpık veriler (maaşlar, konut fiyatları, yanıt süreleri)"],
            ["Mod (Tepe Değer)", "En sık tekrar eden değer(ler)", "Kategorik veya kesikli veriler (ayakkabı numaraları, anket puanları)"]
          ]
        }
      },
      {
        h2: "Örneklem ve Kitle Standart Sapması (N − 1 vs. N)",
        p: [
          "Standart sapma, değerlerin ortalama etrafında ne kadar sıkı toplandığını ölçer. Kitle Standart Sapmasını (N'e bölerek) yalnızca tüm grubun her bir üyesini ölçtüğünüzde kullanın (ör. tek bir sınıftaki 25 öğrencinin tamamı).",
          "Sayılarınız daha büyük bir kitleden seçilen bir örneklemse (ör. ankete katılan 100 müşteri) Örneklem Standart Sapmasını (Bessel düzeltmesi olarak bilinen N − 1'e bölerek) kullanın. Yalnızca 1 veri noktanız olduğunda Örneklem Standart Sapmasının tanımsız (—) olduğuna dikkat edin."
        ]
      },
      {
        h2: "1,5 × IQR Sınırıyla Aykırı Değerleri Yakalama",
        p: [
          "Çeyrekler Arası Aralık (IQR = Q3 − Q1), verinizin ortadaki %50'sini kapsar. Q1 − 1,5 × IQR altındaki veya Q3 + 1,5 × IQR üstündeki herhangi bir gözlem, yazım hatası veya anomali açısından incelenmesi gereken istatistiksel aykırı değer olarak işaretlenir."
        ]
      }
    ],
    faq: [
      ["Yalnızca 1 sayı girdiğimde Quicktoolls örneklem varyansı için neden '—' gösteriyor?", "Örneklem varyansı (N − 1)'e böler; N = 1 olduğunda sıfıra bölme oluşacağından matematiksel olarak doğru sonuç 0 değil tanımsızdır (—)."],
      ["Bir veri kümesinin hiç modu olmayabilir veya birden fazla modu olabilir mi?", "Evet. Her değer tam olarak aynı sayıda geçiyorsa mod yoktur; iki değer en yüksek sıklıkta berabere kalırsa veri kümesi iki modludur (bimodal)."],
      ["İstatistik Hesaplayıcı'ya yapıştırırken sayıları nasıl ayırmalıyım?", "Virgül, boşluk, noktalı virgül ve yeni satırların hepsi çalışır—doğrudan Excel veya Google Sheets sütunundan yapıştırabilirsiniz."],
      ["Verilerim hesaplama için sunucuya yükleniyor mu?", "Hayır. Tüm istatistikler tarayıcınızda yerel olarak hesaplanır."]
    ],
    conclusion: "Ortalama, medyan, mod, çeyrekler, IQR aykırı değer sınırları ve hem örneklem hem kitle standart sapmasını anında görmek için herhangi bir sayı sütununu Quicktoolls İstatistik Hesaplayıcı'ya yapıştırın."
  },
  "convert-csv-to-json-for-apis-and-apps": {
    title: "API ve Web Uygulamaları İçin CSV'yi JSON'a Dönüştürme",
    meta: "Virgül, noktalı virgül veya sekme ayrılmış CSV dosyalarını tırnak içi virgülleri bozmadan yerel olarak geçerli JSON dizilerine çevirin.",
    intro: "Elektronik tablolar ürün katalogları, müşteri listeleri ve yerelleştirme tabloları toplamak için harikadır; ancak web uygulamaları ve REST API'leri JSON konuşur. Basit virgülle bölme betikleri, bir ürün açıklamasında virgül, tırnak veya Avrupa tarzı noktalı virgül ayırıcı bulunduğu anda bozulur. CSV'yi güvenilir biçimde temiz JSON'a nasıl dönüştüreceğinizi inceleyelim.",
    sections: [
      {
        h2: "Basit CSV Ayrıştırıcıları Gerçek Tablolarda Neden Bozulur?",
        p: [
          "RFC 4180 CSV dosyaları tırnak içindeki alanlarda virgüllere ve hatta satır sonlarına (ör. \"İstanbul, TR\"), kaçışlı çift tırnaklara (\"\") ve farklı ayırıcılara izin verir—Almanya, Fransa, İspanya ve Türkiye'de Excel sıklıkla virgül (,) yerine noktalı virgül (;) dışa aktarır.",
          "Quicktoolls CSV ↔ JSON Dönüştürücü, birden fazla satırda tırnak farkındalığıyla ayırıcıları otomatik algılar ve sütunları kaydırmadan tırnaklı metinleri güvenle ayrıştırır."
        ]
      },
      {
        h2: "CSV ve JSON Yapısının Yan Yana Karşılaştırması",
        table: {
          headers: ["Özellik", "CSV (Tablo Yapısı)", "JSON (Nesne Dizisi)"],
          rows: [
            ["En uygun kullanım", "Excel, Google Sheets, toplu dışa aktarım", "API'ler, JavaScript/Python uygulamaları, NoSQL"],
            ["Sütun başlıkları", "Metnin ilk satırı", "Her JSON nesnesinde tekrarlanan anahtarlar"],
            ["İç içe veriler", "Yerel olarak desteklenmez", "İç içe nesneleri ve dizileri destekler"],
            ["Formül güvenliği", "= ile başlayan hücreler tablo formüllerini tetikleyebilir", "Düz veri metinleri, formül çalıştırmaz"]
          ]
        }
      },
      {
        h2: "Adım Adım: CSV'yi JSON'a (veya JSON'ı Tekrar CSV'ye) Dönüştürme",
        steps: [
          "Quicktoolls CSV ↔ JSON Dönüştürücü aracını açın ve CSV verinizi yapıştırın ya da bir .csv dosyası bırakın (yerel olarak işlenir).",
          "Başlık satırınızla anahtarlanmış, temiz biçimlendirilmiş bir JSON nesne dizisi üretmek için CSV → JSON düğmesine tıklayın.",
          "Ters yönde mi çalışıyorsunuz? Bir JSON nesne dizisi yapıştırıp JSON → CSV düğmesine tıklayın—dışa aktarıcı virgülleri güvenle tırnak içine alır ve -42 gibi negatif sayılara dokunmadan tablo formüllerine karşı koruma sağlar.",
          ".json veya .csv dosyanızı kaydetmek için Kopyala veya İndir düğmesine tıklayın."
        ]
      }
    ],
    faq: [
      ["CSV'den JSON'a dönüşüm noktalı virgülle ayrılmış Excel dışa aktarımlarında çalışır mı?", "Evet. Ayrıştırıcı, tırnaklı alanlara saygı göstererek virgül, noktalı virgül ve sekme ayırıcılarını otomatik algılar."],
      ["Dönüştürmeden önce büyük bir CSV tablosunu inceleyebilir miyim?", "Evet. Önce sıralanabilir bir tarayıcı tablosunda sütunları aramak, filtrelemek ve incelemek için Quicktoolls CSV Görüntüleyici aracını açabilirsiniz."],
      ["JSON dosyam iç içe nesnelerden oluşan bir diziyse ne olur?", "JSON'dan CSV'ye dönüştürürken iç içe değerler hiçbir veri sessizce kaybolmayacak şekilde temizce serileştirilir."],
      ["Tablo verilerim bir sunucuya yükleniyor mu?", "Hayır. Dönüşüm %100 yerel olarak tarayıcınızda çalışır; müşteri listeleri ve fiyat verileri gizli kalır."]
    ],
    conclusion: "Quicktoolls CSV ↔ JSON Dönüştürücü ile elektronik tabloları API'ye hazır geçerli JSON'a dönüştürün veya JSON yanıtlarını gizlilikle Excel'e aktarın."
  },
  "wcag-color-contrast-ratios-explained": {
    title: "WCAG Renk Kontrast Oranları Rehberi (AA ve AAA Farkı)",
    meta: "Okunaklı web siteleri, erişilebilirlik uyumu ve karanlık mod için WCAG 2.1 ve 2.2 AA (4.5:1) ile AAA (7:1) renk kontrast kurallarını karşılayın.",
    intro: "Beyaz arka plan üzerindeki açık gri metin kalibre edilmiş bir stüdyo monitöründe minimalist görünebilir; ancak güneş ışığındaki bir telefonda—veya az gören ya da renk körlüğü yaşayan yüz milyonlarca kullanıcı için—okunamaz hâle gelir. WCAG kontrast oranlarını karşılamak hem erişilebilirliği hem de dönüşüm oranlarını artırır.",
    sections: [
      {
        h2: "Tek Bakışta WCAG 2.1 / 2.2 Kontrast Eşikleri",
        table: {
          headers: ["İçerik Türü", "WCAG AA (Standart Yasal Hedef)", "WCAG AAA (Gelişmiş)"],
          rows: [
            ["Normal gövde metni (< 18 pt / < 24 px)", "4.5 : 1", "7.0 : 1"],
            ["Büyük metin (≥ 18 pt / 24 px veya ≥ 14 pt / 18.66 px kalın)", "3.0 : 1", "4.5 : 1"],
            ["Arayüz bileşenleri, kenarlıklar ve simgeler (SC 1.4.11)", "3.0 : 1", "3.0 : 1"]
          ]
        }
      },
      {
        h2: "WCAG AA (4.5:1) Küresel Ölçekte Neden Önemlidir?",
        p: [
          "WCAG 2.1 Düzey AA; ABD ADA ve Section 508, Avrupa Erişilebilirlik Yasası (EAA), Birleşik Krallık Eşitlik Yasası kamu sektörü kuralları, Kanada AODA ve Avustralya DDA tarafından referans alınan standarttır.",
          "Quicktoolls Renk Kontrast Denetleyici, WCAG 2.1/2.2'nin kesin sRGB göreli parlaklık doğrusallaştırma eşiğini (0.04045) kullanır; böylece geçti/kaldı rozetleriniz resmî erişilebilirlik denetimleriyle birebir örtüşür."
        ]
      },
      {
        h2: "Adım Adım: Marka Renk Çiftlerini Kontrol Etme ve Düzeltme",
        steps: [
          "Quicktoolls Renk Kontrast Denetleyici aracını açın ve Metin HEX ile Arka Plan HEX renklerinizi girin (veya renk seçicileri / Değiştir düğmesini kullanın).",
          "Canlı kontrast oranını (1:1'den 21:1'e kadar) ve normal ile büyük metin için dört AA/AAA rozetini kontrol edin.",
          "Bir marka rengi beyaz üzerinde AA testinden geçemezse (örneğin beyaz metinli parlak turuncu veya açık camgöbeği düğmeler), oran 4.5:1'i geçene kadar düğme dolgusunu biraz koyulaştırın ya da düğme metnini #111827 rengine çevirin."
        ]
      }
    ],
    faq: [
      ["Mümkün olan en yüksek renk kontrast oranı nedir?", "Saf beyaz (#FFFFFF) üzerinde saf siyah (#000000), mümkün olan en yüksek kontrast oranı olan 21:1 değerine sahiptir."],
      ["Marka logoları veya devre dışı düğmeler 4.5:1 kontrastı karşılamak zorunda mı?", "WCAG 2.1 SC 1.4.3 kapsamında yalnızca dekoratif metinler, devre dışı denetimler ve marka logoları muaftır; ancak etkileşimli durumları net tutmak kullanıcı deneyimini yine de iyileştirir."],
      ["Karanlık mod da 4.5:1 kontrast oranını karşılamalı mı?", "Evet. Karanlık modda soluk ikincil metinleri ve yer tutucu etiketlerini mutlaka kontrol edin—koyu arduvaz üzerindeki koyu gri sıkça 3:1 altına düşer."],
      ["Tek bir marka renginden tam bir erişilebilir palet oluşturabilir miyim?", "Evet. Tonları ve gölgeleri test etmek için Renk Kontrast Denetleyici ile birlikte Quicktoolls Renk Paleti Oluşturucu aracını kullanabilirsiniz."]
    ],
    conclusion: "Quicktoolls Renk Kontrast Denetleyici ile her metin, düğme ve karanlık mod renk çiftini saniyeler içinde doğrulayın."
  },
  "css-gradients-and-box-shadows-design-guide": {
    title: "Modern CSS Gradyan ve Gölge (Box Shadow) Tasarım Rehberi",
    meta: "Çamurlaşan renkler veya ağır görseller olmadan pürüzsüz linear, radial, conic CSS gradyanları ve gerçekçi yumuşak kart gölgeleri oluşturun.",
    intro: "Özenle hazırlanmış CSS gradyanları ve ölçülü box-shadow gölgeleri, tek bir görsel isteği eklemeden web arayüzlerine derinlik ve hiyerarşi kazandırır. Modası geçmiş 2010 gölgeleri ile net modern arayüzler arasındaki fark; açı, opaklık, negatif yayılma (spread) ve renk uyumunda gizlidir.",
    sections: [
      {
        h2: "Çamurlaşmayan, Pürüzsüz CSS Gradyanlarının 3 Sırrı",
        p: [
          "1. Tonları renk çemberinde 30–60 derece aralığında tutun (örneğin çivit mavisi #4f46e5'ten camgöbeği #06b6d4'e): tamamlayıcı renkler arasında doğrudan geçiş yapmak (kırmızıdan yeşile) ortada çamurlu gri tonlar oluşturur.",
          "2. Hero kartlarında ve düğmelerde doğal sol-üst aydınlatma için 135deg doğrusal gradyanlar kullanın.",
          "3. İnce dairesel halkalar, ilerleme kadranları ve vurgu kenarlıkları için konik (conic) gradyanları deneyin."
        ]
      },
      {
        h2: "Modern Arayüz Kartları İçin Box-Shadow Tarifleri",
        table: {
          headers: ["Stil", "Kaydırma / Bulanıklık / Yayılma", "Opaklık", "En Uygun Kullanım"],
          rows: [
            ["Yumuşak yükseltilmiş kart", "0px 10px 15px -3px", "%10–20", "İçerik kartları, fiyatlandırma paketleri"],
            ["Yüzen modal / açılır pencere", "0px 20px 35px -8px", "%20–28", "İletişim kutuları, açılır menüler"],
            ["Sert neo-brütalist gölge", "8px 8px 0px 0px", "%100", "Cesur editöryal rozetler ve CTA'lar"],
            ["İç gölge (inset) odaklanma", "inset 0px 2px 6px 0px", "%12–18", "Basılı düğmeler ve giriş alanları"]
          ]
        }
      },
      {
        h2: "Adım Adım: Görsel Olarak Saf CSS Oluşturma ve Kopyalama",
        steps: [
          "Quicktoolls CSS Gradyan Oluşturucu aracını açın; Linear, Radial veya Conic seçin, 5'e kadar renk durağı ekleyin, durak konumlarını sürükleyin ve kopyalamaya hazır CSS background kuralını alın.",
          "X/Y kaydırma, bulanıklık, yayılma, renk ve opaklığı ince ayarlamak—veya Yumuşak kart ya da Sert gölge ön ayarlarından başlamak—için Quicktoolls CSS Box Shadow Oluşturucu'yu açıp tam box-shadow kuralını kopyalayın.",
          "Gradyanınızın en açık ve en koyu durakları üzerindeki metin kontrastını mutlaka Renk Kontrast Denetleyici ile test edin."
        ]
      }
    ],
    faq: [
      ["Negatif yayılma (-3px gibi) kart gölgelerini neden daha temiz gösterir?", "Hafif bir negatif yayılma, gölgeyi sol ve sağ kenarlardan içeri çekerek dört kenarda bulanık bir hale yerine doğal üstten gelen ışığı taklit eder."],
      ["CSS gradyanları sayfa performansını olumsuz etkiler mi?", "Hayır. CSS gradyanları herhangi bir görsel indirmeden tarayıcının oluşturucusu tarafından yerel olarak çizilir."],
      ["Karanlık modda box-shadow gölgeleri nasıl görünmelidir?", "Koyu yüzeylerde kartların net seçilebilmesi için hafif koyu gölgeleri ince 1px açık renkli bir kenarlıkla (ör. rgba(255,255,255,0.08)) eşleştirin."],
      ["Kopyaladıktan sonra son CSS kodumu küçültebilir miyim?", "Evet. Yayına almadan önce yorumları ve fazla boşlukları temizlemek için stil dosyanızı Quicktoolls CSS Küçültücü'ye yapıştırabilirsiniz."]
    ],
    conclusion: "Piksel değerlerini tahmin etmeden net gradyanlar ve katmanlı gölgeler tasarlayın—Quicktoolls CSS Gradyan Oluşturucu ve CSS Box Shadow Oluşturucu araçlarını deneyin."
  },
  "calculate-business-days-between-dates-excluding-holidays": {
    title: "İki Tarih Arasındaki İş Günlerini Hesaplama (Tatiller Hariç)",
    meta: "Cumartesi–Pazar veya Cuma–Cumartesi hafta sonları ile özel resmî tatilleri hariç tutarak iki tarih arasındaki iş günlerini hesaplayın.",
    intro: "Bir sözleşme '15 iş günü içinde teslimat' dediğinde veya İK ekibi resmî tatillere denk gelen yıllık izinleri hesaplarken duvar takviminden gün saymak—özellikle ay sonlarında, artık yıllarda ve bölgesel hafta sonu düzenlerinde—hata yapmaya çok açıktır.",
    sections: [
      {
        h2: "Bitiş Tarihini Dahil Etme ve Hariç Tutma (Klasik 1 Gün Hatasından Kaçının)",
        p: [
          "En yaygın planlama hatası bitiş tarihinin sayılıp sayılmayacağını unutmaktır. Örneğin Pazartesi'den Cuma'ya geçen süre hariç tutulduğunda 4 iş günüdür (kargo teslimatlarında '4 iş gününde ulaşır' gibi), ancak dahil edildiğinde 5 çalışma günüdür (çalışan izinleri ve sprint kapasitesi için).",
          "Quicktoolls İş Günü Hesaplayıcı, hem İK hem de lojistik ekiplerinin tam ihtiyaç duyduğu sayıyı alması için açık bir 'Bitiş tarihini de say' onay kutusu sunar."
        ]
      },
      {
        h2: "Dünya Genelinde Bölgesel Hafta Sonu Düzenleri",
        table: {
          headers: ["Bölge", "Standart Hafta Sonu", "Çalışma Haftası"],
          rows: [
            ["Türkiye, AB, ABD, Birleşik Krallık, Kanada, Avustralya, BAE", "Cumartesi ve Pazar", "Pazartesi – Cuma (5 gün)"],
            ["Suudi Arabistan, Mısır, Katar, Kuveyt, Ürdün", "Cuma ve Cumartesi", "Pazar – Perşembe (5 gün)"],
            ["Hindistan'ın bazı bölgeleri ve perakende sektörü", "Yalnızca Pazar", "Pazartesi – Cumartesi (6 gün)"]
          ]
        }
      },
      {
        h2: "Adım Adım: Resmî Tatilleri Hariç Tutarak İş Günlerini Sayma",
        steps: [
          "Quicktoolls İş Günü Hesaplayıcı aracını açın ve Başlangıç tarihi ile Bitiş tarihini seçin.",
          "Uygun Hafta sonu kuralını (Cumartesi ve Pazar, Cuma ve Cumartesi veya Yalnızca Pazar) seçin ve çalışma günlerini ölçüyorsanız 'Bitiş tarihini de say' seçeneğini işaretleyin.",
          "Hariç tutulacak tatiller alanına resmî veya şirket tatillerini yapıştırın (her satıra bir YYYY-AA-GG tarihi)—geçersiz tarihler sessizce atlanmak yerine otomatik olarak işaretlenir.",
          "Kesin iş günü, takvim günü, hafta sonu günü ve hariç tutulan tatil sayılarını inceleyin, ardından Sonucu Kopyala düğmesine tıklayın."
        ]
      }
    ],
    faq: [
      ["Bir resmî tatil hafta sonuna denk gelirse ne olur?", "Hesaplayıcı önce hafta sonu günlerini saydığı için Cumartesi veya Pazar gününe denk gelen bir tatil iş günü toplamından asla iki kez düşülmez."],
      ["Yaz saati uygulaması iş günü sayımını etkiler mi?", "Hayır. Tüm tarih aritmetiği UTC takvim günleri üzerinden çalıştığından saat değişiklikleri asla bir gün sapmaya yol açmaz."],
      ["Başlangıç tarihinden daha erken bir bitiş tarihi girersem ne olur?", "Quicktoolls iki tarih arasındaki mutlak aralığı otomatik olarak hesaplar ve tarihlerin ters çevrildiğini belirtir."],
      ["Bir teslim tarihine kalan gün, saat ve dakikayı da geri sayabilir miyim?", "Evet. Herhangi bir lansman veya etkinlik için canlı geri sayım amacıyla Quicktoolls Tarihe Kalan Gün aracını kullanabilirsiniz."]
    ],
    conclusion: "Quicktoolls İş Günü Hesaplayıcı ile kesin proje takvimlerini, SLA teslim tarihlerini ve izin bakiyelerini saniyeler içinde hesaplayın."
  },
  "how-to-create-unbreakable-passwords-and-passphrases": {
    title: "Güçlü Parola Nasıl Oluşturulur? (Uzunluk ve Karmaşıklık)",
    meta: "Parola uzunluğunun neden karmaşık sembollerden daha güçlü olduğunu, entropi ve kırılma sürelerini öğrenin; yerel olarak güvenli parola üretin.",
    intro: "On yıllar boyunca web siteleri kullanıcıları P@ssw0rd! gibi kısa ama karmaşık parolalar uydurmaya zorladı—insanların hatırlamakta zorlandığı bu parolaları modern GPU'lar saniyeler içinde kırıyor. Güncel NIST siber güvenlik rehberleri eski alışkanlıkları tersine çeviriyor: uzunluk ve gerçek rastgelelik, akıllıca harf değişimlerini her zaman yener.",
    sections: [
      {
        h2: "Uzunluk Neden Karmaşıklığı Yener? (Entropi Matematiği)",
        p: [
          "Parola gücü entropi bitleriyle ölçülür: Entropi = Uzunluk × log₂(Karakter Havuzu). 4 ekstra rastgele karakter eklemek, bir saldırganın yapması gereken tahmin sayısını üstel olarak artırır—'a' yerine '@' yazmaktan katbekat daha etkilidir.",
          "Modern çevrimdışı GPU sistemleri saniyede 10 milyardan fazla zayıf özet tahmini deneyebilirken hız sınırlı çevrimiçi girişler saatte kabaca 100 denemeye izin verir. Yüksek entropi, bir web sitesinin parola veritabanı sızsa bile hesabınızı korur."
        ]
      },
      {
        h2: "Parola Uzunluğu ve Tahmini Çevrimdışı Kırılma Süresi (Saniyede 10 Milyar Tahmin)",
        table: {
          headers: ["Parola Stili", "Örnek Uzunluk", "Yaklaşık Entropi", "Çevrimdışı Kaba Kuvvet Süresi"],
          rows: [
            ["Yaygın kelime + rakam (ör. Yaz2026!)", "11 karakter", "< 30 bit (sözlük)", "Saniyeler – dakikalar"],
            ["Rastgele 8 karakter (karışık + sembol)", "8 karakter", "~52 bit", "Günler"],
            ["Rastgele 14 karakter (karışık + sembol)", "14 karakter", "~91 bit", "Milyarlarca yıl"],
            ["Rastgele 16–20 karakter (parola yöneticisi)", "16–20 karakter", "105–131 bit", "Pratikte sonsuza dek"]
          ]
        }
      },
      {
        h2: "Adım Adım: Parolaları Gizlilikle Oluşturma ve Test Etme",
        steps: [
          "Tahmin edilebilir Math.random() yerine tarayıcınızın kriptografik crypto.getRandomValues() API'sini kullanan Quicktoolls Parola Oluşturucu aracını açın.",
          "Uzunluğu büyük harf, küçük harf, rakam ve semboller açık olacak şekilde en az 16 karakter ayarlayın (elle yazacaksanız l, 1, O, 0 gibi birbirine benzeyen karakterleri hariç tutabilirsiniz).",
          "Mevcut bir parolanın entropisini ağa göndermeden denetlemek mi istiyorsunuz? Entropi bitlerini ve gerçekçi çevrimdışı/çevrimiçi kırılma sürelerini yerel olarak görmek için Quicktoolls Parola Gücü Denetleyici'ye yapıştırın."
        ]
      }
    ],
    faq: [
      ["Quicktoolls tarafından üretilen parolalar herhangi bir sunucuya gönderiliyor mu?", "Asla. Üretim sıfır ağ trafiğiyle tarayıcınızın yerel Web Crypto API'si (crypto.getRandomValues) kullanılarak yapılır."],
      ["Güçlü parolamı her 90 günde bir değiştirmeli miyim?", "NIST SP 800-63B, insanları zayıf ve tahmin edilebilir kalıplara ittiği için keyfi periyodik parola sıfırlamalarına karşı çıkar. Yalnızca bir ihlal belirtisi varsa hemen değiştirin ve her sitede benzersiz parola kullanın."],
      ["4 kelimelik rastgele bir parola cümlesi yeterince güçlü mü?", "7.776 kelimelik bir Diceware listesinden gerçekten rastgele seçilen 4 kelime ~51,7 bit entropi verir; 5–6 rastgele kelime ise 64–77+ bit sağlar ve telefonda yazması çok daha kolaydır."],
      ["Parola uzunluğunun ötesinde en önemli güvenlik alışkanlığı nedir?", "Aynı parolayı asla iki farklı sitede kullanmayın ve e-posta, bankacılık ile iş hesaplarınızda iki faktörlü kimlik doğrulamayı (2FA) etkinleştirin."]
    ],
    conclusion: "Zayıf parolaları tekrar kullanmayı bırakın. Quicktoolls Parola Oluşturucu ile tek tıkla yerel olarak kriptografik açıdan rastgele 16+ karakterli parolalar oluşturun."
  },
  "metric-to-imperial-conversion-guide-everyday-units": {
    title: "Metrik ve Emperyal Birim Dönüşüm Rehberi: Günlük Tablo",
    meta: "Santimetreden inçe, kilogramdan pound'a, Santigrat'tan Fahrenheit'a, kilometreden mile ve litreden galona pratik dönüşüm tablosu.",
    intro: "İster Birleşik Krallık'ta Amerikan bir hamur işi tarifini uygulayın, ister kiralık araçta yol mesafelerini kontrol edin, ister yurt dışına kargo gönderin ya da otel termostatını okuyun; metrik (SI) ve emperyal/ABD birimleri arasında doğru geçiş yapmak pahalı hataları önler.",
    sections: [
      {
        h2: "Günlük Metrik ↔ Emperyal Dönüşüm Tablosu",
        table: {
          headers: ["Kategori", "Metrik Birim", "Emperyal / ABD Karşılığı", "Hızlı Zihinsel Kısayol"],
          rows: [
            ["Uzunluk", "1 inç = 2,54 cm", "1 metre ≈ 3,281 ft", "10 cm ≈ 4 inç"],
            ["Mesafe", "1 km ≈ 0,6214 mil", "1 mil = 1,609 km", "100 km/sa ≈ 62 mil/sa"],
            ["Ağırlık", "1 kg ≈ 2,2046 lb", "1 lb = 453,6 g", "kg'yi ikiyle çarp, %10 ekle"],
            ["Hacim (ABD)", "1 litre ≈ 0,2642 ABD galonu", "1 ABD su bardağı ≈ 236,6 mL", "4 litre ≈ 1,06 ABD galonu"],
            ["Sıcaklık", "0 °C = 32 °F · 100 °C = 212 °F", "°F = (°C × 9/5) + 32", "20 °C = 68 °F (oda sıcaklığı)"]
          ]
        }
      },
      {
        h2: "ABD ve Birleşik Krallık Emperyal Galon/Pint Farkına Dikkat",
        p: [
          "Bir ABD sıvı galonu 3,785 litre (16 ABD bardağı) iken bir Birleşik Krallık emperyal galonu 4,546 litredir—yani %20 daha büyüktür! Bir tarifin veya yakıt tüketimi verisinin ABD yoksa Birleşik Krallık hacim birimini mi kullandığını mutlaka kontrol edin."
        ]
      },
      {
        h2: "Adım Adım: Herhangi Bir Birimi Hassas Biçimde Dönüştürme",
        steps: [
          "Quicktoolls Birim Dönüştürücü aracını açın ve bir kategori seçin: Uzunluk, Ağırlık, Sıcaklık, Alan, Hacim, Hız, Veri depolama veya Yakıt tüketimi.",
          "Değerinizi girin (hem standart hem Arapça rakamlar desteklenir) ve Kaynak ile Hedef birimleri seçin.",
          "Dönüşümü anında tersine çevirmek için Değiştir düğmesini kullanın ve sıcaklık doğrulama uyarılarını inceleyin (araç mutlak sıfırın, yani −273,15 °C'nin altındaki değerleri bile işaretler)."
        ]
      }
    ],
    faq: [
      ["Santigrat'ı Fahrenheit'a çevirmenin kesin formülü nedir?", "Santigrat değerini 9/5 (1,8) ile çarpıp 32 ekleyin. Örneğin 25 °C × 1,8 + 32 = 77 °F. Geri dönmek için 32 çıkarıp 1,8'e bölün."],
      ["5 fit 9 inç kaç santimetredir?", "5 fit 9 inç = 69 inç eder; 69 × 2,54 = 175,26 cm."],
      ["MB (ondalık) ile MiB (ikili) arasındaki fark nedir?", "Depolama üreticileri ondalık 1 MB = 1.000 KB kullanırken işletim sistemleri sıklıkla ikili 1 MiB = 1.024 KiB gösterir—bu nedenle 1 TB'lık bir disk Windows'ta yaklaşık 931 GiB görünür."],
      ["Quicktoolls Birim Dönüştürücü çevrimdışı çalışır mı?", "Evet. Sayfa yüklendikten sonra tüm dönüşümler tarayıcınızda anında hesaplanır."]
    ],
    conclusion: "Katsayıları ezberlemeden uzunluk, ağırlık, sıcaklık, hacim, hız ve veri kategorilerinde kesin dönüşümler elde edin—Quicktoolls Birim Dönüştürücü aracını açın."
  }
};
