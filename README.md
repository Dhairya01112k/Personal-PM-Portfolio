# Dhairya Mahajan — Portfolio

Associate Product Manager portfolio site. Dark terminal-style aesthetic, Next.js 16, Tailwind CSS v4, deployed as a static site on GitHub Pages.

**Live site:** https://dhairya01112k.github.io/Personal-PM-Portfolio/

## What's inside

- Hero with a terminal-style card showing my stack and current status
- Scrolling skills marquee
- About section with my story and four headline numbers
- Four featured projects (Driver Payment QR, Fleet B2B SaaS Platform, HubSpot CRM Integration, Inspection Scheduling App)
- Education timeline (Thapar B.Tech-MBA, Google and IBM certificates)
- Work experience timeline (BatteryPool, Shipway, Convertway, ProSessed)
- "Beyond Product" cards for personal builds (FACTORS, ChecQPro, Geospatial Risk Analysis)
- Zephyr, a rule-based "ask my portfolio" assistant that runs in the browser with no API key
- Contact section with a form that opens your mail app
- Fully responsive, dark mode only

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16 (App Router, static export) |
| UI | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Linting | ESLint |
| Hosting | GitHub Pages (via GitHub Actions) |

## Local setup

Needs Node.js 20.9 or newer.

### 1. Install dependencies

```bash
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 3. Add your resume (optional)

Drop your resume PDF into `public/resume.pdf`, then set `resumeUrl: "/resume.pdf"` in `data/content.ts`. Resume links in the nav, experience section and footer stay hidden until you do.

### 4. Build the static site

```bash
npm run build
```

This writes the finished site to `out/`. To preview it, serve that folder with any static file server, for example `npx serve out`.

No environment variables or API keys are needed.

## What to edit

Everything that is content lives in one file, so you can update the site without digging through components: [`data/content.ts`](data/content.ts).

| Change | Where |
|---|---|
| Name, role, location, links, hero text | `profile` in `data/content.ts` |
| Assistant name and intro line | `assistant` in `data/content.ts` |
| Terminal card lines | `terminal` in `data/content.ts` |
| Skills marquee and chatbot skills answer | `marqueeSkills`, `skillsSummary` in `data/content.ts` |
| About paragraphs and the four stats | `about`, `stats` in `data/content.ts` |
| Featured projects | `projects` in `data/content.ts` |
| Education and experience | `education`, `experience` in `data/content.ts` |
| Leadership list (hidden while empty) | `leadership` in `data/content.ts` |
| Personal builds | `beyond` in `data/content.ts` |
| Contact heading and section titles | `contact`, `headings` in `data/content.ts` |
| Page title and meta description | `app/layout.tsx` |
| Layout, spacing, markup | `components/` |
| Colors and global styles | `app/globals.css` |

Project cards show "Read case study" and "Code" links only when `liveUrl` and `codeUrl` are set.

## Project structure

```
app/
  layout.tsx            # Root layout and page metadata
  page.tsx              # Home page (stitches all sections together)
  globals.css           # Global styles and Tailwind setup
components/
  chrome.tsx            # Top banner, navbar, footer
  hero.tsx              # Hero, terminal card, skills marquee
  sections.tsx          # About, Work, Education, Experience, Beyond, Contact
  chatbot.tsx           # Zephyr assistant widget
  contact-form.tsx      # Contact form (opens a mailto: link)
data/
  content.ts            # All site content
lib/
  links.ts              # Helper for external links
public/                 # Static files (resume.pdf goes here)
.github/
  workflows/
    deploy.yml          # Builds and deploys to GitHub Pages
```

## Upgrading Zephyr to a real LLM later

Zephyr is a rule-based assistant today. `answer()` in `components/chatbot.tsx` matches keywords and replies from `data/content.ts`, so it never needs a backend.

Because the site is a static export, it can't host `/api` routes. To use a real model:

1. Build a small API (for example FastAPI or a serverless function) hosted elsewhere
2. Index `data/content.ts` as the knowledge source
3. Replace `answer()` with a `fetch()` call to that API

## Contact

- Email: dhairyamahajan07@gmail.com
- LinkedIn: [dhairya-mahajan-420062193](https://www.linkedin.com/in/dhairya-mahajan-420062193)
- GitHub: [Dhairya01112k](https://github.com/Dhairya01112k)

## License

All content and code: © Dhairya Mahajan. Feel free to take inspiration, don't copy verbatim.
