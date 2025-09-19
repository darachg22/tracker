# React Dashboard (GitHub Pages ready)

This project is a minimal React dashboard template pre-configured for deployment to **GitHub Pages**.

What I included:
- `package.json` with `homepage` and `predeploy`/`deploy` scripts using `gh-pages`.
- Simple responsive layout: sidebar, topbar, cards, table.
- Plain CSS (no Tailwind) so it's ready-to-run without extra build steps.

## Setup
1. Replace the `"homepage"` field in `package.json` with `https://<your-username>.github.io/<repo-name>`
2. Install dependencies:
   ```
   npm install
   ```
3. Run locally:
   ```
   npm start
   ```
4. Deploy to GitHub Pages:
   - Push to a GitHub repo (create a repo named `<repo-name>`)
   - Ensure `package.json` homepage is set
   - Run:
   ```
   npm run deploy
   ```

## Notes
- If you'd like Tailwind + shadcn/ui instead, I can create a version with that (it requires a bit more setup).
- I packaged an opinionated starter UI similar to a dashboard/portfolio/tracker -- edit components in `src/components`.
