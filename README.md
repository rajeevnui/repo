
# React + MUI Profile (Student/Parent/Teacher/Admin)

A small interview-ready demo built with React, Vite and Material UI.
- Role switcher (Student, Parent, Teacher, School Admin)
- Contact details + photo
- Role-specific sections with mock data
- Unit tests (Vitest + RTL)
- Production build (minified by Vite)

## Scripts
```bash
npm install
npm run dev       # start locally
npm run test      # unit tests
npm run build     # production build -> dist/ (minified)
npm run preview   # preview build
```

## Notes
- MUI v6, React 18.
- Vite handles minification automatically on `npm run build`.
- Mock data lives in `src/mockData.js`.
```


## Deploy to Vercel (Share Link)
Two easy options:

**A) GitHub Integration (recommended)**
1. Push this project to a GitHub repo.
2. Go to https://vercel.com → `Add New` → `Project` → Import your repo.
3. Framework: **Vite** (auto-detected). Build Command: `npm run build`, Output Directory: `dist`.
4. Click **Deploy**. Share the generated URL with your client (e.g., `https://your-project.vercel.app`).

**B) CLI**
```bash
npm i -g vercel
vercel           # first time: follow prompts, select this folder
vercel --prod    # create production URL to share
```
Vercel will use `vercel.json` (build: `npm run build`, output: `dist`).

