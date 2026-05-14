# ◈ ClipBoard — Personal Soundboard

A sleek, browser-based soundboard for organizing and playing your SFX, music loops, and audio clips. No server required — just open `index.html` and go.

---

## 📁 Project Structure

```
clipboard/
├── index.html        ← The app (open this in your browser)
├── style.css         ← All the visual styling (don't need to touch this)
├── script.js         ← App logic: play, search, filter (don't need to touch this)
├── sounds.js         ← ✏️ YOUR FILE — add/remove sounds here
└── audio/
    ├── intro/
    ├── outro/
    ├── whoosh/
    ├── clicks/
    ├── music/
    └── other/        ← (create this folder if needed)
```

---

## 🚀 Getting Started

1. Download or clone the project folder.
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari).
3. That's it — the board loads instantly with the demo sounds.

> ⚠️ **Local file note:** Some browsers block audio when opening files directly from your desktop. If sounds don't play, try using a simple local server. With VS Code, install the **Live Server** extension and click *Go Live*. Alternatively, run `npx serve .` in the project folder if you have Node.js.

---

## ➕ Adding Your Own Sounds

**This is the only thing you need to do.** Everything else is automatic.

### Step 1 — Drop in your audio file

Copy your `.mp3` or `.wav` into the matching subfolder inside `audio/`:

| Category | Folder |
|----------|--------|
| Intro    | `audio/intro/` |
| Outro    | `audio/outro/` |
| Whoosh   | `audio/whoosh/` |
| Clicks   | `audio/clicks/` |
| Music    | `audio/music/` |
| Anything else | `audio/other/` |

### Step 2 — Register it in `sounds.js`

Open `sounds.js` and add an entry to the `SOUNDS` array:

```js
{
  id: 6,                                   // next number in the list
  name: "My Cool Whoosh",                  // name shown on the card
  cat: "whoosh",                           // category (see table above)
  file: "audio/whoosh/my-cool-whoosh.mp3", // path from index.html
  tags: ["swoosh", "fast"],                // keywords for search
  license: "CC0",                          // where you got it (for your records)
},
```

### Step 3 — Refresh the browser

Save `sounds.js`, switch back to the browser, and hit **Refresh**. Your new card appears immediately.

---

## ❌ Removing a Sound

In `sounds.js`, delete the `{ ... }` block for that sound. Save and refresh.

---

## 🔍 Using the App

| Feature | How it works |
|---------|-------------|
| **Play** | Click a card or the **Play** button |
| **Stop** | Click **■ Stop** in the now-playing bar at the bottom |
| **Search** | Type in the search bar — matches name, tags, and category |
| **Clear search** | Click the **×** button that appears inside the search bar |
| **Filter by category** | Click any pill button (Intro, Outro, Whoosh, etc.) |
| **Download** | Click the download icon (↓) on any card |

---

## 🎨 Customising the Look

All colours are CSS variables at the top of `style.css`. The main ones to tweak:

```css
--accent-1: #7C6EFA;   /* primary purple */
--accent-2: #A78BFA;   /* lighter purple highlight */
--bg-base:  #080810;   /* page background */
```

Change these to any hex colour and everything (buttons, pills, glows, gradients) updates automatically.

### Swapping the Logo

In `index.html`, find this comment:

```html
<!-- Replace with: <img src="yourlogo.png" class="sb-logo-img" /> -->
```

Replace the `<div class="logo-placeholder">...</div>` block directly below it with your own `<img>` tag.

---

## 📂 Adding a New Category

1. Create a new subfolder: `audio/yourcategory/`
2. Add a filter pill in `index.html`:
   ```html
   <button class="pill" data-cat="yourcategory">Your Category</button>
   ```
3. Use `"cat": "yourcategory"` in your `sounds.js` entries.

---

## 🛠️ Troubleshooting

| Problem | Fix |
|---------|-----|
| Sound doesn't play | Check the `file` path in `sounds.js` matches the actual filename exactly (case-sensitive) |
| Card doesn't appear | Make sure the new entry in `sounds.js` has a comma after the closing `}` |
| All sounds missing | You may need a local server — see the *Getting Started* note above |
| Download doesn't work | Same path issue as above; verify the file exists in the `audio/` folder |
