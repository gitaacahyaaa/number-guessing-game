"use strict";

const LEVELS = {
  easy:   { max: 50,  attempts: 10 },
  normal: { max: 100, attempts: 7 },
  hard:   { max: 500, attempts: 9 },
};

const el = {
  subtitle: document.getElementById("subtitle"),
  feedback: document.getElementById("feedback"),
  input: document.getElementById("guessInput"),
  guessBtn: document.getElementById("guessBtn"),
  newGameBtn: document.getElementById("newGameBtn"),
  attemptsLeft: document.getElementById("attemptsLeft"),
  history: document.getElementById("history"),
  best: document.getElementById("best"),
  zoneLow: document.getElementById("zoneLow"),
  zoneLive: document.getElementById("zoneLive"),
  zoneHigh: document.getElementById("zoneHigh"),
  minLabel: document.getElementById("minLabel"),
  maxLabel: document.getElementById("maxLabel"),
  liveLabel: document.getElementById("liveLabel"),
};

let level, secret, low, high, attemptsLeft, used, over;

function bestKey() { return "number-guessing-best-" + level; }

function loadBest() {
  try {
    const v = localStorage.getItem(bestKey());
    el.best.textContent = v ? v + " tries" : "–";
  } catch { el.best.textContent = "–"; }
}

function saveBest(tries) {
  try {
    const current = Number(localStorage.getItem(bestKey()));
    if (!current || tries < current) localStorage.setItem(bestKey(), tries);
  } catch { /* storage unavailable: ignore */ }
  loadBest();
}

function renderRuler(max) {
  const span = max;
  const lowPct = ((low - 1) / span) * 100;
  const highPct = ((max - high) / span) * 100;
  el.zoneLow.style.width = lowPct + "%";
  el.zoneHigh.style.width = highPct + "%";
  el.zoneLive.style.width = 100 - lowPct - highPct + "%";
  el.minLabel.textContent = 1;
  el.maxLabel.textContent = max;
  el.liveLabel.textContent = low === high ? String(low) : low + " – " + high;
}

function setFeedback(text, cls) {
  el.feedback.textContent = text;
  el.feedback.className = "feedback" + (cls ? " " + cls : "");
}

function endGame() {
  over = true;
  el.input.disabled = true;
  el.guessBtn.disabled = true;
}

function newGame() {
  level = document.querySelector('input[name="level"]:checked').value;
  const { max, attempts } = LEVELS[level];
  secret = Math.floor(Math.random() * max) + 1;
  low = 1;
  high = max;
  attemptsLeft = attempts;
  used = 0;
  over = false;

  el.subtitle.textContent = "I'm thinking of a number between 1 and " + max + ".";
  el.attemptsLeft.textContent = attemptsLeft;
  el.history.innerHTML = "";
  el.input.value = "";
  el.input.disabled = false;
  el.guessBtn.disabled = false;
  el.input.min = 1;
  el.input.max = max;
  setFeedback("Enter your first guess.");
  renderRuler(max);
  loadBest();
  el.input.focus();
}

function addHistory(n, cls) {
  const li = document.createElement("li");
  li.textContent = n;
  li.className = cls;
  el.history.appendChild(li);
}

function guess() {
  if (over) return;
  const max = LEVELS[level].max;
  const raw = el.input.value.trim();
  const n = Number(raw);

  if (raw === "" || !Number.isInteger(n) || n < 1 || n > max) {
    setFeedback("Enter a whole number from 1 to " + max + ".");
    el.input.select();
    return;
  }
  if (el.history.textContent.split(/\D+/).includes(String(n)) && n !== secret) {
    setFeedback("You already tried " + n + ". Pick a different number.");
    el.input.select();
    return;
  }

  used++;
  attemptsLeft--;
  el.attemptsLeft.textContent = attemptsLeft;

  if (n === secret) {
    addHistory(n, "hit");
    low = high = n;
    renderRuler(max);
    setFeedback("Correct! You got it in " + used + (used === 1 ? " try." : " tries."), "win");
    saveBest(used);
    endGame();
    return;
  }

  if (n < secret) {
    low = Math.max(low, n + 1);
    addHistory(n, "low");
    setFeedback(n + " is too low. Go higher.");
  } else {
    high = Math.min(high, n - 1);
    addHistory(n, "high");
    setFeedback(n + " is too high. Go lower.");
  }
  renderRuler(max);

  if (attemptsLeft === 0) {
    setFeedback("Out of tries. The number was " + secret + ".", "lose");
    endGame();
    return;
  }

  el.input.value = "";
  el.input.focus();
}

el.guessBtn.addEventListener("click", guess);
el.input.addEventListener("keydown", (e) => { if (e.key === "Enter") guess(); });
el.newGameBtn.addEventListener("click", newGame);
document.querySelectorAll('input[name="level"]').forEach((r) => r.addEventListener("change", newGame));

newGame();
