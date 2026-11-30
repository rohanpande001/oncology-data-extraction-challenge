# GitHub Pages deployment

The files in this project form a complete static site. **No build step, API keys, backend, or login are required.**

1. On GitHub, create a new **public** repository, e.g. `oncology-data-extraction-challenge`.
2. Upload the **contents** of the website ZIP to the repository's `main` branch. `index.html` must be at the root of that branch.
3. Open the repository → **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, then choose `main` and `/ (root)`, and save.
5. Once GitHub reports a published site, open the URL shown under Pages (usually `https://YOUR_USERNAME.github.io/oncology-data-extraction-challenge/`).
6. Test a patient detail page by clicking any row, and test that page 2 contains additional records.

**Important:** Opening `index.html` directly from disk will not work in all browsers because the JavaScript fetches JSON over HTTP. Use GitHub Pages or `python3 -m http.server 8000` from the website root.

Public Pages means the fictional records are public. Do not replace them with real patient information.
