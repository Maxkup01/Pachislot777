/* ================================== */
/* PACHINKO 777 - SLOT SYSTEM         */
/* ================================== */

// ดึงช่องสล็อตทั้ง 3 ช่อง
const slots = [
    document.getElementById("slot-1"),
    document.getElementById("slot-2"),
    document.getElementById("slot-3")
];

// ดึงหน้าต่างสล็อต
const slotWindows = document.querySelectorAll(".slot-window");

// เก็บ Timer ของแต่ละสล็อต
const slotAnimationTimers = [];
const slotSlowTimers = [[], [], []];

// เก็บ index ปัจจุบันของแต่ละช่อง เพื่อให้ไหลเรียง 1 -> 2 -> ... -> 8 -> 1 ต่อเนื่อง
const currentReelIndices = [0, 0, 0];

// เลื่อนภาพทีละลำดับ 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> 8 วนลูปไปเรื่อยๆ
function getNextSequentialSymbol(index) {
    currentReelIndices[index] = (currentReelIndices[index] + 1) % symbols.length;
    return symbols[currentReelIndices[index]];
}

// เริ่ม Animation การหมุน
function startSlot(index) {

    slotWindows[index].classList.remove("slowing");
    slotWindows[index].classList.remove("landing");
    slotWindows[index].classList.add("spinning");

    clearInterval(slotAnimationTimers[index]);

    // ไหลภาพเรียงลำดับจาก 1 ถึง 8 วนไปเรื่อยๆ
    slotAnimationTimers[index] = setInterval(() => {
        slots[index].src = getNextSequentialSymbol(index);
    }, SPIN_INTERVAL);

    return index;
}

// เริ่มชะลอความเร็วสล็อต
function slowSlot(index) {

    slotWindows[index].classList.add("slowing");

    // ล้าง timer ชะลอเก่าก่อน (ถ้ามี)
    slotSlowTimers[index].forEach(timerId => clearTimeout(timerId));
    slotSlowTimers[index] = [];

    const slowSpeeds = [110, 150, 170];

    slowSpeeds.forEach((speed, step) => {

        const timerId = setTimeout(() => {

            // หากสล็อตหยุดแล้ว ไม่ต้องเปลี่ยนความเร็ว
            if (!slotWindows[index].classList.contains("spinning")) {
                return;
            }

            clearInterval(slotAnimationTimers[index]);

            slotAnimationTimers[index] = setInterval(() => {
                slots[index].src = getNextSequentialSymbol(index);
            }, speed);

        }, step * 180);

        slotSlowTimers[index].push(timerId);
    });
}

// หยุดสล็อตและกำหนดผลลัพธ์
function stopSlot(index, interval, targetIndex = null) {

    clearInterval(slotAnimationTimers[index]);

    slotSlowTimers[index].forEach(timerId => clearTimeout(timerId));
    slotSlowTimers[index] = [];

    const finalIndex = targetIndex ?? randomSymbolIndex();

    // แสดงผลลัพธ์จริงเมื่อถึงเวลาหยุดเท่านั้น
    slots[index].src = symbols[finalIndex];
    currentReelIndices[index] = finalIndex;

    slotWindows[index].classList.remove("spinning");
    slotWindows[index].classList.remove("slowing");
    slotWindows[index].classList.add("landing");

    // Animation ตอนภาพลงจอด
    setTimeout(() => {
        slotWindows[index].classList.remove("landing");
    }, 350);

    return finalIndex;
}