# Priyanshu Raj — Portfolio · rajpriyanshu.in

Premium React + Tailwind CSS + Framer Motion portfolio.  
Live at: **https://rajpriyanshu.in**

---

## 🗂 Folder Structure

```
portfolio/
├── public/
│   ├── favicon.svg               ← Auto-generated PR favicon
│   ├── profile.jpg               ← ADD YOUR PHOTO HERE
│   ├── Resume_Priyanshu_Raj.pdf  ← ADD YOUR RESUME HERE
│   └── thumbnails/               ← ADD project screenshots here
│       ├── bookmania---.png
│       ├── breast-cancer---.png
│       └── smart-shuttle---.png
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx            ← includes "Currently Exploring"
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Research.jsx
│   │   ├── Certifications.jsx
│   │   ├── Achievements.jsx
│   │   ├── Leadership.jsx
│   │   ├── CodingProfiles.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Section.jsx           ← shared scroll-reveal wrapper
│   │   └── Utils.jsx             ← Loader + ScrollToTop
│   ├── hooks/
│   │   └── index.js              ← useTheme, useActiveSection, useTypingEffect, useScrollTop
│   ├── data.js                   ← ALL content lives here — edit this file
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html                    ← SEO, OG tags, structured data
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
├── .gitignore
└── package.json
```

---

## 🚀 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
# → http://localhost:5173
```

---

## 📝 Personalizing Content

**All content is in `src/data.js`** — just edit that one file:

| What to change | Where |
|---|---|
| Name, email, phone | `profile` object |
| GitHub / LinkedIn / LeetCode / GFG URLs | `profile.links` |
| LeetCode & GFG profile handles | `codingProfiles` array |
| IEEE paper link | `publication.ieeeUrl` |
| Per-project GitHub links | `projects[n].github` |
| Skills, certifications, achievements | respective arrays |

---

## 🖼 Adding Your Photo

Place your photo at:
```
public/profile.jpg
```
The Hero component loads it automatically. If missing, it shows a "PR" monogram fallback.

---

## 📄 Adding Resume

Place your PDF at:
```
public/Resume_Priyanshu_Raj.pdf
```

---

## 🖼 Adding Project Screenshots

Place PNG screenshots (any size, 16:9 recommended) at:
```
public/thumbnails/bookmania--library-management-system.png
public/thumbnails/breast-cancer-clinical-decision-support.png
public/thumbnails/smart-shuttle-service.png
```
The filenames are auto-derived from project names (lowercase, hyphens). The component falls back to an emoji if the image is missing.

---

## ☁️ Deploy to Vercel (with rajpriyanshu.in)

### Option A — Vercel CLI (fastest)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
npm run build
vercel --prod
```

### Option B — GitHub + Vercel Dashboard

1. Push this folder to a GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git remote add origin https://github.com/PriyanshuRaj5508/portfolio.git
   git push -u origin main
   ```

2. Go to **https://vercel.com/new** → Import your GitHub repo

3. Framework preset: **Vite**  
   Build command: `npm run build`  
   Output directory: `dist`

4. Click **Deploy**

### Connecting rajpriyanshu.in

1. In Vercel Dashboard → Your project → **Settings → Domains**
2. Add `rajpriyanshu.in` and `www.rajpriyanshu.in`
3. Vercel shows you DNS records — go to your domain registrar and add:
   - **A record**: `@` → `76.76.21.21`
   - **CNAME**: `www` → `cname.vercel-dns.com`
4. Wait ~10 min for propagation. HTTPS is automatic.

---

## ✅ Post-Deploy Checklist

- [ ] `public/profile.jpg` added
- [ ] `public/Resume_Priyanshu_Raj.pdf` added
- [ ] `src/data.js` — LeetCode & GFG handles updated
- [ ] `src/data.js` — `publication.ieeeUrl` updated with real IEEE DOI
- [ ] `src/data.js` — per-project `github` links verified
- [ ] Project thumbnails added to `public/thumbnails/`
- [ ] Domain DNS records configured in registrar
- [ ] OG image added at `public/og-image.png` (1200×630px)

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion 11 |
| Icons | Lucide React |
| Fonts | Space Grotesk + Fira Code |
| Deployment | Vercel |
