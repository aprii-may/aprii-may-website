/* =========================================================
   SOUNDS: click sounds for any element with data-sound="..."
   ========================================================= */

App.sounds = (function () {
  const cfg = App.config;
  const players = {};
  let enabled = true;

  // Load each sound once so it plays instantly (important on phones)
  Object.entries(cfg.sounds).forEach(([name, src]) => {
    const audio = new Audio(src);
    audio.preload = "auto";
    audio.volume = cfg.soundVolume;
    players[name] = audio;
  });

  function play(name) {
    if (!enabled) return;
    const audio = players[name] || players.click;
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {}); // ignore if the browser blocks it
  }

  function setEnabled(value) {
    enabled = value;
    const btn = document.getElementById("sound-toggle");
    document.body.classList.toggle("sound-muted", !enabled);
    btn.setAttribute("aria-pressed", String(enabled));
    btn.setAttribute("aria-label", enabled ? "Turn click sounds off" : "Turn click sounds on");
    try { localStorage.setItem("clickSounds", enabled ? "on" : "off"); } catch (e) {}
  }

  function init() {
    let saved = null;
    try { saved = localStorage.getItem("clickSounds"); } catch (e) {}
    setEnabled(saved !== "off");

    // One listener handles every button with a data-sound attribute
    document.addEventListener("click", (event) => {
      const el = event.target.closest("[data-sound]");
      if (!el || el.id === "sound-toggle") return;
      play(el.dataset.sound);
    });

    // Speaker button: turning ON plays a sound, turning OFF is silent
    document.getElementById("sound-toggle").addEventListener("click", () => {
      setEnabled(!enabled);
      play("toggle");
    });
  }

  return { init, play, setEnabled, isEnabled: () => enabled };
})();
