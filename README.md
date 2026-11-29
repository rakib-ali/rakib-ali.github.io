# Rakib Ali Middya — Software Engineer Portfolio

Recruiter-ready developer portfolio built with **React, TypeScript, Vite, Tailwind CSS, and Framer Motion**, featuring a monochrome editorial aesthetic, interactive 3D project case-study folders, a curved SVG experience timeline, an illustrated editorial footer, and a zero-API-key client-side `"Ask AI"` resume assistant.

## Highlights

- **Hero & Editorial About**: `< SOFTWARE ENGINEER />` monochrome hero transitioning into an asymmetric 3-column introduction (`India • Ready to Relocate to KSA • SCE Eligible`).
- **Tech Stack**: Categorized grid covering Python, Django, SQL/MySQL optimization, Business Rule Engines, Decisions BPM, and React.js.
- **Interactive Folder Case Studies**: 4 enterprise case studies (`DFMR Permit Engine`, `Fund Allocation Router`, `AutoTask Scheduler`, `EventGear Rental UI`) with hover sheet fan-out and expandable architecture modals.
- **Curved SVG Timeline**: Interactive 5-milestone wave timeline (`Oct 2024 – Present` back to `Aug 2016 – Aug 2020`) plus Certifications (`Decisions`, `Decisions Business Analyst`) and Languages.
- **Zero-Key `"Ask AI"` Assistant**: Answers recruiter questions directly from `src/data/portfolio.ts` with zero backend or API key setup.
- **GitHub Pages Auto-Deploy**: Preconfigured `.github/workflows/deploy.yml` deploys automatically on every push to `main`.

## Quick Customization Before Pushing to GitHub

1. **Portrait & Crowd Assets**: Already wired to `public/IMG_20261129_001103.png` (B&W headshot), `public/1795891754407.png` (footer center character), and `public/Bust/peep-*.svg` (editorial crowd).
2. **Update social & repo links**: Edit `PORTFOLIO_DATA.contact.socials` in `src/data/portfolio.ts` with your exact GitHub and LinkedIn URLs.
3. **Optional PDF Resume**: Place `Rakib_Ali_Middya_Resume.pdf` inside `public/`.

## Local Development

```bash
npm install
npm run dev
```

Production check:

```bash
npm run typecheck
npm run build
```

## Push to GitHub & Enable GitHub Pages

1. Install [Git for Windows](https://git-scm.com/download/win) (or use GitHub Desktop).
2. Create a new public repository on GitHub (for example `portfolio` or `rakib-portfolio`).
3. Push this project:

```bash
git init
git add .
git commit -m "feat: add software engineer portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

4. In your GitHub repository, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
5. Your live portfolio URL will be published automatically at `https://<your-username>.github.io/<your-repo>/`.
