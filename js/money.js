// ==================================
// PACHINKO 777 - MONEY SYSTEM
// ==================================

// เครดิตเริ่มต้น
let credit = 1000;

// ดึงตัวแสดงเครดิตจาก HTML
const creditValue = document.getElementById("credit-value");

// แสดงเครดิตบนหน้าจอ
function updateCreditDisplay() {
    creditValue.textContent = credit;
}

// ตรวจสอบว่าเครดิตเพียงพอหรือไม่
function hasEnoughCredit(amount) {
    return credit >= amount;
}

// หักเครดิต
function spendCredit(amount) {

    if (!hasEnoughCredit(amount)) {
        return false;
    }

    credit -= amount;
    updateCreditDisplay();

    return true;
}

// เพิ่มเครดิต
function addCredit(amount) {

    credit += amount;
    updateCreditDisplay();

}

// แสดงเครดิตเริ่มต้น
updateCreditDisplay();