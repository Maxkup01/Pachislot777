
/* PACHINKO 777 - EVA MASCOT */

const mascot = document.getElementById("mascot");

const mascotSequence = [3, 2, 4, 5];
let mascotClickIndex = 0;

const mascotIdleTime = 3000;
const mascotMotionTime = 450;

let mascotResetTimer = null;
let mascotSequenceTimer = null;
let mascotIsReacting = false;


// เปลี่ยนภาพ EVA
function setMascotImage(imageNumber) {
    mascot.src = `assets/img/EVA/${imageNumber}.png`;
}


// เล่น Animation ตอนขยับ
function playMascotAnimation(animationClass) {
    mascot.classList.remove(
        "mascot-pop",
        "mascot-motion",
        "mascot-lose"
    );

    void mascot.offsetWidth;
    mascot.classList.add(animationClass);
}


// กลับสู่ภาพเริ่มต้น
function resetMascot() {
    clearTimeout(mascotResetTimer);
    clearTimeout(mascotSequenceTimer);

    mascot.src = "assets/img/EVA/1.png";
    mascotClickIndex = 0;
    mascotIsReacting = false;

    mascot.classList.remove(
        "mascot-pop",
        "mascot-motion",
        "mascot-lose"
    );
}


// ตั้งเวลาให้ EVA กลับภาพเริ่มต้น
function startMascotIdleTimer() {
    clearTimeout(mascotResetTimer);

    mascotResetTimer = setTimeout(function () {
        resetMascot();
    }, mascotIdleTime);
}


// เล่นภาพต่อเนื่องตามลำดับ
function playMascotSequence(images) {
    clearTimeout(mascotResetTimer);
    clearTimeout(mascotSequenceTimer);

    mascotIsReacting = true;
    mascotClickIndex = 0;

    let index = 0;

    function showNextImage() {
        setMascotImage(images[index]);
        playMascotAnimation("mascot-motion");

        index++;

        if (index < images.length) {
            mascotSequenceTimer = setTimeout(
                showNextImage,
                mascotMotionTime
            );
        } else {
            mascotIsReacting = false;
            startMascotIdleTimer();
        }
    }

    showNextImage();
}


// ชนะทั่วไป: ภาพ 9 → 8
function playMascotWin() {
    playMascotSequence([9, 8]);
}


// ชนะ 777: ภาพ 9 → 8 → 7
function playMascotJackpot() {
    playMascotSequence([9, 8, 7]);
}


// แพ้: มีโอกาส 5% แสดงภาพ 10
function playMascotLose() {
    clearTimeout(mascotResetTimer);
    clearTimeout(mascotSequenceTimer);

    mascotIsReacting = false;
    mascotClickIndex = 0;

    const randomChance = Math.random();

    if (randomChance < 0.05) {
        setMascotImage(10);
        playMascotAnimation("mascot-lose");
        startMascotIdleTimer();
    } else {
        resetMascot();
    }
}


// ได้ Coin/8.png ครบสามช่อง: แสดงภาพ 12
function playMascotCoinEight() {
    clearTimeout(mascotResetTimer);
    clearTimeout(mascotSequenceTimer);

    mascotIsReacting = false;
    mascotClickIndex = 0;

    setMascotImage(12);
    startMascotIdleTimer();
}


// ระบบคลิก EVA แบบเดิม
mascot.addEventListener("click", function () {

    // ไม่ให้คลิกแทรกระหว่าง EVA กำลังแสดงท่าทางผลเกม
    if (mascotIsReacting) return;

    clearTimeout(mascotResetTimer);

    const nextImage = mascotSequence[mascotClickIndex];

    setMascotImage(nextImage);
    playMascotAnimation("mascot-pop");

    mascotClickIndex++;

    if (mascotClickIndex >= mascotSequence.length) {
        mascotClickIndex = mascotSequence.length - 1;
    }

    startMascotIdleTimer();
});
