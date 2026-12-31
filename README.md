# TealMoon AI website

The website of [TealMoon AI](https://tealmoonai.com), an independent startup that fine-tunes and publishes open language models. Our first model, [Wind F1 8B Crisp](https://huggingface.co/tealmoon/wind-f1-8b-crisp-lora), is on Hugging Face.

This repository holds the website only, not the models.

## Built with

- [React](https://react.dev) and [TypeScript](https://www.typescriptlang.org), built with [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com)
- [React Router](https://reactrouter.com)
- [three.js](https://threejs.org) for the 3D moon, and a 2D canvas for the particle animations

It is a static site with no backend.

## Run it locally

You need [Node.js](https://nodejs.org) 24, the version used to deploy the site.

```bash
git clone https://github.com/tealmoonai/tealmoonai.github.io.git
cd tealmoonai.github.io
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site locally and updates as you edit |
| `npm run build` | Checks types and builds the site into `dist/` |
| `npm run preview` | Serves the built site, to check it before it goes live |
| `npm run lint` | Checks the code for problems |
| `npm run typecheck` | Checks types only |
| `npm run format` | Formats the TypeScript files |

## Where things are

| Path | What is there |
| --- | --- |
| `src/content/` | Text and data: models, roadmap, links, privacy policy and terms |
| `src/content/blog/` | Blog posts, one Markdown file each |
| `src/pages/` | One folder per page |
| `src/components/` | Shared components, including the moon and particle scenes |
| `src/routes/` | Page addresses, titles and descriptions |
| `src/index.css` | Colors for the light and dark themes |
| `src/styles/motion.css` | Animations |
| `public/` | Files served as they are, such as the favicon and domain name |
| `scripts/` | Build steps: turns blog posts into pages, and writes the HTML of each page, `404.html`, the sitemap, the blog feed and `llms.txt` |

### Common changes

- **Add a blog post:** create `src/content/blog/<slug>.md`, which becomes `/blog/<slug>/`. Start it with the title, description, topic and date, as the other posts do. Topics are listed in `src/content/blog-topics.ts`. After a later edit, add an `updated` date. The build stops if a post links to a page that doesn't exist.
- **Update the roadmap or the Wind F1 details:** edit `src/content/models.ts`.
- **Change the contact email, links or menu:** edit `src/content/site.ts`.
- **Change the privacy policy or terms:** edit `src/content/legal.ts`, and update the date.
- **Add a page:** add its address to `paths.ts`, its title and description to `page-meta.ts`, and its route to `routes.tsx`, all in `src/routes/`. Then create its folder in `src/pages/`.

## Deployment

The site is hosted on GitHub Pages at [tealmoonai.com](https://tealmoonai.com). Every push to `main` builds and deploys it through `.github/workflows/deploy.yml`.

This needs **Settings → Pages → Source** set to **GitHub Actions**, which a repository admin does once.

Before merging into `main`, run `npm run lint` and `npm run build`. The deployment stops if either one fails.

## Contact

[contact@tealmoonai.com](mailto:contact@tealmoonai.com)
