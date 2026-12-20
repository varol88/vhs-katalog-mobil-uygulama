# VHS Katalog — iPhone (iOS / Xcode / .ipa) Derleme ve Kurulum Rehberi

Bu proje, **Capacitor + Swift Package Manager** tabanlı gerçek bir native iOS (**Xcode**) projesi olarak `ios/` klasöründe hazırlanmıştır. Tüm 126 katalog sayfası, ürün görselleri, iPhone uygulama ikonu (`AppIcon`), açılış ekranı (`Splash`) ve iPhone çentik/Dynamic Island uyumu (`safe-area`) dahildir.

---

## Yol 1: Mac Bilgisayar + Xcode ile Doğrudan iPhone'a Kurulum veya `.ipa` Üretme

1. **`VHS_Katalog_Mobil_Uygulama`** klasörünü Mac bilgisayarınıza kopyalayın.
2. Mac Terminal'de proje klasörüne girip bağımlılıkları senkronize edin:
   ```bash
   npm install
   npm run build
   npx cap sync ios
   npx cap open ios
   ```
3. Xcode açıldığında sol panelden **`App`** projesine tıklayın → **`Signing & Capabilities`** sekmesine geçin:
   - **Team** kısmından kendi Apple ID (ücretsiz kişisel hesap veya Apple Developer) hesabınızı seçin.
   - **Bundle Identifier** alanını benzersiz bir kimlik yapabilirsiniz (örn. `com.vhs.katalog`).
4. **Doğrudan iPhone'a kurmak için:** iPhone'unuzu USB ile Mac'e bağlayın, üstteki cihaz listesinden iPhone'unuzu seçin ve **▶ (Run)** tuşuna basın.
5. **`.ipa` kurulum dosyası üretmek için:**
   - Üst menüden **Product → Destination → Any iOS Device (arm64)** seçin.
   - **Product → Archive** deyin.
   - Açılan **Organizer** penceresinde **Distribute App** → **Ad Hoc / Enterprise / TestFlight & App Store** seçerek imzalı **`VHS_Katalog.ipa`** dosyanızı dışa aktarın.

---

## Yol 2: Mac Bilgisayarınız Yoksa — Bulutta (GitHub Actions) `.ipa` Üretme

Projede hazır [`.github/workflows/build-ios-ipa.yml`](.github/workflows/build-ios-ipa.yml) iş akışı yer almaktadır:

1. Bu klasörü ücretsiz bir GitHub deposuna yükleyin (`git init`, `git push`).
2. GitHub'da **Actions → Build iOS IPA (VHS Katalog) → Run workflow** butonuna basın.
3. Apple macOS bulut sunucusu birkaç dakika içinde projeyi Xcode ile derleyip **`VHS_Katalog_unsigned.ipa`** dosyasını **Artifacts** bölümüne indirilebilir olarak bırakır.
4. Oluşan `.ipa` dosyasını **AltStore / Sideloadly** ile kendi Apple ID'nizle imzalayarak doğrudan iPhone'unuza kurabilirsiniz.

---

## Teknik Bilgiler
- **Bundle ID:** `com.vhs.katalog`
- **Minimum iOS Sürümü:** iOS 16.0+
- **Uygulama İkonu:** `ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png` (1024×1024)
- **Açılış Ekranı:** `ios/App/App/Assets.xcassets/Splash.imageset/` (2732×2732)
- **Çevrimdışı Paket:** Tüm 126 katalog sayfası ve 852+ ürün kodu `ios/App/App/public/` içine gömülüdür.
