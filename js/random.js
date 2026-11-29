
/* ================================== */
/* PACHINKO 777 - RANDOM SYSTEM       */
/* ================================== */

// สุ่มประเภทผลลัพธ์ตามเปอร์เซ็นต์
function randomOutcomeType() {

    if (!validateOutcomeOdds()) {
        throw new Error("Invalid Outcome Odds");
    }

    if (!Array.isArray(symbols) || symbols.length < 3) {
        throw new Error("ต้องมีสัญลักษณ์อย่างน้อย 3 แบบ");
    }

    const random = Math.random() * 100;

    let cumulative = 0;

    const outcomes = [
        { type: "jackpot777", rate: OUTCOME_ODDS.jackpot777 },
        { type: "threeMatch", rate: OUTCOME_ODDS.threeMatch },
        { type: "twoMatch", rate: OUTCOME_ODDS.twoMatch },
        { type: "noMatch", rate: OUTCOME_ODDS.noMatch }
    ];

    for (const outcome of outcomes) {

        cumulative += outcome.rate;

        if (random < cumulative) {
            return outcome.type;
        }
    }

    throw new Error("ไม่สามารถสุ่มประเภทผลลัพธ์ได้");
}


// สุ่ม index ของสัญลักษณ์
function randomSymbolIndex() {
    return Math.floor(Math.random() * symbols.length);
}


// สุ่มผลลัพธ์ทั้ง 3 ช่อง
function randomResult() {

    const outcomeType = randomOutcomeType();

    let result = [];

    // 777
    if (outcomeType === "jackpot777") {

        result = [0, 0, 0];

    }

    // สามสัญลักษณ์เหมือนกัน แต่ไม่ใช่ 777
    else if (outcomeType === "threeMatch") {

        const symbol = 1 + Math.floor(
            Math.random() * (symbols.length - 1)
        );

        result = [symbol, symbol, symbol];

    }

    // เหมือนกัน 2 ช่อง
    else if (outcomeType === "twoMatch") {

        const pairSymbol = randomSymbolIndex();

        const otherSymbol = (
            pairSymbol + 1 +
            Math.floor(Math.random() * (symbols.length - 1))
        ) % symbols.length;

        const differentPosition =
            Math.floor(Math.random() * 3);

        result = [pairSymbol, pairSymbol, pairSymbol];

        result[differentPosition] = otherSymbol;

    }

    // ไม่เหมือนกันทั้ง 3 ช่อง
    else if (outcomeType === "noMatch") {

        const availableSymbols = [
            ...Array(symbols.length).keys()
        ];

        // สับลำดับสัญลักษณ์
        for (let i = availableSymbols.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [
                availableSymbols[i],
                availableSymbols[j]
            ] = [
                    availableSymbols[j],
                    availableSymbols[i]
                ];
        }

        result = availableSymbols.slice(0, 3);

    }

    return result;
}
