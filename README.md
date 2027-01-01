# ryan wang — personal site

Plain HTML, CSS and JavaScript. No build step, no npm. Open `index.html` in a
browser to see it; merging to `main` publishes it.

## Add a project

1. Open `data.js`. The comment at the top has a blank project block: copy it
   into the `projects` list. Projects show in the order they're listed, so put
   your strongest first.
2. Fill it in. Only `title`, `slug`, `hook` and `skills` are required. Delete
   what you don't need.
3. Put its photos in `assets/`, about 1600px wide at most (phones take huge
   photos), and list them under `media`. The first is big and
   the rest sit below it; with more than three, the popout goes wide. Photos are cropped to 4:3 unless you give their `ratio`.
4. For the home page card, put an 800x600 picture in `assets/cards/` and name it in `card`.
   Without one, the first photo is used. `card` can also hold a shorter title, a silent
   looping video, or `cutout: true` for a picture with a see-through background.

That's all. The home page card, the popout and its link follow by
themselves.

- **Its link** is `https://wangjmryan.github.io/#<slug>`, so you can send
  someone straight to one project. Don't change a slug after sharing it.
- **Experience and About me** come after the projects in `data.js`. About me is made of
  tiles and photos.
- **A video** goes in `media` as `video: "assets/clip.mp4"`, with `image` as the
  still frame shown before someone presses play. Keep clips to a few MB.
- **A 3D model** goes in `media` as `model: "assets/part.stl"` (binary STL),
  with `image` as the picture used where 3D doesn't work.
  The Stirling engine also has `runs: true`: `js/stirling.js` says how its parts
  move, and depends on that exact STL, so don't swap the file without updating it.
  The robot arm has `runs: "arm"`, which does the same with `js/arm.js`.

To check for typos and missing photos, run `node tools/check.js`.

If the page goes blank after an edit, you almost certainly have a missing comma
or quote in `data.js`. Press F12 → Console: it shows the line number.

## Where things are

| File | What it's for |
|---|---|
| `data.js` | **Everything under the tabs**: projects, experience, About me |
| `css/style.css` | All styling. Colours are at the top, light and dark |
| `js/main.js` | Turns `data.js` into the page |
| `js/stirling.js` | How the Stirling engine's wheel, rods and piston move |
| `js/arm.js` | How the robot arm's claw, wrist and forearm move |
| `index.html` | Your name, bio and links, plus the title and link-preview text |
| `js/count.js` | GoatCounter's visit counter (their file, unchanged). Your site code is in `index.html` |
| `404.html` | "Page not found", self-contained |
| `assets/` | Résumé, photos, videos, icon, link-preview image |
| `fonts/` | Familjen Grotesk, self-hosted (SIL Open Font License) |
| `tools/` | A check for `data.js`, and templates for the link-preview image and home-screen icon |

Link previews (what shows when you paste the URL into LinkedIn or Discord) are
read by bots that **don't run JavaScript**, so the `<title>`, `description` and
`og:*` tags in `index.html` are written by hand. If you change your bio, update
them too. If you change the picture, give it a new file name, because those
sites remember the old one.

## Publishing on GitHub Pages

1. Create a repo named exactly **`wangjmryan.github.io`** and upload this
   folder's contents (so `index.html` is at the top level).
2. Repo → Settings → Pages → *Deploy from a branch* → `main`, `/ (root)`.
3. After a minute it's live at `https://wangjmryan.github.io/`.

If you use a different repo name, the site lives at
`https://wangjmryan.github.io/<repo>/` instead. Then update `og:url` and
`og:image` in `index.html`, and change the `/` paths in `404.html` to
`/<repo>/`.

## Regenerating the link-preview image and icon

Edit `tools/og-image.html`, then from a terminal in this folder run
(Windows):

```
"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --hide-scrollbars --allow-file-access-from-files --window-size=1200,630 --force-device-scale-factor=2 --screenshot="%CD%\assets\link-preview-2x.png" "file:///%CD%/tools/og-image.html"
```

The home-screen icon works the same way with `tools/touch-icon.html`,
`--window-size=180,180` and `assets\apple-touch-icon.png`.

See `DESIGN.md` for the look, so additions stay consistent.
