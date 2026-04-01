# 🌱 Atığını Değerlendir - TÜBİTAK Projesi

Merhaba Genç Araştırmacı! 👋

Bu proje, evsel atıkların geri dönüşümü konusunda farkındalık yaratmak ve yapay zeka teknolojilerini kullanarak çevreye katkı sağlamak amacıyla geliştirilmiştir. 

Aşağıdaki adımları takiperek projeyi kendi bilgisayarında kolayca çalıştırabilir ve geliştirebilirsin.

## 🚀 Projenin Özellikleri

*   **🔍 Akıllı Arama:** Atık ismini yazarak geri dönüşüm fikirleri bulabilirsin.
*   **📸 Görsel Analiz (Yapay Zeka):** Atığın fotoğrafını çek veya yükle; Gemini AI (Yapay Zeka) onu tanısın ve sana özel öneriler sunsun.
*   **🌍 Çevresel Analiz:** Atıkların doğada yok olma sürelerini ve çevresel etkilerini öğren.
*   **⭐ Favoriler:** Beğendiğin fikirleri kaydedip daha sonra incele.

---

## 💻 Kurulum Rehberi (Adım Adım)

Projeyi bilgisayarında çalıştırmak için şu adımları sırasıyla yapmalısın:

### 1. Gerekli Programın Kurulması
Bilgisayarında **Node.js** yüklü olmalıdır. Eğer yüklü değilse [nodejs.org](https://nodejs.org/) adresinden "LTS" (Önerilen) sürümü indirip kurabilirsin.

### 2. Kütüphanelerin Yüklenmesi
1.  Proje klasörünü **VS Code** (veya kullandığın kod editörü) ile aç.
2.  Terminali aç (VS Code üst menüden: `Terminal` -> `New Terminal`).
3.  Aşağıdaki komutu yaz ve Enter'a bas:
    ```bash
    npm install
    ```
    *(Bu işlem internet hızına göre 1-2 dakika sürebilir, projenin çalışması için gerekli paketleri indirir.)*

### 3. API Anahtarının Ayarlanması (Çok Önemli!)
Yapay zeka özelliklerinin çalışması için Google'dan ücretsiz bir anahtar almalısın.

1.  [Google AI Studio](https://aistudio.google.com/app/apikey) adresine git ve bir API anahtarı oluştur (Get API Key).
2.  Proje klasörünün en dış kısmında (src klasörünün içinde değil, en dışta) `.env` isminde yeni bir dosya oluştur.
3.  Bu dosyanın içine şu satırı yapıştır ve `SENIN_ANAHTARIN` kısmına kendi aldığın kodu yaz:
    ```env
    VITE_API_KEY=AIzaSy...BurayaKendiAnahtariniYapisitir
    ```

### 4. Projenin Başlatılması
Her şey hazır! Şimdi terminale şu komutu yaz:

```bash
npm run dev
```

Terminalde sana şöyle bir link verecek: `http://localhost:5173` (veya benzeri). Klavyeden **Ctrl** tuşuna basılı tutarak bu linke tıkla.

Tebrikler! Projen tarayıcında açıldı. 🎉

---

## 🛠️ Kodları İncelerken İpuçları

*   **`App.tsx`**: Projenin ana beyni burasıdır. Tüm parçalar burada birleşir.
*   **`components/`**: Yapboz parçaları gibidir. Başlık, Arama Çubuğu, Kartlar gibi parçalar burada bulunur.
*   **`constants/wasteData.ts`**: Atık verilerinin tutulduğu yerdir. Buraya yeni atık türleri ekleyerek projeyi zenginleştirebilirsin.

## 🌍 Projeyi Yayınlama (İnternete Koyma)

Projeyi tamamladığında herkesin erişebilmesi için GitHub Pages üzerinde yayınlayabilirsin. Bunun için proje içindeki `YAYINLAMA_REHBERI.txt` dosyasını okumayı unutma.

Başarılar dilerim! 🚀
