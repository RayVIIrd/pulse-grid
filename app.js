const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

const I18N = {
  es: {
    eyebrow: "DESAFÍO DIARIO",
    headline: "Reacciona rápido y sube en el ranking",
    subtitle: "Toca los cuadros iluminados antes de que se acabe el tiempo.",
    best: "Mejor",
    lives: "Vidas",
    play: "Jugar ahora",
    watchAd: "+1 vida (Anuncio)",
    rankingTitle: "Top Ranking",
    season: "Semanal",
    score: "Puntos",
    time: "Tiempo",
    exit: "Salir",
    noLives: "Sin vidas. Mira un anuncio para continuar.",
    adReward: "¡+1 vida desbloqueada!",
    gameOver: "Tiempo terminado. Puntos:"
  },
  en: {
    eyebrow: "DAILY CHALLENGE",
    headline: "React fast and climb the leaderboard",
    subtitle: "Tap the glowing tiles before time runs out.",
    best: "Best",
    lives: "Lives",
    play: "Play now",
    watchAd: "+1 life (Ad)",
    rankingTitle: "Top Leaderboard",
    season: "Weekly",
    score: "Score",
    time: "Time",
    exit: "Exit",
    noLives: "No lives left. Watch an ad to continue.",
    adReward: "+1 life unlocked!",
    gameOver: "Time's up. Score:"
  }
};

// Detecta idioma de Telegram automáticamente
const tgLang = tg?.initDataUnsafe?.user?.language_code?.slice(0, 2);
let currentLang = localStorage.getItem("lang") || (I18N[tgLang] ? tgLang : "es");
let bestScore = Number(localStorage.getItem("bestScore") || 0);
let lives = Number(localStorage.getItem("lives") || 3);
let score = 0;
let timeLeft = 20;
let activeTile = -1;
let timerId = null;

const playerName = tg?.initDataUnsafe?.user?.first_name || "Player";

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

function renderHome() {
  document.getElementById("home-best").textContent = bestScore;
  document.getElementById("home-lives").textContent = lives;
  const mockTop = [
    { name: "Alex", pts: Math.max(28, bestScore + 3) },
    { name: playerName, pts: bestScore },
    { name: "Nora", pts: 19 },
    { name: "Leo", pts: 14 }
  ].sort((a, b) => b.pts - a.pts);

  const list = document.getElementById("leaderboard");
  list.innerHTML = mockTop
    .map((p, i) => `<li><span>#${i + 1} ${p.name}</span><strong>${p.pts}</strong></li>`)
    .join("");
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function lightRandomTile() {
  const tiles = document.querySelectorAll(".tile");
  tiles.forEach((t) => t.classList.remove("lit"));
  let next = Math.floor(Math.random() * 9);
  if (next === activeTile) next = (next + 1) % 9;
  activeTile = next;
  tiles[activeTile].classList.add("lit");
}

function buildGrid() {
  const grid = document.getElementById("grid");
  grid.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const tile = document.createElement("button");
    tile.className = "tile";
    tile.onclick = () => {
      if (i === activeTile) {
        score++;
        document.getElementById("game-score").textContent = score;
        tg?.HapticFeedback?.impactOccurred("light");
        lightRandomTile();
      }
    };
    grid.appendChild(tile);
  }
}

function startGame() {
  if (lives <= 0) {
    tg?.showAlert ? tg.showAlert(I18N[currentLang].noLives) : alert(I18N[currentLang].noLives);
    return;
  }
  lives--;
  localStorage.setItem("lives", lives);
  score = 0;
  timeLeft = 20;
  document.getElementById("game-score").textContent = score;
  document.getElementById("game-time").textContent = `${timeLeft}s`;
  buildGrid();
  lightRandomTile();
  showScreen("screen-game");

  clearInterval(timerId);
  timerId = setInterval(() => {
    timeLeft--;
    document.getElementById("game-time").textContent = `${timeLeft}s`;
    if (timeLeft <= 0) endGame();
  }, 1000);
}

function endGame() {
  clearInterval(timerId);
  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem("bestScore", bestScore);
  }
  const msg = `${I18N[currentLang].gameOver} ${score}`;
  tg?.showAlert ? tg.showAlert(msg) : alert(msg);
  renderHome();
  showScreen("screen-home");
}

function watchRewardedAd() {
  // Aquí conectas el SDK real de AdsGram o Monetag.
  // Ejemplo AdsGram: AdController.show().then(() => { ... })
  lives++;
  localStorage.setItem("lives", lives);
  renderHome();
  tg?.showAlert ? tg.showAlert(I18N[currentLang].adReward) : alert(I18N[currentLang].adReward);
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});
document.getElementById("btn-play").addEventListener("click", startGame);
document.getElementById("btn-ad").addEventListener("click", watchRewardedAd);
document.getElementById("btn-back").addEventListener("click", () => {
  clearInterval(timerId);
  renderHome();
  showScreen("screen-home");
});

applyLanguage(currentLang);
renderHome();