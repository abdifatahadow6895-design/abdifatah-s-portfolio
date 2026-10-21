# Abdifatah Hussein Bashir — Developer Portfolio

A modern, fully responsive developer portfolio built with React, TypeScript, Vite, and CSS3. Dark navy background, electric-blue and cyan accents, smooth scrolling, and a short first-load animation.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Project structure

- `public/images/` — profile photo, CV image, and other static images
- `public/icons/` — brand icons
- `public/resume.pdf` — optional PDF resume file
- `src/components/` — one component + CSS file per section
- `src/data/` — replaceable content (projects, skills, experience, testimonials)
- `src/hooks/useLoading.ts` — first-load and short data-loading states
- `src/styles/` — design tokens, global styles, and shared responsive rules

## Customize your details

1. **Name, title, bio, email, photo, CV** — edit `src/data/profile.ts`.
2. **Profile image** — replace `public/images/profile.png`.
3. **Resume / CV** — replace `public/images/cv.png` or put a PDF in `public/resume.pdf`, then update `resumeUrl` and `resumeDownloadName` in `src/data/profile.ts`.
4. **Projects** — add an object to the array in `src/data/projects.ts`:

```js
{
  id: "my-app",
  title: "My App",
  category: "Product",
  description: "What it does.",
  tech: ["React", "Node.js"],
  github: "https://github.com/your/repo",
  demo: "https://your-live-demo.com",
}
```

Leave `demo` as `""` to show “Live demo coming soon”.
5. **Skills, experience, testimonials** — edit the matching files in `src/data/`.
6. **Social links** — update `profile.socials` in `src/data/profile.ts`.

## Contact form

The form validates locally, then opens your email app with a `mailto:` link. It does **not** send messages by itself because no backend or email service is configured.

## Notes

Replace sample GitHub, LinkedIn, and project URLs with your own before publishing.
