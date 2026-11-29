// ตารางรางวัลของเกมสล็อต
const rewardRules = {

    0: { type: "multiply", value: 300, name: "7" },
    1: { type: "multiply", value: 30, name: "BELL" },
    2: { type: "multiply", value: 3, name: "CHERRY" },
    3: { type: "multiply", value: 0.5, name: "BLUE ORB" },
    4: { type: "fixed", value: 30, name: "STAR" },
    5: { type: "multiply", value: 1.5, name: "SAKURA" },
    6: { type: "fixed", value: 3, name: "PETAL" },
    7: { type: "fixed", value: 0, name: "BAR" }

};


// คำนวณเงินรางวัล
function calculateReward(symbolIndex, betAmount) {

    const rule = rewardRules[symbolIndex];

    if (!rule) return 0;

    if (rule.type === "multiply") {
        return betAmount * rule.value;
    }

    if (rule.type === "fixed") {
        return rule.value;
    }

    return 0;
}