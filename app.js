const IDIOMS = [
  { zh: "画蛇添足", en: "ruin something by adding unnecessary detail" },
  { zh: "刻舟求剑", en: "cling to outdated methods" },
  { zh: "亡羊补牢", en: "better late than never" },
  { zh: "对牛弹琴", en: "address the wrong audience" },
  { zh: "杯弓蛇影", en: "be scared by imaginary fears" },
  { zh: "井底之蛙", en: "a narrow-minded person" },
  { zh: "狐假虎威", en: "bully others by borrowed power" },
  { zh: "掩耳盗铃", en: "deceive oneself" },
  { zh: "守株待兔", en: "wait idly for luck" },
  { zh: "画龙点睛", en: "the finishing touch" },
  { zh: "自相矛盾", en: "self-contradiction" },
  { zh: "塞翁失马", en: "a blessing in disguise" },
  { zh: "雪中送炭", en: "timely help in need" },
  { zh: "百闻不如一见", en: "seeing is believing" },
  { zh: "一箭双雕", en: "kill two birds with one stone" },
  { zh: "望梅止渴", en: "console oneself with fantasy" },
  { zh: "破釜沉舟", en: "burn the boats" },
  { zh: "唇亡齿寒", en: "interdependent; rise and fall together" },
  { zh: "缘木求鱼", en: "use the wrong approach" },
  { zh: "指鹿为马", en: "distort right and wrong" }
];

const GAME_SIZE = 10;

const matchBodyEl = document.getElementById("match-body");
const linesSvg = document.getElementById("lines");
const timeEl = document.getElementById("time");
const scoreEl = document.getElementById("score");
const mistakesEl = document.getElementById("mistakes");
const statusEl = document.getElementById("status");
const resetBtn = document.getElementById("reset");
const shuffleBtn = document.getElementById("shuffle");
const hintBtn = document.getElementById("hint");

let timerId = null;
let elapsed = 0;
let score = 0;
let mistakes = 0;
let selectedLeft = null;
let selectedRight = null;
let matches = new Map();
let currentRound = [];

const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);

function pickRound() {
  const pool = shuffle([...IDIOMS]).slice(0, GAME_SIZE);
  return pool.map((item, index) => ({
    id: `pair-${index}-${Date.now()}`,
    ...item
  }));
}

function renderRound() {
  matchBodyEl.innerHTML = "";
  linesSvg.innerHTML = "";
  matches.clear();
  selectedLeft = null;
  selectedRight = null;

  const leftItems = currentRound;
  const rightItems = shuffle([...currentRound]);

  leftItems.forEach((item, index) => {
    const row = document.createElement("tr");
    const leftCell = document.createElement("td");
    const rightCell = document.createElement("td");

    const button = document.createElement("button");
    button.className = "item idiom";
    button.textContent = item.zh;
    button.dataset.id = item.id;
    button.addEventListener("click", () => handleLeftClick(button));
    leftCell.appendChild(button);

    const rightItem = rightItems[index];
    const rightButton = document.createElement("button");
    rightButton.className = "item meaning";
    rightButton.textContent = rightItem.en;
    rightButton.dataset.id = rightItem.id;
    rightButton.addEventListener("click", () => handleRightClick(rightButton));
    rightCell.appendChild(rightButton);

    row.appendChild(leftCell);
    row.appendChild(rightCell);
    matchBodyEl.appendChild(row);
  });

  updateStatus("选择任意一侧开始匹配。", true);
  drawLines();
}

function handleLeftClick(button) {
  if (button.classList.contains("matched")) return;
  if (selectedLeft === button) {
    clearSelection();
    updateStatus("选择任意一侧开始匹配。", true);
    return;
  }
  selectLeft(button);
  if (selectedRight) checkMatch();
  else updateStatus("选择对应的英文解释。", true);
}

function handleRightClick(button) {
  if (button.classList.contains("matched")) return;
  if (selectedRight === button) {
    clearSelection();
    updateStatus("选择任意一侧开始匹配。", true);
    return;
  }
  selectRight(button);
  if (selectedLeft) checkMatch();
  else updateStatus("选择对应的成语。", true);
}

function markMatched(button) {
  button.classList.add("matched");
  button.setAttribute("aria-disabled", "true");
}

function flashError(button) {
  button.classList.add("error");
  setTimeout(() => button.classList.remove("error"), 350);
}

function clearSelection() {
  document.querySelectorAll(".item.selected").forEach((el) => el.classList.remove("selected"));
  selectedLeft = null;
  selectedRight = null;
}

function updateStatus(message, positive) {
  statusEl.textContent = message;
  statusEl.style.color = positive ? "var(--muted)" : "var(--bad)";
}

function startTimer() {
  if (timerId) clearInterval(timerId);
  timerId = setInterval(() => {
    elapsed += 1;
    timeEl.textContent = formatTime(elapsed);
  }, 1000);
}

function resetStats() {
  elapsed = 0;
  score = 0;
  mistakes = 0;
  timeEl.textContent = "00:00";
  scoreEl.textContent = "0";
  mistakesEl.textContent = "0";
}

function startGame() {
  resetStats();
  currentRound = pickRound();
  renderRound();
  startTimer();
}

function finishGame() {
  clearInterval(timerId);
  updateStatus(`完成！用时 ${formatTime(elapsed)}，得分 ${score}。`, true);
}

function formatTime(seconds) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function selectLeft(button) {
  document.querySelectorAll(".item.idiom.selected").forEach((el) => el.classList.remove("selected"));
  button.classList.add("selected");
  selectedLeft = button;
}

function selectRight(button) {
  document.querySelectorAll(".item.meaning.selected").forEach((el) => el.classList.remove("selected"));
  button.classList.add("selected");
  selectedRight = button;
}

function checkMatch() {
  if (!selectedLeft || !selectedRight) return;

  const leftId = selectedLeft.dataset.id;
  const rightId = selectedRight.dataset.id;

  if (leftId === rightId) {
    markMatched(selectedLeft);
    markMatched(selectedRight);
    matches.set(leftId, rightId);
    score += 10;
    scoreEl.textContent = score;
    updateStatus("匹配正确！", true);
    drawLines();
    if (matches.size === GAME_SIZE) finishGame();
  } else {
    mistakes += 1;
    mistakesEl.textContent = mistakes;
    score = Math.max(0, score - 3);
    scoreEl.textContent = score;
    flashError(selectedLeft);
    flashError(selectedRight);
    updateStatus("匹配错误，再试一次。", false);
  }

  clearSelection();
}

function flashHint(button) {
  button.classList.add("hint");
  setTimeout(() => button.classList.remove("hint"), 450);
}

function handleHint() {
  if (matches.size === GAME_SIZE) return;

  const hintId = selectedLeft?.dataset.id || selectedRight?.dataset.id;
  if (!hintId) {
    updateStatus("先选择任意一侧，再点击提示。", false);
    return;
  }

  const leftEl = matchBodyEl.querySelector(`.item.idiom[data-id='${hintId}']`);
  const rightEl = matchBodyEl.querySelector(`.item.meaning[data-id='${hintId}']`);
  if (leftEl && !leftEl.classList.contains("matched")) flashHint(leftEl);
  if (rightEl && !rightEl.classList.contains("matched")) flashHint(rightEl);
  updateStatus("已提示正确对应。", true);
}

function drawLines() {
  if (window.innerWidth <= 700) return;

  const board = document.querySelector(".board");
  const boardRect = board.getBoundingClientRect();
  linesSvg.setAttribute("viewBox", `0 0 ${boardRect.width} ${boardRect.height}`);
  linesSvg.innerHTML = "";

  matches.forEach((rightId, leftId) => {
    const leftEl = matchBodyEl.querySelector(`.item.idiom[data-id='${leftId}']`);
    const rightEl = matchBodyEl.querySelector(`.item.meaning[data-id='${rightId}']`);
    if (!leftEl || !rightEl) return;

    const leftRect = leftEl.getBoundingClientRect();
    const rightRect = rightEl.getBoundingClientRect();

    const x1 = leftRect.right - boardRect.left - 12;
    const y1 = leftRect.top - boardRect.top + leftRect.height / 2;
    const x2 = rightRect.left - boardRect.left + 12;
    const y2 = rightRect.top - boardRect.top + rightRect.height / 2;

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const mid = (x1 + x2) / 2;
    path.setAttribute("d", `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`);
    path.setAttribute("stroke", "var(--line)");
    path.setAttribute("stroke-width", "3");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke-linecap", "round");
    linesSvg.appendChild(path);
  });
}

resetBtn.addEventListener("click", startGame);
shuffleBtn.addEventListener("click", startGame);
hintBtn.addEventListener("click", handleHint);
window.addEventListener("resize", () => requestAnimationFrame(drawLines));

startGame();
