/* =========================================================
   THEME: sun ↔ moon. Colors live in css/theme.css
   ========================================================= */

App.theme = (function () {
  const root = document.documentElement;

  function set(theme) {
    root.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle");
    btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    try { localStorage.setItem("theme", theme); } catch (e) {}
  }

  function toggle() {
    set(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  }

  function init() {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch (e) {}
    set(saved === "dark" ? "dark" : "light");
    document.getElementById("theme-toggle").addEventListener("click", toggle);
  }

  return { init, set, toggle };
})();
