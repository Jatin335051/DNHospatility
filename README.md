# DN Snacks Xpress

Marketing site for DN Hospitality, built with Next.js (App Router) and Tailwind CSS.

## Develop
```bash
npm install
npm run dev      # http://localhost:3000
```

## Build and run for production
```bash
npm run build
npm start
```
Node 18.18 or newer is required.

## Deploy
Any Next.js host works. On Vercel or Netlify: import the repository, keep the default
build command (`npm run build`) and let the platform install dependencies. No environment
variables are required.

## Notes
- Pages live in `app/`; images in `public/` (prefer `.webp` for large images).
- Outlet details and map pins are in `app/locations.js`.
- Social links are in `app/socialLinks.js`; partner form link in `app/partner/formUrl.js`.
