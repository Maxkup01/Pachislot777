
/* ================================== */
/* PACHINKO 777 - MAIN GAME CONTROLLER */
/* ================================== */

// สถานะเกม
let isSpinning = false;

// ปุ่ม SPIN
const spinButton = document.getElementById("spin-button");

// ผลลัพธ์สล็อตทั้ง 3 ช่อง
let finalSymbols = [null, null, null];

// เริ่มเกม
function spinGame() {

    // ป้องกันการกด SPIN ซ้ำ
    if (isSpinning) return;

    // ตรวจสอบเครดิต
    if (!hasEnoughCredit(bet)) {
        alert("NOT ENOUGH CREDIT!");
        return;
    }

    // ตรวจสอบเรทก่อนเริ่มเกม
    if (!validateOutcomeOdds()) {
        alert("INVALID OUTCOME ODDS!");
        return;
    }

    // สุ่มผลลัพธ์ใหม่ทุกครั้งที่กด SPIN
    const targetSymbols = randomResult();
    console.log("TARGET SYMBOLS:", targetSymbols);

    // เริ่มหมุน
    isSpinning = true;

    // รีเซ็ตผลลัพธ์สล็อต
    finalSymbols = [null, null, null];

    // หักเครดิตตามเดิมพัน
    spendCredit(bet);

    // ปิดปุ่ม SPIN
    spinButton.disabled = true;

    // เวลาหยุดสล็อตแต่ละช่อง
    const stopTimes = STOP_TIMES;

    // เก็บ interval ของแต่ละช่อง
    const slotIntervals = [];

    // เริ่มหมุนทั้ง 3 ช่อง
    for (let i = 0; i < SLOT_COUNT; i++) {

        slotIntervals[i] = startSlot(i);

        // เริ่มชะลอความเร็วก่อนหยุด 600ms
        setTimeout(() => {
            slowSlot(i);
        }, Math.max(0, stopTimes[i] - 600));

        setTimeout(() => {

            finalSymbols[i] = stopSlot(
                i,
                slotIntervals[i],
                targetSymbols[i]
            );

            // เมื่อสล็อตช่องสุดท้ายหยุด
            if (i === SLOT_COUNT - 1) {

                // ตรวจสอบผลแพ้ชนะ
                checkResult(finalSymbols);
                console.log("FINAL SYMBOLS:", finalSymbols);

                // ปลดล็อกเกม
                isSpinning = false;
                spinButton.disabled = false;

                console.log("SPIN COMPLETE");
                console.log("RESULT:", finalSymbols);
            }

        }, stopTimes[i]);
    }
}

// เชื่อมปุ่ม SPIN
spinButton.addEventListener("click", spinGame);
