
function runOddsSimulation(totalRounds = 10000) {

    const results = {
        jackpot777: 0,
        threeMatch: 0,
        twoMatch: 0,
        noMatch: 0
    };

    for (let i = 0; i < totalRounds; i++) {

        // สุ่มสัญลักษณ์ทั้ง 3 ช่องจริง
        const symbolsResult = randomResult();

        // ตรวจประเภทจากสัญลักษณ์ที่ได้
        const uniqueSymbols = new Set(symbolsResult);

        if (
            symbolsResult[0] === 0 &&
            symbolsResult[1] === 0 &&
            symbolsResult[2] === 0
        ) {
            results.jackpot777++;
        }

        else if (uniqueSymbols.size === 1) {
            results.threeMatch++;
        }

        else if (uniqueSymbols.size === 2) {
            results.twoMatch++;
        }

        else if (uniqueSymbols.size === 3) {
            results.noMatch++;
        }

        else {
            throw new Error("Invalid Result: " + symbolsResult);
        }
    }

    console.log("========== FULL RESULT TEST ==========");
    console.log("TOTAL ROUNDS:", totalRounds);

    for (const type in results) {

        const actualPercent =
            results[type] / totalRounds * 100;

        console.log(
            type,
            "| Target:", OUTCOME_ODDS[type] + "%",
            "| Actual:", actualPercent.toFixed(2) + "%",
            "| Count:", results[type]
        );
    }

    console.log("======================================");

    return results;
}
