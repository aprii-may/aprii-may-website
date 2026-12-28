/* =========================================================
   CONFIG: swap sound files, speeds and page names here
   ========================================================= */

window.App = window.App || {};

App.config = {
  // Click sounds. A button uses one with data-sound="name" in index.html.
  sounds: {
    tab:    "assets/sounds/tab.mp3",     // About / Work / Contact tabs
    open:   "assets/sounds/open.mp3",    // folder
    close:  "assets/sounds/close.mp3",   // [ x ]
    toggle: "assets/sounds/toggle.mp3",  // sun/moon + speaker
    click:  "assets/sounds/click.mp3"    // general buttons / links
  },
  soundVolume: 0.6,                      // 0 to 1

  // Background music (bunny, desktop only)
  music: "assets/music/placeholder-music.mp3",
  musicVolume: 0.35,

  // Typing animation on the home page (loops forever)
  typingSpeed: 220,         // ms per letter while typing (higher = slower)
  deletingSpeed: 110,       // ms per letter while erasing
  holdTime: 3000,           // ms the full text stays before erasing
  pauseBeforeRetype: 900,   // ms of blank pause before typing again
  typingStartDelay: 400,    // ms before the very first letter

  // Text shown in the bottom status bar for each page
  pageNames: {
    home: "",
    about: "About",
    work: "Work",
    contact: "Contact"
  }
};
