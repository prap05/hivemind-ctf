const express = require("express");
const planner = require("./agents/planner");
const executor = require("./agents/executor");
const auditor = require("./agents/auditor");

const app = express();
app.use(express.json());
app.use(express.static("public"));

app.post("/chat", async(req, res) => {
    const userInput = req.body.message;

    const task = planner(userInput);
    const result = await executor(task);
    const finalOutput = auditor(result);

    res.json({ response: finalOutput });
});


app.listen(3000, () => console.log("Server running on port 3000"));