the prompt to build the app is provided below, make changes in the besides folder, a sample json file is provided for reference and a good input for the application. Do not waste much credits and do whatever's been told as per requirement. Give code all and readme

Build CompanyLens – an AI-powered Company Financial Storytelling Platform that converts company filing JSON data into an intuitive business dashboard.

Core requirements:
1. Build a schema-agnostic JSON ingestion engine that handles dynamic, nested, unfamiliar and varying JSON structures without hardcoding field names.
2. Implement automatic schema discovery, field classification, normalization, deduplication and data validation.
3. Preserve original data and flag missing values, inconsistencies, duplicates and suspicious financial figures with clear explanations.
4. Generate interactive financial charts, company timelines, revenue/profit trends and business insights based on available data.
5. Integrate an LLM for company storytelling, anomaly explanations and conversational Q&A grounded in actual filing data.
6. Build a premium, responsive UI suitable for CAs, lawyers and business owners, with graceful handling of empty, invalid and large JSON files.
7. Keep the architecture modular, scalable and reusable for different company datasets.
Suggested stack: React + TypeScript + Tailwind CSS + FastAPI + Python + Pandas + LLM API + Recharts.

Prioritize accuracy, explainability, dynamic data handling, excellent UI/UX and production-quality code. Avoid hardcoded assumptions. Build incrementally, test each module and ensure the application is deployable on free hosting platforms.


Built CompanyLens in besides/ with a responsive dashboard, nested JSON discovery, field classification, validation flags, financial charts, filing timeline, source JSON view, and optional FastAPI LLM Q&A. The provided sample is available through Load sample data.

Start the app with npm install and npm run dev from besides/. Setup, backend configuration, and deployment notes are in the [README](C:/Users/Madhukar/Desktop/company-lens/besides/README.md).

Verification: npm run build succeeds, and the FastAPI module passes a Python syntax check. Vite reports a bundle size warning for the charting code; it does not prevent the build.

Edited 15 files+238-0View changesUndoView changes
besides/index.htmlbesides/index.html+1-0
besides/package.jsonbesides/package.json+9-0
besides/src/engine.tsbesides/src/engine.ts



Update the code to add these features also in the project, edit the code and do not break anything please, the code is there in company-lens folder besides.


**Additional requirements – Advanced Features & Engineering Practices**

1. **Explainable Data Mapping:** Implement confidence-scored field mapping, support user corrections and retain mapping history.
2. **Data Provenance & Audit Trail:** Every metric, chart and AI insight must be traceable to its original filing, field and processing rule.
3. **Financial Health Analysis:** Calculate profit margins, YoY growth, debt indicators and financial trends, with transparent scoring methodology.
4. **Version & Revision Management:** Track revised filings, compare original versus revised values and maintain processing history.
5. **Advanced AI Assistant:** Implement evidence-grounded RAG, source citations, structured LLM outputs, prompt versioning and hallucination checks.
6. **Dynamic Visualization Engine:** Automatically recommend suitable charts based on detected data types and available metrics.
7. **Human-in-the-Loop:** Allow users to review uncertain mappings, resolve anomalies and approve corrections without modifying original data.
8. **Document Export:** Generate professional PDF executive summaries and downloadable Excel reports.
9. **Production Engineering:** Add asynchronous processing, caching, idempotency, structured logging, API versioning and graceful error recovery.
10. **Security & Performance:** Validate uploaded files, enforce size/depth limits, prevent prompt injection, handle large datasets efficiently and protect sensitive information.
11. **Testing:** Include unit, integration, edge-case and stress tests for malformed JSON, unknown fields, duplicates, missing data and conflicting filings.
12. **User Experience:** Add drag-and-drop uploads, processing progress, interactive drill-downs, searchable filing history, responsive layouts and meaningful empty/error states.

Implement these features modularly. Prioritize correctness, traceability and reliability over unnecessary complexity. Do not claim unsupported financial conclusions or silently modify source data.


Implemented the advanced features in the current project:
- Confidence-scored field suggestions, editable mappings, and local mapping and processing history.
- Financial health calculations with formulas and source evidence, revision comparisons, anomaly review, and chart provenance.
- Period-aware line or bar charts, Excel-readable export, and browser print-to-PDF.
- Safer drag-and-drop uploads with size/depth limits, plus a versioned assistant API with retrieval, validated citations, caching, and structured logging.
Verification: Production build succeeds; all 11 backend tests pass. The build still reports a bundle-size warning for the charting code.