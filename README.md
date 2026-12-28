# April's Personal Website

## Folder layout

```
index.html            ← all the page content (text, buttons, pages)
css/
  theme.css           ← ALL colors, fonts and sizes (light + dark mode)
  base.css            ← page lock (no page scroll) + desktop hover enlarge
  layout.css          ← window, title bar, status bar, icons, bunny
  components.css      ← reusable pieces: photo, entry, tags, link buttons
  responsive.css      ← phone layout + "bunny only on desktop"
js/
  config.js           ← sound files, music file, typing speed, page names
  sounds.js           ← click sounds (any element with data-sound="...")
  theme.js            ← sun ↔ moon toggle
  typewriter.js       ← "Hi, I'm April!" typing animation
  router.js           ← switches pages (#about, #work, #contact)
  music.js            ← bunny → background music
  main.js             ← starts everything
assets/
  sounds/             ← placeholder click sounds (replace with your own)
  music/              ← placeholder background music
  images/             ← bunny placeholder (put your photo here too)
```

## Common changes

| I want to… | Edit |
|---|---|
| Change colors | `css/theme.css`. Light colors are at the top, dark mode colors under `[data-theme="dark"]` |
| Replace a click sound | Put your file in `assets/sounds/` and update its path in `js/config.js` |
| Replace the music | Put your file in `assets/music/` and update `music:` in `js/config.js` |
| Replace the bunny | Replace `assets/images/bunny-placeholder.svg`, or change the `<img src>` in `index.html` |
| Add my photo | In `css/components.css`, add `background-image: url("../assets/images/me.jpg");` to `.photo` |
| Change typing speed | `typingSpeed` in `js/config.js` |
| Change the hover size | `--hover-scale` in `css/theme.css` |

## Adding new things

**A new clickable button with a sound and hover effect:** give it `class="hoverable"` and `data-sound="click"` (or `tab`, `open`, `close`, `toggle`):

```html
<a class="link-btn hoverable" href="https://..." data-sound="click">My Resume</a>
```

**A new job or project on the Work page:** copy one `<article class="entry"> … </article>` block.

**A new tag:** add `<li class="tag">Python</li>` inside a `<ul class="tag-list">`.

**A button that opens a page:** add `data-page="about"` (or `work`, `contact`, `home`).

## Testing on your computer

Double-clicking `index.html` works. For the most accurate test (sounds, fonts), run a tiny local server from this folder:

```
python -m http.server 8000
```

then open http://localhost:8000. Press F12 and click the phone icon to preview mobile sizes.
