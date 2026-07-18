// Syrakopolis Web Edition — audio: real music/win-cheer from the original game
// (extracted from the Unity build) + a few small synthesized UI sound effects.

const Audio2 = (() => {
  let ctx = null;
  let musicOn = true;

  const bgMusic = new Audio("assets/audio/bg-music.m4a");
  bgMusic.loop = true;
  bgMusic.volume = 0.35;

  const winCheer = new Audio("assets/audio/win-cheer.m4a");
  winCheer.volume = 0.7;

  function ensureCtx() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, start, dur, type = "sine", gain = 0.15) {
    const c = ensureCtx();
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(gain, start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(g).connect(c.destination);
    osc.start(start);
    osc.stop(start + dur + 0.05);
  }

  function click() {
    const c = ensureCtx();
    tone(700, c.currentTime, 0.08, "triangle", 0.08);
  }

  function diceRoll() {
    const c = ensureCtx();
    const now = c.currentTime;
    for (let i = 0; i < 7; i++) {
      const t = now + i * 0.07;
      tone(180 + Math.random() * 260, t, 0.06, "square", 0.05);
    }
  }

  function correct() {
    const c = ensureCtx();
    const now = c.currentTime;
    [523.25, 659.25, 783.99].forEach((f, i) => tone(f, now + i * 0.09, 0.25, "sine", 0.13));
  }

  function wrong() {
    const c = ensureCtx();
    const now = c.currentTime;
    tone(220, now, 0.28, "sawtooth", 0.1);
    tone(196, now + 0.12, 0.3, "sawtooth", 0.1);
  }

  function win() {
    if (musicOn) {
      winCheer.currentTime = 0;
      winCheer.play().catch(() => {});
    }
  }

  function startMusic() {
    if (!musicOn) return;
    bgMusic.play().catch(() => {});
  }

  function stopMusic() {
    bgMusic.pause();
  }

  function toggleMusic() {
    musicOn = !musicOn;
    if (musicOn) startMusic();
    else stopMusic();
    return musicOn;
  }

  function isMusicOn() {
    return musicOn;
  }

  return { click, diceRoll, correct, wrong, win, startMusic, stopMusic, toggleMusic, isMusicOn, ensureCtx };
})();
