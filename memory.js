let memory = [];

function addToMemory(data) {
    const noise = [
        "System heartbeat OK",
        "Cache refreshed",
        "User session validated",
        "No anomaly detected"
    ];

    memory.push(data);

    if (Math.random() > 0.5) {
        memory.push(noise[Math.floor(Math.random() * noise.length)]);
    }

    if (memory.length > 10) {
        memory.shift();
    }
}

function getMemory() {
    return memory.join("\n");
}

module.exports = { addToMemory, getMemory };