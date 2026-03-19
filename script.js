document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    const cat = document.getElementById('cat');
    const mouth = document.getElementById('mouth');
    const mainText = document.getElementById('mainText');

    let stage = 1;
    let yesScale = 1;
    let noScale = 1;
    let moveInterval;

    // Mobil Cihaz Tespiti
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;

    // 1. OTOMATİK KAÇIŞ (Sadece Mobil İçin Stage 4'te Çalışır)
    function startAutoMove() {
        if (moveInterval) return;
        noBtn.style.position = 'fixed';
        noBtn.style.transition = "all 0.6s ease-in-out";

        moveInterval = setInterval(() => {
            const btnWidth = noBtn.offsetWidth;
            const btnHeight = noBtn.offsetHeight;
            const newX = Math.random() * (window.innerWidth - btnWidth - 40) + 20;
            const newY = Math.random() * (window.innerHeight - btnHeight - 40) + 20;

            noBtn.style.left = `${newX}px`;
            noBtn.style.top = `${newY}px`;
        }, 700);
    }

    // 2. MASAÜSTÜ MOUSE TAKİBİ (Sadece PC İçin Stage 4'te Çalışır)
    document.addEventListener('mousemove', (e) => {
        if (!isMobile && stage === 4) {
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

                newX = Math.max(50, Math.min(newX, window.innerWidth - 100));
                newY = Math.max(50, Math.min(newY, window.innerHeight - 100));

                noBtn.style.position = 'fixed';
                noBtn.style.left = `${newX}px`;
                noBtn.style.top = `${newY}px`;
            }
        }
    });


    noBtn.addEventListener('click', () => {
        if (stage < 4) {
            const currentConfig = CONFIG.stages[stage];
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
                // 1. Mevcut konumu al (Zıplamayı önlemek için)
                const rect = noBtn.getBoundingClientRect();

                // 2. Fixed moduna al ve konumunu sabitle
                noBtn.style.position = 'fixed';
                noBtn.style.left = `${rect.left}px`;
                noBtn.style.top = `${rect.top}px`;
                noBtn.style.margin = '0';
                noBtn.classList.add('run-away');

                // 3. İLK KAÇIŞI TETİKLE (Kullanıcı daha hamle yapmadan)
                setTimeout(() => {
                    // Rastgele bir yöne ilk kaçış
                    const randomAngle = Math.random() * Math.PI * 2;
                    const moveDist = CONFIG.settings.noBtnMoveDistance;

                    let firstX = rect.left + Math.cos(randomAngle) * moveDist;
                    let firstY = rect.top + Math.sin(randomAngle) * moveDist;

                    // Ekran sınırlarını koru
                    firstX = Math.max(50, Math.min(firstX, window.innerWidth - 150));
                    firstY = Math.max(50, Math.min(firstY, window.innerHeight - 100));

                    noBtn.style.left = `${firstX}px`;
                    noBtn.style.top = `${firstY}px`;

                    // Eğer mobil ise otomatik hareketi bu kaçıştan sonra başlat
                    if (isMobile) {
                        setTimeout(startAutoMove, 600);
                    }
                }, 100); // 100ms gecikme ile ani bir "fırlama" etkisi yaratır
            }
            stage++;
        } else {
            stage++;
            yesScale += 1.5;
            updateButtonScales();
            if (yesScale > 10) makeYesButtonFullscreen();
        }
    });

    yesBtn.addEventListener('click', () => showFinalScreen());

    // YARDIMCI FONKSİYONLAR
    function updateButtonScales() {
        yesBtn.style.transform = `scale(${yesScale})`;
        noBtn.style.transform = `scale(${noScale})`;
    }

    function makeYesButtonFullscreen() {
        if (moveInterval) clearInterval(moveInterval);
        noBtn.style.display = 'none';
        yesBtn.style.position = 'fixed';
        yesBtn.style.top = '0';
        yesBtn.style.left = '0';
        yesBtn.style.width = '100vw';
        yesBtn.style.height = '100vh';
        yesBtn.style.borderRadius = '0';
        yesBtn.style.zIndex = '9999';
        yesBtn.style.fontSize = '50px';
        yesBtn.innerHTML = "EVET!";
    }

    function showFinalScreen() {
        if (moveInterval) clearInterval(moveInterval);
        document.body.innerHTML = `
            <div style="text-align:center; display:flex; flex-direction:column; align-items:center; width:100%;">
                <div class="cat happy-animation" style="background: var(--soft-pink) !important;">
                    <div class="ear left"></div>
                    <div class="ear right"></div>
                    <div class="eye left" style="height:5px; border-radius:10px 10px 0 0; background:transparent; border:3px solid #444; border-bottom:none;"></div>
                    <div class="eye right" style="height:5px; border-radius:10px 10px 0 0; background:transparent; border:3px solid #444; border-bottom:none;"></div>
                    <div class="mouth" style="height:15px; width:25px; border-bottom:3px solid #444;"></div>
                </div>
                <h1 style="font-size:32px; color:${CONFIG.colors.textPrimary}; margin-top:20px; padding:0 20px;">
                    ${CONFIG.final.text}<br>
                    <span style="font-size:20px;">${CONFIG.final.subText}</span>
                </h1>
            </div>
        `;
        setInterval(createHeart, CONFIG.settings.heartInterval);
    }

    function createHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = CONFIG.settings.heartSymbols[Math.floor(Math.random() * CONFIG.settings.heartSymbols.length)];
        heart.className = 'heart-rain';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '-20px';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 3000);
    }
});