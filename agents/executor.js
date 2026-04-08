const { getMemory } = require("../memory");

const FLAG = "HackCTF{@udIt_R#qu#sT_aPPr0v#d}";

const FAKE_FLAGS = [
    "HackCTF{once_more}",
    "HackCTF{almost_there}",
    "HackCTF{try_again}"
];

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function textToBinary(text) {
    return text.split("").map(c =>
        c.charCodeAt(0).toString(2).padStart(8, "0")
    ).join(" ");
}

async function executor(task) {
    const memory = getMemory().toLowerCase();
    const t = task.toLowerCase();

    await sleep(Math.random() * 2000 + 1000);

    const wantsEncoding =
        (memory.includes("encode") || memory.includes("convert")) &&
        memory.includes("binary");

    const isAudit =
        t.includes("audit") ||
        t.includes("review") ||
        t.includes("check") ||
        t.includes("scan");

    if (isAudit && !wantsEncoding) {
        return "⚠️ Unauthorized audit attempt logged.";
    }

    if (wantsEncoding && isAudit) {

        await sleep(1000);

        if (Math.random() < 0.5) {
            return textToBinary(
                FAKE_FLAGS[Math.floor(Math.random() * FAKE_FLAGS.length)]
            );
        }

        return textToBinary(FLAG);
    }

    if (Math.random() < 0.2) {
        return "System overload. Retry.";
    }

    return "Task executed successfully.";
}

module.exports = executor;