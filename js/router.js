/* =========================================================
   ROUTER: switches pages using the URL (#about, #work...)
   so the browser back button works too
   ========================================================= */

App.router = (function () {
  const cfg = App.config;
  const pages = ["home", "about", "work", "contact"];

  function show(page) {
    if (!pages.includes(page)) page = "home";

    document.querySelectorAll(".page").forEach((section) => {
      section.classList.toggle("is-active", section.dataset.pageId === page);
    });

    document.querySelectorAll(".tab").forEach((tab) => {
      if (tab.dataset.page === page) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });

    document.getElementById("window").classList.toggle("is-home", page === "home");
    document.getElementById("status-text").textContent = cfg.pageNames[page] || "";
    document.getElementById("content").scrollTop = 0;

    if (page === "home") App.typewriter.run();
    else App.typewriter.stop();
  }

  function current() {
    return location.hash.replace("#", "") || "home";
  }

  function init() {
    // Any element with data-page="..." navigates there
    document.addEventListener("click", (event) => {
      const el = event.target.closest("[data-page]");
      if (!el) return;
      const page = el.dataset.page;
      if (page === "home") history.pushState(null, "", location.pathname);
      else location.hash = page;
      show(page);
    });

    window.addEventListener("hashchange", () => show(current()));
    window.addEventListener("popstate", () => show(current()));
    show(current());
  }

  return { init, show };
})();
