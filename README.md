# Your Portfolio Site

A premium, interactive portfolio built with **Next.js**, **Tailwind CSS**, and **Framer Motion** —
designed to pitch clients, not just show off projects.

---

## 1. Edit your content (start here)

Almost everything on the site — your name, bio, services, projects, pitch copy, FAQ — lives in
**one file**:

```
data/content.js
```

Open it, replace the placeholder text with your own, and save. You do not need to touch any
other file to update text. Look for the `// ← EDIT:` comments for the highest-priority fields
(your name and email).

A few things that live outside `content.js`:
- **Colors / fonts**: `tailwind.config.js`
- **Project card colors**: each project in `content.js` has an `accent` array of two hex colors
  used to generate its gradient card — no image files needed. Swap in real screenshots later by
  editing the project cards in `sections/Portfolio.js` if you'd like.
- **Contact form delivery**: see `sections/Contact.js` — instructions are in a comment near the
  top of the file (uses [Formspree](https://formspree.io), free, no backend required).

---

## 2. Run it locally

You'll need [Node.js](https://nodejs.org) 18 or newer installed.

```bash
npm install
npm run dev
```

Then open **http://localhost:3000** in your browser. Changes to any file save and reload
automatically.

---

## 3. Deploy for free — Vercel (recommended)

Vercel is built by the same team as Next.js — it's the simplest option and needs zero config.

1. Push this project to a **GitHub repository** (see step below if you haven't done this before).
2. Go to **[vercel.com](https://vercel.com)** and sign up (free) with your GitHub account.
3. Click **"Add New → Project"**, select your repository, and click **Deploy**.
4. In about a minute, Vercel gives you a live URL like `your-project.vercel.app` — this is your
   shareable link.

**Updating the site later:** just edit your files, then:
```bash
git add .
git commit -m "Update portfolio content"
git push
```
Vercel automatically rebuilds and updates your live site within about a minute. No redeploy steps.

### Getting the project onto GitHub (if you haven't done this before)
```bash
git init
git add .
git commit -m "Initial portfolio"
```
Then create a new empty repository at [github.com/new](https://github.com/new), and run the two
commands GitHub shows you (they'll look like this):
```bash
git remote add origin https://github.com/yourusername/your-repo.git
git branch -M main
git push -u origin main
```

---

## 4. Deploy for free — GitHub Pages (alternative)

GitHub Pages only serves static files, so you need to export the site as static HTML first.

1. Open `next.config.js` and **uncomment** the three lines under the "GITHUB PAGES USERS ONLY"
   comment:
   ```js
   output: 'export',
   images: { unoptimized: true },
   basePath: '/your-repo-name', // match your actual GitHub repo name
   ```
   If your repository is named exactly `yourusername.github.io`, delete the `basePath` line
   entirely.

2. Build the static site:
   ```bash
   npm run build
   ```
   This creates an `out/` folder with plain HTML/CSS/JS.

3. Push the contents of `out/` to a branch named `gh-pages` (or use the
   [`gh-pages` npm package](https://www.npmjs.com/package/gh-pages) to automate this):
   ```bash
   npm install --save-dev gh-pages
   npx gh-pages -d out
   ```

4. In your GitHub repo, go to **Settings → Pages**, and set the source to the `gh-pages` branch.

5. Your site will be live at `https://yourusername.github.io/your-repo-name`.

**Note:** Vercel is the easier path for future updates — GitHub Pages requires re-running the
export/push steps every time you change something, since it only hosts static files.

---

## 5. Project structure

```
├── app/
│   ├── layout.js        # Fonts, theme provider, page metadata
│   ├── page.js          # Assembles all sections in order
│   └── globals.css      # Base styles, scrollbar, focus states
│
├── components/           # Small, reusable pieces used across sections
│   ├── Navbar.js
│   ├── StatusBar.js      # The top availability/status strip
│   ├── ThemeToggle.js
│   ├── Loader.js         # Page-load animation
│   ├── CustomCursor.js
│   ├── AnimatedCounter.js
│   ├── FloatingCTA.js    # Sticky "Start a Project" button
│   ├── NetworkNodes.js   # Hero's animated background
│   └── SectionTag.js
│
├── sections/             # One file per page section
│   ├── Hero.js
│   ├── About.js
│   ├── Services.js
│   ├── Portfolio.js
│   ├── CaseStudyModal.js
│   ├── ClientPitch.js    # The proposal/pitch-deck section
│   ├── Contact.js
│   └── Footer.js
│
├── data/
│   └── content.js        # ← ALL your editable text and project data
│
└── tailwind.config.js    # Colors, fonts, design tokens
```

---

## 6. Design notes

- **Dark mode is the default** — toggle in the navbar switches to light. Change
  `defaultTheme="dark"` in `app/layout.js` if you'd rather default to light.
- **Fonts are self-hosted** (via `@fontsource`, not Google Fonts' CDN), so the site works fully
  offline and has no external font-loading dependency at all.
- **No image files are required** — project cards and icons are all generated from code (CSS
  gradients + icon components), so the site looks complete before you add a single screenshot.
  When you have real project images, the natural place to add them is inside the project cards
  in `sections/Portfolio.js`.

---

Built with Next.js 14, Tailwind CSS 3, and Framer Motion 11.
