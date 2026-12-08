# Polsani Arun · PGR Tech Portfolio

React + Vite + Tailwind CSS + Framer Motion + Lucide React.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Update your content
Everything lives in **`src/data.js`**: profile, skills, projects, education and experience.
- Icons named in data.js must be registered in `src/components/Icon.jsx`.
- Project `github` / `demo` empty → card shows a disabled "add link" button.
- Add a project image: put it in `public/` and set `image: '/my-shot.png'`.
- Skill `level`: 1 = Learning, 2 = Familiar.
- Project tech tags are suggestions; edit them to match what you used.
- Set `linkedin` to show your LinkedIn link.
- Resume: place your PDF at `public/resume.pdf`.
- Experience entries marked `placeholder: true` are examples; replace them with real details.

## Contact form
Validates all fields, then opens the visitor's email app addressed to you (no backend needed).
For server-side delivery, connect a service such as Formspree or EmailJS in `src/components/Contact.jsx`.

## Deploy to GitHub Pages (https://pgrtech09.github.io)
1. Create a repo named **pgrtech09.github.io** and push this project to `main`.
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` and publishes the site.

For a normal repo (e.g. `portfolio`), set `base: '/portfolio/'` in `vite.config.js`.
Netlify and Vercel also work: build command `npm run build`, output `dist`.
