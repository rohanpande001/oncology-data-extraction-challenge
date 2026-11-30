# Northstar Oncology — synthetic patient portal

A no-login static website for a **60-minute agent skill-creation challenge**. **All names, MRNs, member IDs, payers and clinical records are fabricated.** Drug labels are for software testing only and do not imply treatment recommendations or authorization policies.

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000/
```

## Deploy to GitHub Pages

1. Create a new **public** GitHub repo (e.g. `oncology-data-extraction-challenge`).
2. Upload the files in this directory to its default branch, keeping `index.html` in the root.
3. In **Settings → Pages**, set **Deploy from a branch**, select `main`, `/ (root)`, then save.
4. Use `https://<username>.github.io/oncology-data-extraction-challenge/`.

No build step or external API key is necessary. The paths use relative URLs so project GitHub Pages works. Enable Pages to make the site publicly accessible.

## What candidates experience

- A 48-record patient table (20 per page, 3 pages) with search, filters, sorting, pagination and clickable rows, including an appointment date column
- Each detail page reveals payer, plan, MRN, diagnosis code, planned DOS, authorization status and authorization number where available
- Table summary is fetched in the browser; each detail is fetched separately. Candidates can discover the data request strategy using browser developer tools.
- Some fields are null by design. Display names can repeat; IDs are unique.

## Files

- `index.html`: searchable, paginated patient list
- `patient.html?id=ONC-0001`: patient details
- `assets/styles.css`, `assets/app.js`, `assets/patient.js`: frontend
- `data/patients.json`: list data (only summary fields, including `appointment_date`)
- `data/details/ONC-0001.json`: detail data per patient
- `assessment/PROBLEM_STATEMENT.md`: 60-minute prompt
- `assessment/CANDIDATE_TASKS.md`: test tasks
- `assessment/CANDIDATE_OUTPUT_TEMPLATE.csv`: spreadsheet schema

For evaluator-only expected results, use the separate ZIP distributed by the organizer; do not publish those files with the portal.
