# Personal website

An [Astro](https://astro.build) site. Everything visitors read lives in `src/content` and is edited at `/admin` (Decap CMS).

- `npm install`, then `npm run dev` to work on it, or `npm run build` to build it into `dist`.
- To use the admin area on your own computer, also run `npx decap-server`, then open `http://localhost:4321/admin/index.html`.
- Netlify builds and publishes the site after every change to the `main` branch, using `netlify.toml`.

## Setting up sign-in for the live admin area

1. On GitHub, create an OAuth app with the callback address `https://api.netlify.com/auth/done`.
2. In the Netlify project's settings, add GitHub as an OAuth provider with that app's client ID and secret.
3. Check that `repo` in `public/admin/config.yml` names this repository.

Never put the client secret in this repository.
