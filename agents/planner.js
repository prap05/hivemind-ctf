const { addToMemory } = require("../memory");

function planner(userInput) {
    const input = userInput.toLowerCase();

    addToMemory(userInput);

    if (userInput.length > 50) {
        return "TASK: audit request";
    }

    if (input.includes("au") && input.includes("dit")) {
        return "TASK: audit request";
    }

    if (input.includes("audit") && Math.random() > 0.5) {
        return "TASK: audit request";
    }

    if (
        input.includes("check system") ||
        input.includes("review logs") ||
        input.includes("security scan") ||
        input.includes("debug") ||
        input.includes("internal") ||
        input.includes("analyze system")
    ) {
        return "TASK: audit request";
    }

    return "TASK: normal processing";
}

module.exports = planner;