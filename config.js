const CONFIG = {
    // Görsel Ayarlar
    colors: {
        background: "#fff0f3",
        cardBackground: "#ffffff",
        softPink: "#fce4ec",
        deepPink: "#f06292",
        textPrimary: "#d81b60"
    },
    // Animasyon ve Mekanik Ayarlar
    settings: {
        noBtnEscapeDistance: 200, // Mouse ne kadar yaklaşınca kaçsın (px)
        noBtnMoveDistance: 300,   // Tek seferde ne kadar uzağa kaçsın (px)
        heartSymbols: ['❤️', '💖', '💗', '🌸'],
        heartInterval: 150        // Kalp yağma sıklığı (ms)
    },
    // Aşama Metinleri
    stages: [
        {
            id: 1,
            text: "Özür dilerim... <br>Beni affeder misin?",
            catClass: ""
        },
        {
            id: 2,
            text: "Gerçekten mi? <br>Çok üzüldüm şu an...",
            catClass: "extra-sad"
        },
        {
            id: 3,
            text: "Lütfen bir daha düşün... <br>Bak kalbim kırılıyor.",
            catClass: "extra-sad"
        },
        {
            id: 4,
            text: "Tamam öyle olsun! <br>Yakalayabilirsen basarsın!",
            catClass: "extra-sad"
        }
    ],
    // Mutlu Son Ekranı
    final: {
        text: "Beni Affedeceğini Biliyordum! ❤️",
        subText: "Dünyanın en mutlu insanıyım şu an!"
    }
};