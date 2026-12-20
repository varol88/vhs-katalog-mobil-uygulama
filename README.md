# VHS (Part of Yale) — Mobil Ürün Kataloğu Uygulaması

**VHS ANA KATALOG - Part Of Yale.pdf** (126 sayfa) dosyasından dönüştürülmüş, mobil öncelikli (PWA) dijital ürün kataloğu uygulamasıdır.

## Özellikler
- **Gelişmiş Ürün & Kod Arama:** 852+ ürün kodu (`710A01NT`, `VGR-1`, `PMK-1`, `VTA25-0`, `724A88XX` vb.), kısa kod, Türkçe/İngilizce ürün adı, kategori, teknik özellik (`15 mm Eksen`, `Yüksek Güvenlik`, `160 Kg`, `3-D Ayarlı`, `9/13 mm Kanal`) veya sayfa numarası ile anlık arama.
- **Aranan Ürünün Teknik Özellikleri:** Her ürün ekranında eksen (backset), kanal (axis), taşıma kapasitesi, kilitleme pimi, gövde malzemesi, RAL renk seçenekleri, filtrelenebilir **ölçü & ürün kodu tablosu** ve **yakınlaştırılabilir teknik çizim**.
- **126 Sayfa Görsel Katalog:** Tüm katalog sayfalarını bölüm bazlı veya doğrudan sayfa numarası ile yüksek çözünürlükte büyütüp inceleme.
- **Teklif / Malzeme Listesi ve Favoriler:** Ürün kodlarını adetli olarak listeye ekleyip tek dokunuşla panoya kopyalama veya WhatsApp/e-posta ile paylaşma.
- **RAL Renk Skalası & VHS Firma Bilgileri:** Sayfa 106 renk kodları (XX) ve firma/sertifika detayları.

## Android Telefona Kurulum (APK)
1. Klasör içindeki **`VHS_Katalog.apk`** dosyasını telefonunuza aktarın (USB kablo, WhatsApp, Bluetooth veya Google Drive ile).
2. Telefonunuzda `VHS_Katalog.apk` dosyasına dokunun ve gerekirse **"Bilinmeyen kaynaklardan kurulum"** iznini onaylayarak **Yükle** deyin.
3. Kurulumdan sonra internet bağlantısı olmadan (**%100 çevrimdışı**) tüm 126 katalog sayfası, ürün arama ve teknik özellikler çalışır.

## iPhone (iOS / Xcode / .ipa) Kurulumu
- Native Xcode projesi **`ios/`** klasöründe hazırdır.
- Mac/Xcode ile doğrudan iPhone'a kurulum, `.ipa` oluşturma veya Mac olmadan GitHub Actions bulut derleme adımları için **`IOS_KURULUM_REHBERI.md`** dosyasına bakın.

## Bilgisayarda Çalıştırma & Yeniden APK Derleme
- **Bilgisayarda önizlemek için:** **`Uygulamayi_Baslat.bat`** dosyasına çift tıklayın (`http://localhost:5173`).
- **Değişiklik sonrası yeni APK üretmek için:** **`APK_Derle.bat`** dosyasına çift tıklayın.
