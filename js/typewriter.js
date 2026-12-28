/* =========================================================
   TYPEWRITER: types "Hi, I'm April!" one letter at a time,
   holds, erases, and repeats in a slow loop.
   Speeds are set in js/config.js
   ========================================================= */

App.typewriter = (function () {
  const cfg = App.config;
  let timer = null;

  function reveal(show) {
    document.querySelectorAll(".page-home .reveal").forEach((el, i) => {
      if (show) setTimeout(() => el.classList.add("is-visible"), i * 160);
      else el.classList.remove("is-visible");
    });
  }

  function stop() {
    clearTimeout(timer);
  }

  function run() {
    const el = document.getElementById("typed");
    const text = el.dataset.text;
    stop();
    el.textContent = "";
    reveal(false);

    // People who turn on "reduce motion" just see the full text
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = text;
      reveal(true);
      return;
    }

    let i = 0;
    let firstTime = true;

    function type() {
      el.textContent = text.slice(0, ++i);
      if (i < text.length) {
        // a slightly longer pause after punctuation feels natural
        const pause = /[,!.]/.test(text[i - 1]) ? cfg.typingSpeed * 2 : cfg.typingSpeed;
        timer = setTimeout(type, pause);
      } else {
        if (firstTime) { reveal(true); firstTime = false; } // subtitle + folder stay visible
        timer = setTimeout(erase, cfg.holdTime);
      }
    }

    function erase() {
      el.textContent = text.slice(0, --i);
      if (i > 0) timer = setTimeout(erase, cfg.deletingSpeed);
      else timer = setTimeout(type, cfg.pauseBeforeRetype);
    }

    timer = setTimeout(type, cfg.typingStartDelay);
  }

  return { run, stop };
})();
