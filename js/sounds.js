
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // BACKGROUND MUSIC
    // =========================

    const gameScreen = document.getElementById("game-screen");
    const bgm = document.getElementById("home-bgm");

    if (gameScreen && bgm) {

        bgm.volume = 0.1;

        // เริ่มเพลงเมื่อผู้เล่นคลิกหน้าเกมครั้งแรก
        gameScreen.addEventListener("click", () => {

            if (bgm.paused) {
                bgm.play().catch(error => {
                    console.error("BGM Error:", error);
                });
            }

        }, { once: true });
    }


    // =========================
    // SPIN SOUND EFFECT
    // =========================

    const spinButton = document.getElementById("spin-button");

    const spinSound = new Audio(
        "assets/sounds/spin-click/spin-click.mp3"
    );

    spinSound.volume = 0.6;
    spinSound.preload = "auto";

    if (spinButton) {

        spinButton.addEventListener("click", () => {

            spinSound.currentTime = 0;

            spinSound.play().catch(error => {
                console.error("Spin Sound Error:", error);
            });

        });

    } else {
        console.warn("ไม่พบปุ่ม spin-button");
    }

});
