# Kowshik T G — Portfolio

This repository contains my personal portfolio, built with Next.js, React and TypeScript. It includes selected projects, open-source contributions, technical writing and an AI/ML research page.

## Run locally

```powershell
cd cv
npm install
npm run dev
```

Set `NEXT_PUBLIC_SITE_URL` to the deployed portfolio URL when one is available. The site uses it to generate canonical metadata, structured website URLs, `robots.txt` and the sitemap.

The portfolio resume is served from `cv/public/Kowshik_T_G_Resume.pdf`. 

Routes: `/` (home), `/work/kannada-slm`, `/work/webmind`, `/work/hiring-intelligence-engine` (case studies), `/open-source`, `/research`, `/blog`. Every public claim is traced in [docs/evidence-register.md](./docs/evidence-register.md); project and PR facts live in typed files under `cv/src/data/`.

## License

See [cv/LICENSE](./cv/LICENSE). The existing license notice is retained.
