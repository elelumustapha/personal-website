# Personal website

An [Astro](https://astro.build) site. Everything visitors read lives in `src/content` and is edited at `/admin` (Decap CMS).

- `npm install`, then `npm run dev` to work on it, or `npm run build` to build it into `dist`.
- To use the admin area on your own computer, also run `npx decap-server`, then open `http://localhost:4321/admin/index.html`.
- Netlify builds and publishes the site after every change to the `main` branch, using `netlify.toml`.

## Setting up sign-in for the live admin area

1. On GitHub, create an OAuth app with the callback address `https://YOUR-SITE/api/callback`.
2. In the Netlify project, add its client ID and client secret as the environment variables `GITHUB_OAUTH_CLIENT_ID` and `GITHUB_OAUTH_CLIENT_SECRET`, then deploy again.
3. Check that `repo` in `public/admin/config.yml` names this repository.

If the site moves to its own domain, change the callback address in the GitHub OAuth app too.

Never put the client secret in this repository.
