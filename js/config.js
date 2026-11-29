// ==================================
// PACHINKO 777 - GAME CONFIG
// ==================================

// รายชื่อภาพสัญลักษณ์ทั้ง 8 ภาพ
const symbols = [
    "assets/img/Coin/1.png",
    "assets/img/Coin/2.png",
    "assets/img/Coin/3.png",
    "assets/img/Coin/4.png",
    "assets/img/Coin/5.png",
    "assets/img/Coin/6.png",
    "assets/img/Coin/7.png",
    "assets/img/Coin/8.png"
];

// จำนวนช่องสล็อต
const SLOT_COUNT = 3;

// ความเร็วในการเปลี่ยนภาพระหว่างหมุน
const SPIN_INTERVAL = 80;

// ระยะเวลาหยุดของสล็อตแต่ละช่อง
const STOP_TIMES = [1200, 1800, 2400];


/* OUTCOME ODDS - อัตราการออกผลลัพธ์ */

const OUTCOME_ODDS = {
    jackpot777: 1,    // ออก 777
    threeMatch: 5,    // สัญลักษณ์เหมือนกัน 3 ช่องแบบอื่น
    twoMatch: 30,     // เหมือนกัน 2 ช่อง
    noMatch: 64       // ไม่เหมือนกันทั้ง 3 ช่อง
};


/* ตรวจสอบความถูกต้องของอัตราการออกผลลัพธ์ */

function validateOutcomeOdds() {
    const totalOdds =
        OUTCOME_ODDS.jackpot777 +
        OUTCOME_ODDS.threeMatch +
        OUTCOME_ODDS.twoMatch +
        OUTCOME_ODDS.noMatch;

    if (totalOdds !== 100) {
        console.error(
            `OUTCOME ODDS ERROR: รวมได้ ${totalOdds}% ต้องเท่ากับ 100%`
        );

        return false;
    }

    console.log("OUTCOME ODDS: 100% - VALID");
    return true;
}

