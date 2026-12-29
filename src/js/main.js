const gameArea = document.getElementById("gameArea");
const player = document.getElementById("player");
const scoreVal = document.getElementById("scoreVal");
const bestVal = document.getElementById("bestVal");
const livesVal = document.getElementById("livesVal");
const startScreen = document.getElementById("startScreen");
const gameOverScreen = document.getElementById("gameOverScreen");
const finalScore = document.getElementById("finalScore");

let score = 0;
let bestScore = Number(localStorage.getItem("shawarmaBest")) || 0;
let lives = 3;
let isPlaying = false;
let playerX = 0;
let spawnInterval = null;
let gameLoopId = null;
let items = [];

bestVal.textContent = bestScore;

const foodTypes = [
  { emoji: "🌯", points: 10, type: "good" },
  { emoji: "🥟", points: 10, type: "good" },
  { emoji: "🍔", points: 10, type: "good" },
  { emoji: "🍕", points: 15, type: "good" },
  { emoji: "🍢", points: 30, type: "bonus" },
  { emoji: "🌶️", points: 0, type: "bad" }
];

function resetPlayer() {
  playerX = gameArea.clientWidth / 2;
  player.style.left = playerX + "px";
}

function movePlayer(clientX) {
  if (!isPlaying) return;
  const rect = gameArea.getBoundingClientRect();
  let x = clientX - rect.left;
  const halfWidth = player.offsetWidth / 2;

  if (x < halfWidth) x = halfWidth;
  if (x > rect.width - halfWidth) x = rect.width - halfWidth;

  playerX = x;
  player.style.left = playerX + "px";
}

gameArea.addEventListener("mousemove", (e) => movePlayer(e.clientX));
gameArea.addEventListener("touchmove", (e) => {
  e.preventDefault();
  movePlayer(e.touches[0].clientX);
}, { passive: false });

document.addEventListener("keydown", (e) => {
  if (!isPlaying) return;
  const step = 35;
  const halfWidth = player.offsetWidth / 2;
  if (e.key === "ArrowLeft") {
    playerX = Math.max(halfWidth, playerX - step);
  } else if (e.key === "ArrowRight") {
    playerX = Math.min(gameArea.clientWidth - halfWidth, playerX + step);
  }
  player.style.left = playerX + "px";
});

function spawnItem() {
  if (!isPlaying) return;
  const randomFood = foodTypes[Math.floor(Math.random() * foodTypes.length)];
  const el = document.createElement("div");
  el.className = "item";
  el.textContent = randomFood.emoji;

  const x = 25 + Math.random() * (gameArea.clientWidth - 65);
  el.style.left = x + "px";
  gameArea.appendChild(el);

  const speed = 3 + Math.min(5, score / 100) + Math.random() * 1.5;

  items.push({
    el: el,
    x: x,
    y: -45,
    speed: speed,
    data: randomFood
  });
}

function showPopup(x, y, text, color) {
  const pop = document.createElement("div");
  pop.className = "popup";
  pop.textContent = text;
  pop.style.left = x + "px";
  pop.style.top = y + "px";
  pop.style.color = color;
  gameArea.appendChild(pop);
  setTimeout(() => pop.remove(), 700);
}

function updateGame() {
  if (!isPlaying) return;

  const playerRect = player.getBoundingClientRect();

  for (let i = items.length - 1; i >= 0; i--) {
    const item = items[i];
    item.y += item.speed;
    item.el.style.top = item.y + "px";

    const itemRect = item.el.getBoundingClientRect();

    const isCaught =
      itemRect.bottom >= playerRect.top &&
      itemRect.top <= playerRect.bottom &&
      itemRect.right >= playerRect.left &&
      itemRect.left <= playerRect.right;

    if (isCaught) {
      if (item.data.type === "bad") {
        lives--;
        updateLives();
        showPopup(item.x, item.y, "-1 ❤️", "#ff3b30");
      } else {
        score += item.data.points;
        scoreVal.textContent = score;
        const color = item.data.type === "bonus" ? "#ffcc00" : "#34c759";
        showPopup(item.x, item.y, "+" + item.data.points, color);
      }

      item.el.remove();
      items.splice(i, 1);

      if (lives <= 0) {
        endGame();
        return;
      }
      continue;
    }

    if (item.y > gameArea.clientHeight) {
      item.el.remove();
      items.splice(i, 1);
    }
  }

  gameLoopId = requestAnimationFrame(updateGame);
}

function updateLives() {
  livesVal.textContent = "❤️".repeat(Math.max(0, lives)) + "🖤".repeat(Math.max(0, 3 - lives));
}

function startGame() {
  score = 0;
  lives = 3;
  scoreVal.textContent = "0";
  updateLives();

  items.forEach((item) => item.el.remove());
  items = [];

  resetPlayer();
  startScreen.classList.add("hidden");
  gameOverScreen.classList.add("hidden");
  isPlaying = true;

  spawnInterval = setInterval(spawnItem, 750);
  gameLoopId = requestAnimationFrame(updateGame);
}

function endGame() {
  isPlaying = false;
  clearInterval(spawnInterval);
  cancelAnimationFrame(gameLoopId);

  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem("shawarmaBest", bestScore);
    bestVal.textContent = bestScore;
  }

  finalScore.textContent = score;
  gameOverScreen.classList.remove("hidden");
}

// Переключение вкладок
document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-page").forEach((p) => p.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));

    document.getElementById("page-" + btn.dataset.tab).classList.add("active");
    btn.classList.add("active");

    if (btn.dataset.tab === "rules" && isPlaying) {
      endGame();
    }
  });
});

document.getElementById("startBtn").addEventListener("click", startGame);
document.getElementById("restartBtn").addEventListener("click", startGame);

resetPlayer();