document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    const cat = document.getElementById('cat');
    const mouth = document.getElementById('mouth');
    const mainText = document.getElementById('mainText');

    let stage = 1;
    let yesScale = 1;
    let noScale = 1;

    // Hayır Butonu İşlemleri
    noBtn.addEventListener('click', () => {
        if (stage < 4) {
            const currentConfig = CONFIG.stages[stage]; // Bir sonraki aşamanın konfigürasyonu
            mainText.innerHTML = currentConfig.text;

            if (stage === 1) {
                mouth.classList.add('sad-mouth');
                cat.classList.add('extra-sad');
            }

            if (stage >= 2) {
                yesScale += 0.5;
                noScale -= 0.2;
                updateButtonScales();
            }

            if (stage === 3) {
                noBtn.classList.add('run-away');
            }

            stage++;
        } else {
            // Stage 4 ve sonrası (Büyüme aşaması)
            stage++;
            yesScale += 1.5;
            updateButtonScales();

            if (yesScale > 10) {
                makeYesButtonFullscreen();
            }
        }
    });

    // Kaçma Mantığı
    document.addEventListener('mousemove', (e) => {
        if (stage === 4) {
            const btnRect = noBtn.getBoundingClientRect();
            const distance = Math.hypot(
                e.clientX - (btnRect.left + btnRect.width / 2),
                e.clientY - (btnRect.top + btnRect.height / 2)
            );

            if (distance < CONFIG.settings.noBtnEscapeDistance) {
                const angle = Math.atan2(
                    (btnRect.top + btnRect.height / 2) - e.clientY,
                    (btnRect.left + btnRect.width / 2) - e.clientX
                );

                let newX = e.clientX + Math.cos(angle) * CONFIG.settings.noBtnMoveDistance;
                let newY = e.clientY + Math.sin(angle) * CONFIG.settings.noBtnMoveDistance;

                // Sınır Kontrolü
                newX = Math.max(50, Math.min(newX, window.innerWidth - 100));
                newY = Math.max(50, Math.min(newY, window.innerHeight - 100));

                noBtn.style.left = `${newX}px`;
                noBtn.style.top = `${newY}px`;
            }
        }
    });

    // Evet Butonu (Mutlu Son)
    yesBtn.addEventListener('click', () => {
        showFinalScreen();
    });

    // Yardımcı Fonksiyonlar
    function updateButtonScales() {
        yesBtn.style.transform = `scale(${yesScale})`;
        noBtn.style.transform = `scale(${noScale})`;
    }

    function makeYesButtonFullscreen() {
        // Hayır butonunu tamamen ortadan kaldırıyoruz
        noBtn.style.display = 'none';

        yesBtn.style.position = 'fixed';
        yesBtn.style.top = '0';
        yesBtn.style.left = '0';
        yesBtn.style.width = '100vw';
        yesBtn.style.height = '100vh';
        yesBtn.style.borderRadius = '0';
        yesBtn.style.zIndex = '9999'; // En üstte olduğundan emin olalım
        yesBtn.style.fontSize = '50px';
        yesBtn.innerHTML = "EVET!";
    }

    function showFinalScreen() {
        document.body.innerHTML = `
            <div style="text-align:center; display:flex; flex-direction:column; align-items:center;">
                <div class="cat happy-animation" style="background: var(--soft-pink) !important;">
                    <div class="ear left"></div>
                    <div class="ear right"></div>
                    <div class="eye left" style="height:5px; border-radius:10px 10px 0 0; background:transparent; border:3px solid #444; border-bottom:none;"></div>
                    <div class="eye right" style="height:5px; border-radius:10px 10px 0 0; background:transparent; border:3px solid #444; border-bottom:none;"></div>
                    <div class="mouth" style="height:15px; width:25px; border-bottom:3px solid #444;"></div>
                </div>
                <h1 style="font-size:40px; color:${CONFIG.colors.textPrimary}; margin-top:20px;">
                    ${CONFIG.final.text}<br>
                    <span style="font-size:20px;">${CONFIG.final.subText}</span>
                </h1>
            </div>
        `;
        setInterval(createHeart, CONFIG.settings.heartInterval);
    }

    function createHeart() {
        const heart = document.createElement('div');
        const symbols = CONFIG.settings.heartSymbols;
        heart.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
        heart.className = 'heart-rain';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '-20px';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 3000);
    }
});