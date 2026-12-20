const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let history = [];
let currentRound = 1;
let demoCoins = 1000;

function makeResult() {
  const number = Math.floor(Math.random() * 10);
  const color = number === 0 || number === 5 ? "Violet" : number % 2 === 0 ? "Red" : "Green";
  return { round: currentRound++, number, color, time: new Date().toISOString() };
}

app.get("/api/state", (_req, res) => {
  res.json({ demoOnly: true, demoCoins, nextRound: currentRound, history: history.slice(0, 20) });
});

// Demo-only play: no deposits, withdrawals, cash prizes, or real-money wagering.
app.post("/api/demo/play", (req, res) => {
  const { choice } = req.body || {};
  if (!["Red", "Green", "Violet", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"].includes(String(choice))) {
    return res.status(400).json({ error: "Invalid demo choice" });
  }
  const result = makeResult();
  history.unshift(result);
  history = history.slice(0, 50);
  // No coins are staked or awarded. This is a free result simulator.
  res.json({ result, demoCoins, message: "Free demo round completed." });
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(PORT, () => console.log(`9K Club demo running at http://localhost:${PORT}`));
