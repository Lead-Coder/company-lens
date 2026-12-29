# CompanyLens

CompanyLens turns filing JSON into a responsive company dashboard. It discovers nested record arrays and field paths at runtime, classifies values, preserves the original JSON, flags data quality concerns, and charts financial-like measures when they are present. The browser app works without an API key and processes uploaded files locally.

## Run locally

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To use the sample from the parent project, copy `filings.json` into `public/filings.json` (create the `public` folder first) or select the JSON file with **Import filing**. **Load sample data** reads `/filings.json`.

Create a production bundle with `npm run build`; `npm run preview` serves that bundle locally.

## What it does

- Finds the largest array of object records at any nesting depth and flattens nested object paths for schema discovery. It does not depend on a fixed filing schema.
- Classifies discovered paths as financial, date/period, entity, identifier, numeric, text, or other using the path and observed value types.
- Preserves the original source JSON in the **View source JSON** panel. Empty values, exact duplicate records, mixed types, and very large numeric financial values are surfaced with explanations.
- Displays discovered numeric financial measures in interactive Recharts lines. Recognized row units (rupees, thousands, lakhs, crores) are converted to a common rupee scale for visualization. Raw JSON remains unchanged.
- Supports search over loaded records and stays usable with valid but empty JSON, invalid input, or no recognizable record array. Files above 25 MB are declined in the browser to avoid freezing the page.
- The sample contains synthetic company information. Its results are examples, not financial advice.

## Advanced review features

- Mapping suggestions show a confidence score and reason for each discovered path. You can correct mappings; the correction history is kept in browser storage per dataset fingerprint. The source JSON remains unchanged.
- Health signals state each formula and include row and field evidence. They are descriptive calculations, not audit, credit, or solvency opinions. Chart provenance lists the fields and populated rows behind the visual.
- Repeated financial periods with differing populated values are shown as revision candidates with before/after values. Chart recommendations explain whether a period field was found. Human review status is local and does not remove or rewrite a finding.
- **Excel report** exports an Excel-readable workbook with filing and health sheets. **PDF summary** opens the browser print dialog; choose Save as PDF.
- Drag and drop uploads are supported. Files are limited to 25 MB and 60 nesting levels; the original text is retained for source inspection. Browser ingestion runs locally. The server endpoint has separate payload/depth caps.
- The versioned assistant API retrieves relevant source snippets and returns structured answers with citations. Citation row, field, and value tuples are checked against retrieved filing evidence; answers without verifiable grounding are replaced with a safe fallback. Prompt-injection-like content inside filings is treated as untrusted data.

Run backend evidence checks with `python -m unittest discover -s backend/tests`. The frontend production check is `npm run build`.

## Architecture and limits

`src/engine.ts` contains schema discovery, normalization, type inference, duplicate detection, date parsing, and validation. `src/App.tsx` provides the dashboard and file workflow. `src/styles.css` contains the responsive UI.

The Q&A uses the optional FastAPI `/api/ask` route when configured, and falls back to a local field lookup when it is unavailable. The server forwards filing JSON and the question to an OpenAI-compatible chat completions API. Configure `OPENAI_API_KEY`, `OPENAI_MODEL`, and optionally `OPENAI_BASE_URL` in the server environment. This sends filing context to that provider; disclose external processing to users. The endpoint caps context at 60,000 characters and instructs the model to answer only from supplied data.

Deployment: build with `npm run build` and publish the generated `dist/` folder to a static host such as GitHub Pages, Netlify, or Cloudflare Pages. Configure the host to serve `index.html` for client-side routes. Add `public/filings.json` if you want the sample button available in the deployed app. For the optional API, run `pip install -r backend/requirements.txt` and `uvicorn main:app --app-dir backend --host 0.0.0.0 --port 8000`. Set `CORS_ORIGINS` to the deployed frontend origin and `VITE_API_URL` to the API origin before building the frontend.

## FastAPI integration

The frontend does not require the backend for local ingestion. The included backend is used for the generated Q&A endpoint. Keep provider credentials on the server and configure an HTTPS API URL and CORS allowlist for separate hosting. The current backend uses bounded in-memory caching and concurrency, so shared multi-instance deployments should replace those with a shared cache and rate controls.
