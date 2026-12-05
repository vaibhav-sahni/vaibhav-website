# vaibhav-website

My personal site, built with Next.js and deployed on Vercel. Pushing to `main` deploys it.

All content is in [`src/data/data.ts`](src/data/data.ts). To add a project, add an entry to `projects`. The résumé linked from the site is `public/Vaibhav_Sahni_Resume.pdf`.

```bash
yarn install
yarn dev
```

`yarn build` type-checks and builds for production. Set `NEXT_PUBLIC_SITE_URL` to change the canonical URL (default `https://vaibhavsahni.vercel.app`).
