# Lía Lugilde — Portfolio

Professional portfolio of **Lía Lugilde**, audiovisual director, screenwriter, editor and programmer based in Gijón, Asturias, Spain.

A cinematic and editorial digital space designed to showcase her filmography, audiovisual projects, professional background and contact information.

## Overview

The portfolio is organized into two main categories:

- **Filmes:** documentary and fiction short films.
- **Otros proyectos:** audiovisual work and cultural projects.

It also includes biography, contact and legal information pages.

The design prioritizes imagery, typography and whitespace, maintaining a minimalist editorial aesthetic adapted to desktop and mobile devices.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React
- Cloudinary

## Features

- Responsive editorial layout.
- Cinematic homepage hero.
- Project listings and reusable project detail pages.
- Category-aware project URLs.
- Circular navigation between projects, including cross-category navigation.
- Responsive images delivered through Cloudinary.
- Vimeo and YouTube video embeds.
- Responsive desktop and mobile navigation.
- Page transitions and scroll management.
- Biography and contact pages.
- Contact form powered by Formspree.
- Cloudflare Turnstile CAPTCHA integration and honeypot spam protection.
- Legal and accessibility information.
- Semantic HTML and keyboard-accessible navigation.
- Static HTML prerendering for all public routes.
- Route-specific SEO metadata.
- Server-side rendering during the prerendering process.
- XML sitemap generation.
- Dedicated build configurations for GitHub Pages and custom-domain production.

## Project Structure

```text
src/
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ProjectCard.tsx
│   ├── AnimatedSection.tsx
│   ├── PageTransition.tsx
│   └── ScrollToTop.tsx
├── context/
│   ├── SEOContext.tsx
│   └── seoMetadata.ts
├── config/
│   └── site.ts
├── data/
│   └── projects.ts
├── lib/
│   └── cloudinary.ts
├── pages/
│   ├── Index.tsx
│   ├── Filmes.tsx
│   ├── OtrosProyectos.tsx
│   ├── ProjectDetail.tsx
│   ├── About.tsx
│   ├── Contact.tsx
│   └── [Legal and informational pages]
├── App.tsx
├── AppRoutes.tsx
├── entry-server.tsx
└── index.css

scripts/
├── generate-prerender.ts
├── generate-sitemap.ts
└── [Additional validation scripts]
```

## Project Data

All audiovisual project information is centralized in:

`src/data/projects.ts`

The shared project model supports:

- Project metadata and categories.
- Titles and descriptions.
- Synopsis and credits.
- Screenings and external links.
- Posters, hero images and galleries.
- Optional trailers and project-specific image groups.

Content remains separate from presentation logic, allowing projects to be maintained without duplicating page components.

## Image Delivery

Project imagery is hosted on **Cloudinary**.

The application stores Cloudinary public IDs rather than manually maintaining image URLs. A centralized utility generates optimized delivery URLs and responsive image sources.

Image delivery uses automatic format and quality transformations, responsive sizing and lazy loading where appropriate.

## Routing

The application uses React Router with the following route structure:

| Route                     | Page                    |
| ------------------------- | ----------------------- |
| `/`                       | Homepage                |
| `/filmes`                 | Films                   |
| `/filmes/:slug`           | Film detail             |
| `/otros-proyectos`        | Other projects          |
| `/otros-proyectos/:slug`  | Project detail          |
| `/bio`                    | Biography               |
| `/contacto`               | Contact                 |
| `/politica-de-privacidad` | Privacy policy          |
| `/politica-de-cookies`    | Cookie policy           |
| `/aviso-legal`            | Legal notice            |
| `/accesibilidad`          | Accessibility statement |

Project detail pages share a single reusable component and preserve the project category in their URLs.

## SEO and Static Prerendering

The application includes route-specific metadata and static HTML prerendering.

A dedicated server entry point renders each route using React's server rendering capabilities. The prerendering script generates HTML files for the homepage, category pages, project details and informational pages.

This ensures that the initial HTML contains the rendered page content and its corresponding metadata, rather than relying exclusively on client-side rendering.

The sitemap generator uses the production site URL configured through `VITE_SITE_URL`. It generates an XML sitemap containing the public portfolio routes when the production domain is available.

## Contact Form and Spam Protection

The contact form uses **Formspree** to process submissions without requiring a custom backend.

Cloudflare Turnstile provides CAPTCHA verification, while a honeypot field adds another layer of automated spam protection.

The Turnstile public site key is configured through the `VITE_TURNSTILE_SITE_KEY` environment variable. The corresponding secret key is managed by Formspree and is never exposed in the frontend.

## Development

### Requirements

- Node.js 22.13.0 (see `.nvmrc`)
- npm

### Installation

```bash
npm install
```

### Development server

```bash
npm run dev
```

### Production build

```bash
npm run build
```

This command runs:

1. Vite production build.
2. Static HTML prerendering.
3. Sitemap generation using `VITE_SITE_URL`, when configured.

### GitHub Pages build

```bash
npm run build:github-pages
```

This command builds the application using the dedicated `github-pages` Vite mode, generates the prerendered pages and runs the sitemap generator.

### Preview production build

```bash
npm run preview
```

### Quality checks

```bash
npm run typecheck
npm run lint
```

## Deployment

The portfolio is hosted through **GitHub Pages**, using `lialugilde.com` as its custom domain and Cloudflare for DNS management.

A GitHub Actions workflow handles dependency installation, production building, static prerendering and deployment.

The project maintains separate build configurations for the GitHub Pages subdirectory and the custom domain:

- `npm run build:github-pages` configures the `/lia-portfolio-template/` base path for the original GitHub Pages URL.
- `npm run build` uses the root `/` base path for the custom domain.

The production workflow uses `VITE_SITE_URL` and `VITE_TURNSTILE_SITE_KEY` as build-time environment variables.

The server-rendering entry point uses Vite's `import.meta.env.BASE_URL` to configure React Router's basename and resolve routes correctly in both environments.

The build and prerendering processes have been locally validated for both deployment configurations. All 15 public routes are successfully generated.

## Production Readiness

### Completed

- [x] Main portfolio pages and project architecture.
- [x] Responsive layout and navigation.
- [x] Responsive QA across mobile, tablet and desktop.
- [x] Navigation, images, videos, typography and footer verification.
- [x] Functional QA of routes, internal and external links, project details, contact form and legal pages.
- [x] Cloudinary image delivery and responsive image handling.
- [x] SEO content, metadata and route-specific metadata.
- [x] Favicon implementation.
- [x] Static HTML prerendering and server-side rendering.
- [x] XML sitemap generation.
- [x] Dedicated production and GitHub Pages build configurations.
- [x] Local build validation for both deployment modes.
- [x] TypeScript and ESLint checks.
- [x] Contact form implementation with Formspree.
- [x] Cloudflare Turnstile integration and honeypot spam protection.
- [x] Custom domain DNS configuration and GitHub Pages domain connection.
- [x] Production deployment and custom domain verification.
- [x] HTTPS certificate activation and enforcement.
- [x] Production contact form submission and email delivery test.
- [x] Privacy policy and cookie policy review.
- [x] Vimeo privacy configuration using `dnt=1`.

### Remaining

- [ ] Final accessibility audit.
- [ ] Final performance audit.
- [ ] Search engine indexing and sitemap submission.

## Development Principles

- Preserve the cinematic and editorial identity of the portfolio.
- Use real project information; never invent content or credits.
- Keep data separate from presentation.
- Prefer reusable components over duplicated markup.
- Prioritize accessibility and performance.
- Keep legal and privacy information aligned with the actual production implementation.
- Prefer focused improvements over unnecessary architectural complexity.

---

**Built by [Bajo Vigilancia](https://bajovigilancia.com/)**
