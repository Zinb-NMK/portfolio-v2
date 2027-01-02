# {NMK} — Nagaram Manoj Kumar

**Live Site:** [https://portfolio-v2-six-theta-54.vercel.app](https://portfolio-v2-six-theta-54.vercel.app)

Personal portfolio website for **Nagaram Manoj Kumar**, an **SAP Certified - Joule Studio Developer** and **SAP ABAP Developer** with hands-on project work across enterprise SAP ABAP reporting, data migration, enhancements, and deployed Python / AI applications.

Built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4**, statically prerendered for fast, accessible loading on **Vercel**.

---

## Features

- **Single-page recruiter-friendly layout** — Sticky `{NMK}` navigation bar with smooth section scrolling and a progressive-enhancement mobile menu that works with or without JavaScript.
- **Custom ABAP profile card** — Hero `ZCL_MANOJ_KUMAR` class snippet summarizing SAP ABAP and Python/AI experience with one-click copy.
- **Narrative About section** — Concise profile story, key academic/project highlights, and a vertical Journey & Education timeline (`2020–NOW`).
- **Interactive Projects showcase** — Compact 4×2 project grid paired with a dedicated fixed preview stage (zero overlapping cards), smooth auto-scroll on click with an `← All projects` return control, direct `Live ↗` links on deployed Python/AI apps, and a full-screen screenshot lightbox (`Escape` / backdrop close).
- **Balanced Skills matrix** — Symmetrical 2×3 grid pairing **SAP ABAP** (mint `#8EF0C0`) with **Python, AI & Programming** (sky-cyan `#7DD3FC`), plus detailed technical notes inside each card.
- **Statically prerendered & accessible** — All primary content is readable without JavaScript, with skip-to-content navigation, visible keyboard focus states, WCAG AA+ color contrast, dynamic `1200×630` static Open Graph preview, and `{NMK}` SVG favicon.
- **Single-file content management** — All copy, links, timeline entries, skills, and projects live in [`src/data/portfolio.ts`](src/data/portfolio.ts).

---

## Certification

- **[SAP Certified - Joule Studio Developer](https://www.credly.com/badges/6e0323d6-3794-447c-9805-ed4a3d18608d/public_url)** — Issued by **SAP** (verified on Credly). Validates fundamental and core knowledge of the Joule Studio Developer profile and the technical skills to contribute on a project team in a mentored role.

---

## Projects Included

| # | Project | Track | Highlights |
| --- | --- | --- | --- |
| 01 | **Sales Order Lifecycle Report** | SAP ABAP | Layered CDS views (`base → aggregation → composite → consumption`) & `CL_SALV_TABLE` OO ALV — [Implementation Blog](https://manojtechhub.blogspot.com/2027/01/end-to-end-sales-order-lifecycle-report.html) |
| 02 | **Warehouse Material Backlog Report** | SAP ABAP | CDS + Open SQL, interactive editable OO ALV Grid, DB insert/update, double-click nav (`MM03`, `VA03`, `VL03N`, `XD03`) — [Hashnode](https://manojtechhub.hashnode.dev/warehouse-material-backlog-report-in-sap-abap-a-real-world-project-implementation) · [Blog](https://manojtechhub.blogspot.com/2026/12/material-warehouse-backlog-report.html) |
| 03 | **Material Master Upload** | SAP ABAP | BDC (`MM01` Session & Call Transaction) and `BAPI_MATERIAL_SAVEDATA` |
| 04 | **SAP Enhancement Framework** | SAP ABAP | User Exits, Customer Exits, BAdIs, and Implicit / Explicit Enhancements |
| 05 | **DDIC Object Management** | SAP ABAP | Domains, Data Elements, Structures, Tables, Views, Search Helps, Lock Objects, and TMG |
| 06 | **ALV Report Suite** | SAP ABAP | Selection Screens, Parameters, Select-Options, Internal Tables, Work Areas, and Open SQL |
| 07 | **Medical AI Expert** | Python · AI | RAG clinical Q&A chatbot (`Flask`, `Groq / LLaMA 3`, `Pinecone`, `HuggingFace`, `OpenStreetMap`) — [Live Demo](https://medicalassistance-nmk.onrender.com/) |
| 08 | **Movie Recommendation System** | Python · AI | Content-based recommender (`FastAPI`, `Streamlit`, `Scikit-learn`, `TF-IDF`, `Cosine Similarity`, `NLTK`, `TMDB API`) — [Live Demo](https://movie-recomendation-project.onrender.com) |

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, static prerendering)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4
- **Typography:** Space Grotesk (headings), Inter (body), JetBrains Mono (code & tags) via `next/font/google`
- **Icons:** `lucide-react`
- **Deployment:** Vercel

### Color System

| Token | Hex | Usage |
| --- | --- | --- |
| Background | `#0A0A0C` | Page canvas |
| Card | `#0F0F11` | Primary surfaces |
| Border | `#26262B` | Subtle borders & dividers |
| Text | `#F2F2EE` | Primary foreground |
| Muted | `#9A9DA3` | Secondary text |
| Mint accent | `#8EF0C0` | SAP ABAP track, focus & primary accents |
| Sky accent | `#7DD3FC` | Python / AI track & secondary accents |

---

## Project Structure

```text
portfolio-v2/
├── public/
│   ├── images/                     # Project screenshots (8 PNGs) + SAP Joule badge
│   └── resume.pdf                  # Downloadable & viewable resume PDF
├── src/
│   ├── app/
│   │   ├── globals.css             # Design tokens, gradients, focus & motion rules
│   │   ├── icon.svg                # {NMK} favicon
│   │   ├── layout.tsx              # Fonts, metadata, OG/Twitter tags, skip link
│   │   ├── opengraph-image.tsx     # Static 1200×630 social preview generator
│   │   └── page.tsx                # Single-page composition
│   ├── components/
│   │   ├── AboutSection.tsx        # Story, highlights & vertical timeline
│   │   ├── CodeCard.tsx            # ZCL_MANOJ_KUMAR ABAP profile class card
│   │   ├── ContactSection.tsx      # Resume buttons & contact links with copy
│   │   ├── CopyButton.tsx          # Clipboard copy button with fallback
│   │   ├── Footer.tsx              # Minimal footer & back-to-top link
│   │   ├── HeroSection.tsx         # Above-the-fold hero & CTAs
│   │   ├── MobileMenu.tsx          # Progressive-enhancement mobile nav menu
│   │   ├── Navbar.tsx              # Sticky top bar ({NMK} + section links)
│   │   ├── ProjectsSection.tsx     # Projects heading & track legend
│   │   ├── ProjectsShowcase.tsx    # 4×2 grid, fixed preview stage & lightbox
│   │   └── SkillsSection.tsx       # 2×3 balanced SAP ABAP & Python/AI skills
│   └── data/
│       └── portfolio.ts            # Single source of truth for all site content
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

---

## Editing Content

- **Text, links, projects, timeline & skills:** Edit [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Resume PDF:** Replace [`public/resume.pdf`](public/resume.pdf).
- **Project screenshots:** Replace the matching PNG files in [`public/images/`](public/images/).
- **Logo mark:** Update `site.brand` in [`src/data/portfolio.ts`](src/data/portfolio.ts) and [`src/app/icon.svg`](src/app/icon.svg).

---

## Local Development

**Prerequisites:** Node.js 18+ (tested with Node 24) and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Quality Checks & Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

---

## Deployment (Vercel)

1. Import **`Zinb-NMK/portfolio-v2`** at [vercel.com/new](https://vercel.com/new).
2. Keep the auto-detected **Next.js** build settings (`npm run build`, root `./`).
3. Deploy — `layout.tsx` reads `VERCEL_PROJECT_PRODUCTION_URL` automatically so Open Graph / LinkedIn link previews resolve to your live URL. (If hosting outside Vercel, set `NEXT_PUBLIC_SITE_URL` to your `https://` origin.)

---

## Contact

- **Email:** [nagarammanojkumar3@gmail.com](mailto:nagarammanojkumar3@gmail.com)
- **LinkedIn:** [linkedin.com/in/manojkumar-nagaram](https://linkedin.com/in/manojkumar-nagaram)
- **GitHub:** [github.com/Zinb-NMK](https://github.com/Zinb-NMK)
- **Hashnode:** [hashnode.com/@manojtech](https://hashnode.com/@manojtech)
- **SAP ABAP Blog:** [manojtechhub.blogspot.com](https://manojtechhub.blogspot.com/)

---

## License

Licensed under the [MIT License](LICENSE).
