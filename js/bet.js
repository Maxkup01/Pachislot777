// ==================================
// PACHINKO 777 - BET SYSTEM
// ==================================

// ค่าเดิมพันเริ่มต้น
let bet = 100;

// การเพิ่ม/ลด BET
const betStep = 50;

// ขอบเขตการเดิมพัน
const maxBet = 500;
const minBet = 50;

// ดึง Element จาก HTML
const betMinus = document.getElementById("bet-minus");
const betPlus = document.getElementById("bet-plus");
const betValue = document.getElementById("bet-value");

// แสดง BET บนหน้าจอ
function updateBetDisplay() {
    betValue.textContent = bet;
}

// ลด BET
function decreaseBet() {

    if (isSpinning) return;

    if (bet > minBet) {
        bet -= betStep;
        updateBetDisplay();
    }
}

// เพิ่ม BET
function increaseBet() {

    if (isSpinning) return;

    if (bet < maxBet) {
        bet += betStep;
        updateBetDisplay();
    }
}

// เชื่อมปุ่ม BET
betMinus.addEventListener("click", decreaseBet);
betPlus.addEventListener("click", increaseBet);

// แสดงค่า BET เริ่มต้น
updateBetDisplay();