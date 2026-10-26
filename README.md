# Personal PM Portfolio

One-page portfolio built with Next.js 16, React 19 and Tailwind CSS v4.
All site content lives in `data/content.ts`.

To add your resume, save it as `public/resume.pdf` and set `resumeUrl: "/resume.pdf"` in `data/content.ts`. Resume links stay hidden until then.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## In VS Code

- **Run:** `Cmd+Shift+B` starts the dev server (the "Dev server" task).
- **Debug:** Run and Debug panel → "Next.js: debug full stack" (starts the server and opens Chrome with breakpoints working in both).
- **Other tasks:** `Cmd+Shift+P` → "Tasks: Run Task" → Install dependencies / Production build / Lint / Typecheck.
- Accept the recommended Tailwind CSS IntelliSense extension when prompted.

## Scripts

| Command         | What it does                 |
| --------------- | ---------------------------- |
| `npm run dev`   | Dev server with hot reload   |
| `npm run build` | Production build             |
| `npm run start` | Serve the production build   |
| `npm run lint`  | Check code with ESLint       |
