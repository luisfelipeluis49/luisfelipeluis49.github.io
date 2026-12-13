# Luís Silva — Engineering Portfolio

Personal engineering portfolio website for **Luís Silva**, Full-Stack Software Engineer based in São Paulo, Brazil (GMT-3).

Built as a static-first Next.js application (`output: "export"`) with TypeScript (`strict: true`) and Tailwind CSS v4, designed with an editorial engineering aesthetic combining broadsheet typography, architectural rails, and TUI-inspired technical framing.

## Features

- **Hero & Verified Impact Strip**: Positioning, direct contact/CV CTAs, and four verified career metrics (`21M` users migrated, `80%` faster delivery via AI-first workflows, `5 · 12 · 7` team/project/client leadership, `60% / 200%` API and mobile render speedups).
- **Featured Flagship Case Studies (`/projects/[slug]`)**: Statically pre-rendered deep dives for **Moien**, **ActaZ**, **Ignis (IgnisTalks)**, and **lambda-pdf**.
- **Filterable Project Archive (11 Projects)**: Client-side category filters (`All`, `Production & Products`, `Systems & AI`, `Hackathons & Academic`, `Client Sites & Prototypes`) with explicit badges for UI prototypes and repository notes.
- **Experience, Honors & Skills**: Chronological timeline across 7 roles, hackathon/academic honors, education, spoken languages, and a domain-grouped technical skills matrix.
- **Bilingual & Theme Support**: Persistent **EN / PT-BR** language toggle and **Light / Dark** theme toggle.

## Tech Stack

- **Framework**: Next.js 15 (App Router, static export)
- **Language**: TypeScript 5 (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Icons**: `lucide-react`
- **Fonts**: `Newsreader`, `Inter`, and `JetBrains Mono` via `next/font/google`

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── projects/[slug]/page.tsx
├── components/
│   ├── layout/          # Header, Footer
│   ├── projects/        # CaseStudyView
│   ├── providers/       # PreferencesProvider (EN/PT + Light/Dark)
│   ├── sections/        # Hero, FeaturedProjects, ProjectArchive, ExperienceTimeline, HonorsEducation, SkillsMatrix
│   └── ui/              # CategoryBadge, SectionHeader
└── data/                # Typed bilingual data modules (profile, projects, caseStudies, experience, education, skills, ui)
```

## Local Development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

### Typecheck & Static Production Build

```bash
pnpm typecheck
pnpm build
```

The static site is exported to `./out`, ready for Cloudflare Pages, Vercel, or any static host.

> **Note**: Place your resume PDF at `public/LuisSilvaCV.pdf` to enable the **Download CV** action.
