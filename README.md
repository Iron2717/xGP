# xGP Calculator

A standalone, client-side gross profit calculator built with React and Vite. It has no backend or required environment variables.

## Local development

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Run a production build with `npm run build`, then serve it locally with `npm run preview`.

## Deployment

### Vercel

Import the repository in Vercel. Use the default Vite settings: build command `npm run build` and output directory `dist`.

### Netlify

Import the repository in Netlify. Set the build command to `npm run build` and the publish directory to `dist`.

### GitHub Pages

Build with the repository name as the base path, replacing `REPOSITORY_NAME`:

```bash
VITE_BASE_PATH=/REPOSITORY_NAME/ npm run build
```

Publish the generated `dist` directory with your preferred GitHub Pages workflow or deployment action. For a custom domain or a user/organization site, `npm run build` is sufficient.
