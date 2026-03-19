# 🌸 Lütfen Beni Affet... | İnteraktif Özür Dileme Sitesi 🐾

Bu proje, sevdiğiniz birinden tatlı ve eğlenceli bir yolla özür dilemek için tasarlanmış, aşamalı bir etkileşim sunan tek sayfalık bir web sitesidir. 

"Hayır" seçeneğini her tıkladığında kedi daha çok üzülür, butonlar yer değiştirir ve sonunda "Evet"ten başka seçenek kalmaz! ❤️

## 🔗 Canlı Önizleme
Projeyi buraya tıklayarak tarayıcınızda görüntüleyebilirsiniz: 
👉 **[https://sorry-my-girlfriend.vercel.app/](https://sorry-my-girlfriend.vercel.app/)**

---

## ✨ Özellikler

- **Aşamalı Hikaye:** 5 farklı aşamadan oluşan dinamik içerik ve mesajlar.
- **Duygusal CSS Kedisi:** Saf CSS ile çizilmiş, aşamalara göre kulaklarını düşüren, gözyaşı döken veya mutlu olan animatif kedi.
- **Akıllı Kaçan Buton:** Fare yaklaştığında yumuşak bir ivmeyle kaçan "Hayır" butonu.
- **Kaçış Yok!:** "Hayır"a basılmaya devam edilirse "Evet" butonu tüm ekranı kaplar.
- **Konfigürasyon Desteği:** `config.js` üzerinden tüm metinler, renkler ve hız ayarları kolayca değiştirilebilir.
- **Kalp Yağmuru:** Mutlu sona ulaşıldığında ekranda beliren konfeti tadında kalp animasyonları.

## 🚀 Hızlı Başlangıç

Projeyi yerelde çalıştırmak için:

1. Bu depoyu indirin veya kodları kopyalayın.
2. `index.html` dosyasını herhangi bir modern tarayıcıda (Chrome, Safari, Edge vb.) açın.

## 📂 Dosya Yapısı

- `index.html`: Projenin iskeleti ve HTML yapısı.
- `style.css`: Pembe temalı soft tasarım ve kedi animasyonları.
- `script.js`: Buton mekaniği, kaçış algoritması ve aşama yönetimi.
- `config.js`: Özelleştirilebilir ayarlar (Metinler, Renkler, Hızlar).

## ⚙️ Özelleştirme

`config.js` dosyasını açarak projeyi kendinize göre kişiselleştirebilirsiniz:

```javascript
const CONFIG = {
    colors: {
        deepPink: "#f06292", // Ana buton rengi
    },
    settings: {
        noBtnMoveDistance: 200, // Butonun kaçış mesafesi
    },
    final: {
        text: "Beni Affedeceğini Biliyordum! ❤️", // Final mesajı
    }
};