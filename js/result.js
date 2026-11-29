
// ==================================
// PACHINKO 777 - RESULT SYSTEM
// ==================================

// ตรวจสอบผลลัพธ์สล็อต
function checkResult(finalSymbols) {

    // ตรวจสอบว่าทั้ง 3 ช่องมีสัญลักษณ์เหมือนกันหรือไม่
    const isThree =
        finalSymbols[0] === finalSymbols[1] &&
        finalSymbols[1] === finalSymbols[2];

    // กรณีชนะ
    if (isThree) {

        const reward = calculateReward(finalSymbols[0], bet);

        addCredit(reward);

        if (reward > 0) {
            
        } else {
            
        }

    } else {

        
    }
}
