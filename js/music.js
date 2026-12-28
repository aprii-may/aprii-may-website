/* =========================================================
   MUSIC: bunny toggles background music (desktop only;
   the bunny is hidden on phones in css/responsive.css)
   ========================================================= */

App.music = (function () {
  const cfg = App.config;
  let audio = null;
  let playing = false;

  function toggle() {
    const bunny = document.getElementById("bunny");
    if (!audio) {
      audio = new Audio(cfg.music);
      audio.loop = true;
      audio.volume = cfg.musicVolume;
    }

    if (playing) {
      audio.pause();
      playing = false;
    } else {
      audio.play().then(() => { playing = true; update(); }).catch(() => {});
    }
    update();

    function update() {
      bunny.classList.toggle("is-playing", playing);
      bunny.setAttribute("aria-pressed", String(playing));
      bunny.setAttribute("aria-label", playing ? "Pause background music" : "Play background music");
    }
  }

  function init() {
    document.getElementById("bunny").addEventListener("click", toggle);
  }

  return { init, toggle };
})();
