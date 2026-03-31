const { invoke } = window.__TAURI__.core;

const scoreDisplay = document.getElementById("scoreDisplay");
const scoreInput = document.getElementById("scoreInput");
const editIcon = document.getElementById("editIcon");
const addBtn = document.getElementById("addBtn");
const resetBtn = document.getElementById("resetBtn");

let score = 0;

function render() {
  scoreDisplay.textContent = score;
}

async function saveScore() {
  await invoke("set_score", { value: score });
}

async function loadScore() {
  score = await invoke("get_score");
  render();
}

/* ---- +1 with animation ---- */

addBtn.addEventListener("click", () => {
  score++;
  render();
  saveScore();

  scoreDisplay.classList.remove("pop");
  void scoreDisplay.offsetWidth;
  scoreDisplay.classList.add("pop");

  spawnFloatingPlus();
  spawnSparkles();
});

function spawnFloatingPlus() {
  const el = document.createElement("div");
  el.className = "floating-plus";
  el.textContent = "+1";

  const rect = scoreDisplay.getBoundingClientRect();
  el.style.left = rect.left + rect.width / 2 - 16 + "px";
  el.style.top = rect.top - 10 + "px";

  document.body.appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}

const sparkleColors = ["#fd79a8", "#6c5ce7", "#ffeaa7", "#55efc4", "#74b9ff"];

function spawnSparkles() {
  const rect = scoreDisplay.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  for (let i = 0; i < 6; i++) {
    const dot = document.createElement("div");
    dot.className = "sparkle";
    dot.style.background =
      sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
    dot.style.left = cx + "px";
    dot.style.top = cy + "px";

    const angle = Math.random() * Math.PI * 2;
    const dist = 30 + Math.random() * 40;
    dot.style.setProperty("--sx", Math.cos(angle) * dist + "px");
    dot.style.setProperty("--sy", Math.sin(angle) * dist + "px");

    document.body.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove());
  }
}

/* ---- reset ---- */

resetBtn.addEventListener("click", () => {
  score = 0;
  render();
  saveScore();
});

/* ---- inline edit ---- */

editIcon.addEventListener("click", (e) => {
  e.stopPropagation();
  enterEditMode();
});

function enterEditMode() {
  scoreDisplay.style.display = "none";
  editIcon.style.display = "none";
  scoreInput.value = score;
  scoreInput.classList.add("active");
  scoreInput.focus();
  scoreInput.select();
}

function exitEditMode() {
  const val = parseInt(scoreInput.value, 10);
  if (!isNaN(val) && val >= 0) {
    score = val;
  }
  scoreInput.classList.remove("active");
  scoreDisplay.style.display = "";
  editIcon.style.display = "";
  render();
  saveScore();
}

scoreInput.addEventListener("blur", exitEditMode);

scoreInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    scoreInput.blur();
  }
  if (e.key === "Escape") {
    scoreInput.value = score;
    scoreInput.blur();
  }
});

loadScore();
