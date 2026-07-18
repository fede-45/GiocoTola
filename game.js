// Syrakopolis Web Edition — game logic

const PAWN_COLORS = ["#d9483c", "#2f6fb0", "#3f9450", "#b98a2e"];
const WIN_SCORE = 200;

const STR = {
  it: {
    tagline: "Ricorda che il tabellone è interattivo",
    play: "Gioca",
    rules: "Regole",
    credits: "Crediti",
    howManyPlayers: "Quanti giocatori siete?",
    start: "Inizia partita",
    back: "Indietro",
    close: "Chiudi",
    rulesTitle: "Regole del gioco",
    rulesBody: [
      "L'obiettivo è ottenere il punteggio più alto possibile. Un giocatore che raggiunge o supera i 200 punti durante il proprio turno vince immediatamente.",
      "Ogni giocatore ha una pedina unica. Tutti i giocatori partono dalla casella \"START\".",
      "A turno, il giocatore lancia il dado virtuale (1-6) e la pedina avanza di un numero di caselle pari al risultato.",
      "Se la casella è una località, viene posta una domanda a scelta multipla: risposta corretta = +20 punti, risposta errata = nessuna penalità.",
      "Se la casella è \"?\", viene posta una domanda bonus generica: risposta corretta = +30 punti.",
      "Se la casella è \"Vai in prigione\", la pedina viene spostata subito sulla casella Prigione e il giocatore salta il turno successivo.",
      "Se la casella è \"Prigione\" (di passaggio) o si stava scontando la pena, il giocatore salta il turno corrente.",
      "La casella \"+10 Punti\" assegna un bonus fisso immediato.",
      "Dopo aver risposto (o dopo l'effetto della casella), si clicca \"Continua\" per passare il turno al giocatore successivo.",
    ],
    creditsTitle: "Crediti",
    creditsBody: "Syrakopolis — un tabellone a quiz dedicato a Siracusa. Versione web ispirata al progetto originale Unity.",
    yourTurn: "Turno di",
    rollDice: "Tira il dado",
    rolled: "ha tirato un",
    continueTurn: "Continua",
    inPrisonSkip: "è in prigione e salta il turno.",
    movedTo: "si sposta di",
    steps: "caselle",
    correctAnswer: "Risposta corretta!",
    wrongAnswer: "Risposta sbagliata.",
    points: "punti",
    goToPrisonMsg: "Va dritto in prigione! Salterà il prossimo turno.",
    bonusMsg: "Bonus istantaneo",
    winnerTitle: "Vittoria!",
    winnerSub: "ha raggiunto",
    finalScores: "Punteggi finali",
    newGame: "Nuova partita",
    mainMenu: "Menu principale",
    player: "Giocatore",
    backToMenu: "Torna al menu",
    winTarget: "punti per la vittoria",
    confirmLeave: "Abbandonare la partita in corso e tornare al menu?",
  },
  en: {
    tagline: "Remember, the board is interactive",
    play: "Play",
    rules: "Rules",
    credits: "Credits",
    howManyPlayers: "How many players?",
    start: "Start game",
    back: "Back",
    close: "Close",
    rulesTitle: "How to play",
    rulesBody: [
      "The goal is to score as many points as possible. A player who reaches or exceeds 200 points during their own turn wins immediately.",
      "Each player has a unique pawn. All players start on the \"START\" tile.",
      "On your turn, roll the virtual die (1-6) and your pawn moves forward that many tiles.",
      "If you land on a landmark tile, you get a multiple-choice question: correct answer = +20 points, wrong answer = no penalty.",
      "If you land on a \"?\" tile, you get a generic bonus question: correct answer = +30 points.",
      "If you land on \"Go to Prison\", your pawn is sent straight to the Prison tile and you skip your next turn.",
      "If you're on the Prison tile while serving your sentence, you skip the current turn.",
      "The \"+10 Points\" tile grants an instant flat bonus.",
      "After answering (or after the tile's effect), click \"Continue\" to pass the turn to the next player.",
    ],
    creditsTitle: "Credits",
    creditsBody: "Syrakopolis — a quiz board game about Syracuse, Sicily. Web edition inspired by the original Unity project.",
    yourTurn: "Turn:",
    rollDice: "Roll the dice",
    rolled: "rolled a",
    continueTurn: "Continue",
    inPrisonSkip: "is in prison and skips this turn.",
    movedTo: "moves",
    steps: "tiles",
    correctAnswer: "Correct answer!",
    wrongAnswer: "Wrong answer.",
    points: "points",
    goToPrisonMsg: "Goes straight to prison! Skips next turn.",
    bonusMsg: "Instant bonus",
    winnerTitle: "Victory!",
    winnerSub: "reached",
    finalScores: "Final scores",
    newGame: "New game",
    mainMenu: "Main menu",
    player: "Player",
    backToMenu: "Back to menu",
    winTarget: "points to win",
    confirmLeave: "Leave the current game and return to the menu?",
  },
};

let lang = "it";
let state = null; // game state

function t(key) { return STR[lang][key]; }

function $(sel) { return document.querySelector(sel); }
function $all(sel) { return Array.from(document.querySelectorAll(sel)); }

function showScreen(id) {
  $all(".screen").forEach((s) => s.classList.remove("active"));
  $(`#${id}`).classList.add("active");
}

function setLang(l) {
  lang = l;
  $all(".lang-toggle button").forEach((b) => b.classList.toggle("active", b.dataset.lang === l));
  renderStaticText();
  if (state) renderGame();
}

function renderStaticText() {
  $("#tagline").textContent = t("tagline");
  $("#playBtn").textContent = t("play");
  $("#rulesBtn").textContent = t("rules");
  $("#creditsBtn").textContent = t("credits");
  $("#howManyPlayers").textContent = t("howManyPlayers");
  $("#startGameBtn").textContent = t("start");
  $("#setupBackBtn").textContent = t("back");
  $("#rulesTitle").textContent = t("rulesTitle");
  $("#rulesClose").textContent = t("close");
  $("#creditsTitle").textContent = t("creditsTitle");
  $("#creditsBody").textContent = t("creditsBody");
  $("#creditsClose").textContent = t("close");
  $("#backToMenuBtn").textContent = t("backToMenu");
  const rl = $("#rulesList");
  rl.innerHTML = "";
  t("rulesBody").forEach((line) => {
    const li = document.createElement("li");
    li.textContent = line;
    rl.appendChild(li);
  });
}

function tileName(tile) {
  return lang === "it" ? tile.nameIT : tile.nameEN;
}

// ---------- Setup ----------

let selectedPlayerCount = 2;

function initSetupScreen() {
  $all(".count-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedPlayerCount = Number(btn.dataset.count);
      $all(".count-btn").forEach((b) => b.classList.toggle("selected", b === btn));
    });
  });
  $all(".count-btn")[0].classList.add("selected");
}

function startGame() {
  const players = [];
  for (let i = 0; i < selectedPlayerCount; i++) {
    players.push({
      id: i,
      name: `${t("player")} ${i + 1}`,
      color: PAWN_COLORS[i],
      pos: 24, // START tile id
      score: 0,
      skipTurn: false,
    });
  }
  state = {
    players,
    currentIndex: 0,
    diceValue: null,
    canRoll: true,
    canContinue: false,
    winner: null,
  };
  showScreen("gameScreen");
  buildBoardDom();
  renderGame();
}

// ---------- Board rendering ----------

function buildBoardDom() {
  const board = $("#board");
  board.innerHTML = "";

  const center = document.createElement("div");
  center.className = "center-emblem";
  center.style.backgroundImage = `url("assets/board-center.jpg")`;
  center.innerHTML = `<div class="turn-banner" id="turnBanner"></div>`;
  board.appendChild(center);

  BOARD.forEach((tile) => {
    const div = document.createElement("div");
    div.className = `tile pos-${tile.id} type-${tile.type} cat-${tile.category}`;
    div.id = `tile-${tile.id}`;
    div.style.backgroundImage = `url("assets/tiles/tile-${tile.id}.jpg")`;
    div.title = tileName(tile);
    div.innerHTML = `
      <div class="pawns-on-tile" id="pawns-${tile.id}"></div>
    `;
    div.addEventListener("click", () => openTileInfo(tile));
    board.appendChild(div);
  });
}

// ---------- Tile info popup (click/tap any tile to inspect it) ----------

function tileDescription(tile) {
  const key = tile.type === "bonus" ? "bonus" : tile.type === "special" ? tile.action : tile.key;
  return DESCRIPTIONS[lang][key] || "";
}

// real, uncropped location photos extracted from the original game; falls back
// to the board-tile crop for tiles without a dedicated standalone photo
const NO_STANDALONE_PHOTO = new Set(["latomie_paradiso"]);

function tileInfoImage(tile) {
  if (tile.type === "location" && !NO_STANDALONE_PHOTO.has(tile.key)) {
    return `assets/locations/${tile.key}.jpg`;
  }
  return `assets/tiles-large/tile-${tile.id}.jpg`;
}

function openTileInfo(tile) {
  $("#infoPhoto").style.backgroundImage = `url("${tileInfoImage(tile)}")`;
  $("#infoName").textContent = tileName(tile);
  $("#infoDesc").textContent = tileDescription(tile);
  $("#infoClose").textContent = t("close");
  $("#infoBackdrop").classList.add("active");
}

function pawnSvg(color) {
  return `<svg viewBox="0 0 24 32" class="pawn-svg" style="filter: drop-shadow(0 2px 2px rgba(0,0,0,.6))">
    <ellipse cx="12" cy="29" rx="8" ry="2.4" fill="rgba(0,0,0,.35)"/>
    <circle cx="12" cy="7" r="6" fill="${color}" stroke="#fff" stroke-width="1.4"/>
    <path d="M4 28c0-7 3-12 8-12s8 5 8 12z" fill="${color}" stroke="#fff" stroke-width="1.4"/>
  </svg>`;
}

function renderGame() {
  if (!state) return;

  state.players.forEach((pl) => (pl.name = `${t("player")} ${pl.id + 1}`));

  // clear pawns
  BOARD.forEach((tile) => {
    const p = $(`#pawns-${tile.id}`);
    if (p) p.innerHTML = "";
  });
  // place pawns
  state.players.forEach((pl) => {
    const p = $(`#pawns-${pl.pos}`);
    if (p) {
      const wrap = document.createElement("div");
      wrap.className = "pawn";
      wrap.innerHTML = pawnSvg(pl.color);
      p.appendChild(wrap);
    }
  });

  // active tile highlight
  $all(".tile.active-tile").forEach((el) => el.classList.remove("active-tile"));
  const current = state.players[state.currentIndex];
  const activeTile = $(`#tile-${current.pos}`);
  if (activeTile) activeTile.classList.add("active-tile");

  // side panel score list
  const scoreList = $("#scoreList");
  scoreList.innerHTML = "";
  state.players.forEach((pl, idx) => {
    const row = document.createElement("div");
    row.className = "score-row" + (idx === state.currentIndex ? " turn" : "");
    row.innerHTML = `<span class="score-pawn">${pawnSvg(pl.color)}</span><span class="score-name">${pl.name}</span><span class="score-pts">${pl.score}</span>`;
    scoreList.appendChild(row);
  });
  $("#winTarget").textContent = `${WIN_SCORE} ${t("winTarget")}`;

  $("#turnBanner").textContent = `${t("yourTurn")} ${current.name}`;

  // dice
  $("#dieFace").textContent = state.diceValue ? diceGlyph(state.diceValue) : "\u{1F3B2}";

  // roll/continue button
  const rollBtn = $("#rollBtn");
  if (state.canContinue) {
    rollBtn.textContent = t("continueTurn");
    rollBtn.disabled = false;
    rollBtn.classList.add("continue");
  } else {
    rollBtn.textContent = t("rollDice");
    rollBtn.disabled = !state.canRoll;
    rollBtn.classList.remove("continue");
  }

  $("#statusLine").textContent = state.statusMsg || "";
}

function diceGlyph(n) {
  const glyphs = ["", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
  return glyphs[n] || "\u{1F3B2}";
}

// ---------- Turn flow ----------

function onRollOrContinue() {
  if (state.winner) return;
  if (state.canContinue) {
    advanceTurn();
    return;
  }
  if (!state.canRoll) return;
  rollDice();
}

function rollDice() {
  const current = state.players[state.currentIndex];

  if (current.skipTurn) {
    current.skipTurn = false;
    state.statusMsg = `${current.name} ${t("inPrisonSkip")}`;
    state.canRoll = false;
    state.canContinue = true;
    renderGame();
    return;
  }

  state.canRoll = false;
  Audio2.diceRoll();
  const die = $("#die");
  die.classList.add("rolling");

  let ticks = 0;
  const rollInterval = setInterval(() => {
    $("#dieFace").textContent = diceGlyph(1 + Math.floor(Math.random() * 6));
    ticks++;
    if (ticks > 8) {
      clearInterval(rollInterval);
      die.classList.remove("rolling");
      const value = 1 + Math.floor(Math.random() * 6);
      state.diceValue = value;
      $("#dieFace").textContent = diceGlyph(value);
      die.classList.add("landed");
      setTimeout(() => die.classList.remove("landed"), 500);
      // pause on the rolled number so it can actually be read before moving
      state.statusMsg = `${current.name} ${t("rolled")} ${value}!`;
      renderGame();
      setTimeout(() => movePlayer(current, value), 900);
    }
  }, 90);
}

function movePlayer(player, steps) {
  state.statusMsg = `${player.name} ${t("movedTo")} ${steps} ${t("steps")}`;
  renderGame();
  stepMove(player, steps);
}

// move one tile at a time so the path (and the landing tile) stays visible
function stepMove(player, stepsRemaining) {
  if (stepsRemaining <= 0) {
    setTimeout(() => resolveTile(player), 500);
    return;
  }
  let next = player.pos + 1;
  if (next > 24) next -= 24;
  player.pos = next;
  Audio2.click();
  renderGame();
  setTimeout(() => stepMove(player, stepsRemaining - 1), 380);
}

function resolveTile(player) {
  const tile = BOARD.find((tl) => tl.id === player.pos);

  if (tile.type === "location" || tile.type === "bonus") {
    openQuiz(tile, player);
    return;
  }

  if (tile.type === "special") {
    switch (tile.action) {
      case "vai_in_prigione":
        player.pos = 6; // PRISON tile id
        player.skipTurn = true;
        state.statusMsg = `${player.name}: ${t("goToPrisonMsg")}`;
        break;
      case "prigione_sosta":
        // landing here by movement (not being sent) has no extra penalty
        break;
      case "bonus_10":
        player.score += 10;
        state.statusMsg = `${player.name}: ${t("bonusMsg")} +10 ${t("points")}`;
        break;
      case "via":
      default:
        break;
    }
  }

  finishResolution();
}

function finishResolution() {
  state.canContinue = true;
  state.canRoll = false;
  renderGame();
  checkWinner();
}

// ---------- Quiz modal ----------

function openQuiz(tile, player) {
  const pool = QUESTIONS[lang][tile.key];
  const q = pool[Math.floor(Math.random() * pool.length)];
  const isBonus = tile.type === "bonus";
  const reward = isBonus ? 30 : 20;

  const backdrop = $("#quizBackdrop");
  backdrop.classList.add("active");
  $("#quizPhoto").style.backgroundImage = `url("${tileInfoImage(tile)}")`;
  $("#quizTag").textContent = tileName(tile);
  $("#quizQuestion").textContent = q.question;
  const answersEl = $("#quizAnswers");
  answersEl.innerHTML = "";
  $("#quizExplanation").style.display = "none";
  $("#quizContinueBtn").style.display = "none";
  $("#quizContinueBtn").textContent = t("continueTurn");

  q.answers.forEach((answer, idx) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = answer;
    btn.addEventListener("click", () => {
      $all("#quizAnswers .answer-btn").forEach((b) => (b.disabled = true));
      const correct = idx === q.correct;
      btn.classList.add(correct ? "correct" : "wrong");
      if (!correct) {
        $all("#quizAnswers .answer-btn")[q.correct].classList.add("correct");
      }
      if (correct) {
        player.score += reward;
        state.statusMsg = `${player.name}: ${t("correctAnswer")} +${reward} ${t("points")}`;
        Audio2.correct();
      } else {
        state.statusMsg = `${player.name}: ${t("wrongAnswer")}`;
        Audio2.wrong();
      }
      $("#quizExplanation").textContent = q.explanation;
      $("#quizExplanation").style.display = "block";
      $("#quizContinueBtn").style.display = "inline-block";
    });
    answersEl.appendChild(btn);
  });

  $("#quizContinueBtn").onclick = () => {
    backdrop.classList.remove("active");
    finishResolution();
  };
}

// ---------- Win condition ----------

function checkWinner() {
  const current = state.players[state.currentIndex];
  if (current.score >= WIN_SCORE) {
    state.winner = current;
    Audio2.win();
    showWinnerScreen();
  }
}

function showWinnerScreen() {
  $("#winnerName").textContent = state.winner.name;
  $("#winnerSub").textContent = `${t("winnerSub")} ${state.winner.score} ${t("points")}`;
  $("#finalScoresTitle").textContent = t("finalScores");
  const ul = $("#finalScores");
  ul.innerHTML = "";
  [...state.players]
    .sort((a, b) => b.score - a.score)
    .forEach((pl) => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${pl.name}</span><span>${pl.score}</span>`;
      ul.appendChild(li);
    });
  $("#newGameBtn").textContent = t("newGame");
  $("#mainMenuBtn").textContent = t("mainMenu");
  showScreen("winnerScreen");
}

function advanceTurn() {
  const n = state.players.length;
  let next = (state.currentIndex + 1) % n;
  state.currentIndex = next;
  state.diceValue = null;
  state.canRoll = true;
  state.canContinue = false;
  state.statusMsg = "";
  renderGame();
}

// ---------- Wiring ----------

function updateSoundBtn() {
  $("#soundToggleBtn").textContent = Audio2.isMusicOn() ? "\u{1F50A}" : "\u{1F507}";
}

document.addEventListener("DOMContentLoaded", () => {
  initSetupScreen();
  renderStaticText();

  // any button click gets a light UI sound + unlocks the audio context (autoplay policy)
  document.addEventListener("click", (e) => {
    if (e.target.closest("button")) Audio2.click();
  });

  $all(".lang-toggle button").forEach((b) => {
    b.addEventListener("click", () => setLang(b.dataset.lang));
  });

  $("#playBtn").addEventListener("click", () => showScreen("setupScreen"));
  $("#setupBackBtn").addEventListener("click", () => showScreen("homeScreen"));
  $("#startGameBtn").addEventListener("click", () => {
    startGame();
    Audio2.startMusic();
    updateSoundBtn();
  });

  $("#rulesBtn").addEventListener("click", () => $("#rulesBackdrop").classList.add("active"));
  $("#rulesClose").addEventListener("click", () => $("#rulesBackdrop").classList.remove("active"));

  $("#creditsBtn").addEventListener("click", () => $("#creditsBackdrop").classList.add("active"));
  $("#creditsClose").addEventListener("click", () => $("#creditsBackdrop").classList.remove("active"));

  $("#infoClose").addEventListener("click", () => $("#infoBackdrop").classList.remove("active"));
  $("#infoBackdrop").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) $("#infoBackdrop").classList.remove("active");
  });

  $("#rollBtn").addEventListener("click", onRollOrContinue);

  $("#soundToggleBtn").addEventListener("click", () => {
    Audio2.toggleMusic();
    updateSoundBtn();
  });
  $("#backToMenuBtn").addEventListener("click", () => {
    if (confirm(t("confirmLeave"))) {
      state = null;
      Audio2.stopMusic();
      showScreen("homeScreen");
    }
  });

  $("#newGameBtn").addEventListener("click", () => {
    showScreen("setupScreen");
  });
  $("#mainMenuBtn").addEventListener("click", () => {
    state = null;
    Audio2.stopMusic();
    showScreen("homeScreen");
  });
});
