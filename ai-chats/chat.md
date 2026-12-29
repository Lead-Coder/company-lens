I would build this as a **Financial Storytelling Dashboard** rather than a traditional financial dashboard. The main objective is to make someone understand the company's entire journey in 60 seconds without having to read raw MCA-style filings.

My recommendation is to focus heavily on **AI-powered storytelling, intelligent data cleaning, and a polished UI** because AI steering carries 35% of the marks.

# **1. What should you build?**

# **CompanyLens**

From company filings to business stories.

[LayerNext | AI Agents for Finance Operations](https://images.openai.com/static-rsc-4/Sd0rI_p7VePoSlpuL_73Uk9ejH2mTZKgyT9Iv1kFoKsfF91udQmTqcwCcVGCUCKgb1mo6bTBk8Z6n0slN8jeh9yeYZ4xx2r_bGwX9o1Z4AEDTCvmlr04a9ji67eDYNh6XRRiGCQPmNcxasYxI3HsoXKDXOeIghvUo6xcimHfkhE?purpose=inline)

[layernext.ai](https://www.layernext.ai/?utm_source=chatgpt.com)

Imagine a page where a business owner enters and immediately sees:

- How the company started and evolved.
- Whether its revenue and profits are growing.
- Important business events such as loans, funding and director changes.
- Financial warning signs and inconsistencies.
- An AI-generated explanation in simple business language.

# **2. Recommended dashboard features**

I would build these six major sections.

[Fractional CFO & Accounting Services for SMBs & Startups | Kordis](https://images.openai.com/static-rsc-4/heqycXd7YuHdUgv9tlNOMZekPkKN_jfFE1ipx-NRc4j7moDpTQVLI5eI5_OZiH0_hGZeoIxQDQiGq9Ki-fI0FPrxbOPsY6VYuFnWOE3VV-dDaFApu5pAo_jkVVme_VY53FJPmb6J2wij_Aj9iENb9a553kX4fbTPc6QT0IM9BmY?purpose=inline)

**1. Company Overview**

Company name, incorporation date, current financial year, total filings, latest revenue, latest profit and company status (where supported by the data).

[Propel—E-commerce Admin Dashboard by Precious Anizoba on Dribbble](https://images.openai.com/static-rsc-4/mTpxsJoGWKaRkWfS3oyGRFXUteQ8EjItEMBgJaBHHZQ3ZCXKwU9JBmhh2q6DqCeEFiZMd0axFvQLUUy75T8I1j-ehHDORRjfHdPF9oUTscUMXhBY3UXTm2RqelEp0TUrSDdN12_sl4TfVskUnW_MNepYZKRMQkO6ETyFHcx4Fy4?purpose=inline)

**2. Financial Growth Explorer**

Interactive revenue and profit charts, year-on-year growth, profit margins, and the ability to switch between INR, lakhs and crores.

[Timeline Maker - Build Visual Timelines from Your Data | Crowgrid](https://images.openai.com/static-rsc-4/Za1NIj392Zz5VlyEPrZsr8V_gi_RJ6utghP3aE9-c8hk-BEmV-muL0Wnm6hTH_nKuYa2qDiLWm0N-hyIxC8YJ7Wfmdpf0Am7VRpH-jqqWolMkQcrS98Jd12nMkQKPyA5qdPeqVk-Yao8sAJYmDZr8vmSi632eYA4gtqRV0WigsE?purpose=inline)

**3. Company Journey Timeline**

A chronological visual story showing incorporation, fundraising, loans, director changes, annual returns and financial milestones.

[AI Internal Audit Platform | Continuous Risk Monitoring](https://images.openai.com/static-rsc-4/TxiQVE7lu8yBmTTK9X72LPDF-wex5nAaeS70Q7MPYSiLx1vB-Zm6sGRaIUux8aXZjtJQerda2_cTZiDsAgpTVM0F5gLjITHzHnaDjW-t8RHDGS0OTieBl3ozgIxLajKQJd1dq0NbgtczUvkmEKRCCROiqUvYSBA-Ap8rXxXypNw?purpose=inline)

**4. AI Business Insights**

AI explains what happened in simple English, for example: "The company experienced a significant revenue expansion, but its profitability needs closer attention."

[Data Observability Tools: AI-Powered Monitoring | Ataccama](https://images.openai.com/static-rsc-4/cLvKOhw6VZYeMuYb8-IS_DqRcnJ0uf0K_AcGLHm5_Z1KcwkCVBikR1c_QuZn7cEasc7jaMwd3CbXxNEqCOhPGsq1zJHr-EhL94d0bG9DY0picw5WIWPvjLXlzYTaF55j_qYyaAM6ZjvScstZFGQbXyo9ROh6rx2z1mTbsmrTZWo?purpose=inline)

**5. Data Quality & Anomaly Detection**

Identify duplicate filings, inconsistent units, missing financial years, revised filings and suspicious chronological sequences.

**6. Ask Your Company**

A conversational AI assistant where users ask questions such as "Why did profit decrease?" or "How much money did the company raise?"

# **3. Important: Understand the actual dataset**

I checked the supplied JSON. It contains filings for **Tarangini Packaging Private Limited**, including accounts, annual returns, share allotment, loans and director changes.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://careers.filesure.in\&sz=32)

careers.filesure.in



There are some interesting data-quality challenges deliberately worth handling:

| Problem                                      | Your system should do                           |
| -------------------------------------------- | ----------------------------------------------- |
| Duplicate S1081 filing                       | Detect and remove duplicate                     |
| Revised 2021-22 accounts                     | Prefer revised filing                           |
| Revenue recorded in rupees, lakhs and crores | Normalize everything to INR                     |
| Loan repaid appears before loan registration | Flag chronological inconsistency                |
| Different filing date formats                | Normalize dates                                 |
| Missing financial years                      | Preserve as event-only filings                  |
| Unusual 2023-24 revenue figure               | Flag for review rather than silently correcting |

These are excellent opportunities to demonstrate intelligent data handling.

**Important:** Never silently modify questionable financial figures. Show the original value, explain the issue and tell the user how the system handled it.

# **4. Recommended architecture**

I recommend React + TypeScript for the frontend and Python + FastAPI for the backend.

## **System architecture**

**Input: filings.json**

Raw company filings

**FastAPI Backend**

File loading · Parsing · Schema validation

**Data Processing Engine**

Deduplication

Unit normalization

Date validation

Financial calculations

**AI Intelligence Layer**

1\. Financial insight generation

2\. Business event summarization

3\. Risk and anomaly explanations

4\. Question-answering over validated data

LLM + structured prompts + JSON output validation

**React + TypeScript Dashboard**

Charts · Timeline · AI Insights · Data Quality · Q&A

### **Suggested technology stack**

| Component       | Technology                    |
| --------------- | ----------------------------- |
| Frontend        | React, TypeScript, Vite       |
| Styling         | Tailwind CSS, shadcn/ui       |
| Charts          | Recharts                      |
| Backend         | Python, FastAPI               |
| Data processing | Pandas, Pydantic              |
| AI              | OpenAI API or another LLM API |
| Deployment      | Vercel + Render               |

You don't need a database for this assignment. The supplied JSON is sufficient. Keep the architecture modular so another company's filings can be loaded later.

# **5. Interesting features that can make your submission stand out**

These are the features I would prioritize to make the project feel like a real Filesure product.

High priority

**AI-generated 60-second company story**

Generate a short narrative with three parts:

- The beginning: how the company started.
- The journey: important financial and management changes.
- The current picture: growth, profitability and concerns.

High priority

**Explain every anomaly**

Don't just show a red warning. Explain what was detected, why it matters, what the system did and whether manual verification is needed.

Differentiator

**Financial Health Indicator**

Create a transparent indicator based on revenue growth, profitability, profit margin and data quality. Show the underlying factors instead of presenting it as an authoritative credit rating.

Differentiator

**Ask AI with evidence**

Every AI answer should reference the relevant financial year or filing ID. This reduces unsupported AI-generated claims.

Differentiator

**Original vs. Corrected Data**

Let users inspect the original filing alongside the normalized value and the reason for the transformation.

# **6. How to score well on the assessment**

The evaluation specifically rewards AI steering, architecture, functionality and presentation. Here's how I would approach it.

| Assessment         | What you should demonstrate                                                                                     |
| ------------------ | --------------------------------------------------------------------------------------------------------------- |
| AI steering – 35   | Structured LLM prompts, contextual storytelling, anomaly explanations, evidence-grounded Q&A, output validation |
| Architecture – 20  | Modular processing pipeline, clear separation of AI and deterministic logic, reusable APIs                      |
| Functionality – 20 | All filings processed, interactive charts, timeline, filters, error handling                                    |
| Presentation – 15  | Clear first-screen story, useful insights, professional copywriting                                             |
| Design – 10        | Responsive layout, typography, spacing, consistent colour system                                                |

Pay particular attention to AI steering: **don't send raw JSON to an LLM and simply ask it to summarize.**

Instead:

1. Clean and normalize the financial data using Python.
2. Calculate revenue growth, profit margins and other metrics deterministically.
3. Detect anomalies using explicit validation rules.
4. Send validated metrics and detected events to the LLM.
5. Ask the LLM to generate a business-friendly narrative in a fixed JSON schema.
6. Validate the response and ensure financial claims match the source data.
7. Display the narrative with supporting filing references.

This is a much stronger AI architecture than a basic chatbot.

# **7. Suggested development order**

I'd build it in this sequence:

- **Step 1:** Download and understand the JSON structure.
- **Step 2:** Implement data parsing, normalization, deduplication and anomaly detection.
- **Step 3:** Build FastAPI endpoints for company overview, financial metrics, timeline and anomalies.
- **Step 4:** Integrate an LLM for company storytelling and anomaly explanations.
- **Step 5:** Build the React dashboard with charts, timeline and insights.
- **Step 6:** Add the Ask AI interface and evidence references.
- **Step 7:** Test empty JSON, malformed JSON, duplicate records, missing values and unusually large datasets.
- **Step 8:** Make it responsive and deploy.

**Deployment:** Vercel for frontend and Render for backend. Include a demo company that loads automatically so evaluators can immediately explore the application.

## **My final recommendation**

Don't make this look like another generic financial analytics dashboard.

Build **CompanyLens – An AI-powered company intelligence and storytelling platform.**

The experience should be:

**Open website → Understand company in 10 seconds → Explore its financial journey → Discover hidden problems → Ask AI questions → Download an executive report.**

That single user journey will tie all your features together and make the project feel like a product that could genuinely be launched on Filesure.in.

I can also help you create the complete project blueprint, including the folder structure, API specifications, AI prompts, data-cleaning rules and a detailed UI implementation plan.


*PROMPT* : how to make the project so that it handles any type of json fields etc. 
answer in short


The best approach is to build a **schema-agnostic JSON processing engine** rather than hardcoding fields like `revenue`, `profit`, `directors`, etc.

I recommend this architecture:

### **1. Dynamic JSON ingestion**

- Accept any valid JSON file.
- Recursively inspect nested objects, arrays and fields.
- Detect field names, data types, structures and relationships.
- Handle missing, null and unexpected fields.

### **2. Schema discovery engine**

Automatically identify:

- Company-related information.
- Financial fields (revenue, profit, assets, liabilities).
- Dates and financial years.
- Events (loans, directors, share allotments).
- Unknown or custom fields.

Use field-name patterns, data types and contextual relationships rather than exact field names alone.

### **3. Dynamic normalization**

Create a common internal representation.

For example:

| Input field          | Normalized field   |
| -------------------- | ------------------ |
| `turnover`           | revenue            |
| `total_income`       | revenue            |
| `net_profit`         | profit             |
| `PAT`                | profit             |
| `incorporation_date` | company_event_date |

Keep the original field and value alongside every normalized value.

### **4. Confidence-based mapping**

Not every field can be identified reliably.

- High confidence: automatically map.
- Medium confidence: map but flag for review.
- Low confidence: preserve as an unknown field.

Never discard information just because you don't recognize a field.

### **5. Dynamic visualization**

Instead of fixed dashboard components:

- Detect available financial metrics and generate charts accordingly.
- Generate timelines from detected dates and events.
- Hide unavailable sections gracefully.
- Display unknown fields in an expandable raw-data explorer.

### **6. AI interpretation**

Send the discovered schema, normalized metrics and relevant events to an LLM.

Ask it to:

- Understand unfamiliar field names.
- Categorize business events.
- Generate company stories.
- Explain anomalies.
- Suggest meaningful visualizations.

**Important:** Let Python handle calculations and validation; use AI for interpretation and storytelling.

### **Recommended architecture**

**Any JSON Input**

**Dynamic Schema Discovery**

**Field Classification & Mapping**

**Normalization & Validation**

**AI Interpretation Engine**

**Dynamic Dashboard Generator**

**My strongest recommendation:** Build a reusable JSON intelligence engine with a company-filings module on top of it. This way, your application can handle different JSON structures and future company datasets without rewriting the entire application.


*PROMPT* : make a short prompt to give to an llm to guide the building of the project , give short concise prompt

Build **CompanyLens – an AI-powered Company Financial Storytelling Platform** that converts company filing JSON data into an intuitive business dashboard.

**Core requirements:**

1. Build a schema-agnostic JSON ingestion engine that handles dynamic, nested, unfamiliar and varying JSON structures without hardcoding field names.
2. Implement automatic schema discovery, field classification, normalization, deduplication and data validation.
3. Preserve original data and flag missing values, inconsistencies, duplicates and suspicious financial figures with clear explanations.
4. Generate interactive financial charts, company timelines, revenue/profit trends and business insights based on available data.
5. Integrate an LLM for company storytelling, anomaly explanations and conversational Q&A grounded in actual filing data.
6. Build a premium, responsive UI suitable for CAs, lawyers and business owners, with graceful handling of empty, invalid and large JSON files.
7. Keep the architecture modular, scalable and reusable for different company datasets.

**Suggested stack:** React + TypeScript + Tailwind CSS + FastAPI + Python + Pandas + LLM API + Recharts.

Prioritize accuracy, explainability, dynamic data handling, excellent UI/UX and production-quality code. Avoid hardcoded assumptions. Build incrementally, test each module and ensure the application is deployable on free hosting platforms.


*PROMPT* : what are interesting architecture and design pattern practices that are followed in above project and what all should be added

For CompanyLens, I'd recommend implementing some proper software architecture patterns rather than building everything inside a few large FastAPI routes. This will make the project more impressive from an architecture perspective and demonstrate engineering maturity.

Here are the practices I'd add.

## **1. Architecture patterns to implement**

**1. Modular Clean Architecture**

Must have

Separate business logic from frameworks, APIs and external services.

Example modules:

- Ingestion
- Schema Discovery
- Data Normalization
- Anomaly Detection
- Financial Analytics
- AI Storytelling
- Reporting

**2. Pipeline Architecture**

Must have

Process JSON through independent stages:

`Ingestion → Parsing → Schema Discovery → Mapping → Validation → Analytics → AI → Dashboard`

Each stage should produce structured output and report errors without unnecessarily crashing the entire pipeline.

**3. Strategy Pattern**

Must have

Different JSON structures may require different processing strategies.

For example:

- Financial filing parser
- Annual return parser
- Director information parser
- Generic JSON parser

Select the appropriate parser dynamically.

**4. Adapter Pattern**

Recommended

Convert different input formats into one standardized internal representation.

Example: `turnover`, `total_income`, and `revenue` can map to a common financial metric while preserving their original names.

**5. Rule Engine Pattern**

Recommended

Keep anomaly detection rules independent and configurable.

Example:

- Duplicate filing detection
- Missing financial year
- Revenue inconsistencies
- Unusual profit changes
- Chronological violations

**6. Repository Pattern**

Recommended

Separate data access from business logic. This makes it easier to switch from JSON files to databases or other storage systems later.

**7. Event-Driven Processing**

Advanced

Represent important processing milestones as events, such as `FileUploaded`, `SchemaDiscovered`, `AnomalyDetected` and `ReportGenerated`. Useful for audit trails and future asynchronous processing.

## **2. Interesting AI engineering practices**

These are particularly important because AI steering accounts for 35% of your assessment.

| Practice               | How to implement                                                |
| ---------------------- | --------------------------------------------------------------- |
| Structured LLM outputs | Enforce Pydantic JSON schemas                                   |
| Tool/function calling  | Let AI request specific financial metrics                       |
| RAG                    | Retrieve relevant filing records for company Q&A                |
| Human-in-the-loop      | Allow users to review uncertain field mappings                  |
| Confidence scoring     | Track confidence in schema mappings and anomaly classifications |
| Guardrails             | Prevent AI from inventing financial figures                     |
| Prompt versioning      | Maintain reusable, versioned prompts                            |
| LLM fallback           | Handle API failures and invalid responses gracefully            |

**One important design decision:** Don't let the LLM independently calculate revenue, profit or financial ratios. Use deterministic Python calculations and let the LLM explain the results.

## **3. Design practices to add**

I'd make the interface feel like a premium financial intelligence product rather than a college project.

[AI-Driven Finance Operations Dashboard by Tuğba Sel on Dribbble](https://images.openai.com/static-rsc-4/vobTCKwJz8GCmSddE_ZtilYHnuwWMHBZfUvxWWa4wk4SxYprjkm61qLOyKD30ZH-aLJLPDrJqdUPI60aHwpWLJ1QbPowLSxvFpWdJHoIJ5FLBZylE2NwYB4UuGDsvW6jGnj6LUye_lLt8paIKfUGAj99ec9sgh_ufp_ChZ4NFZs?purpose=inline)

**Progressive disclosure**

Show the company story and important insights first. Put detailed filings, raw JSON and technical explanations behind expandable sections.

[AI-Powered Business Dashboards | Real-Time Data Analytics](https://images.openai.com/static-rsc-4/nuEqkpe09onCoo9KTbxcE7n1pFdIwXQZ63TZ70-vimMtna4PoZmZ_UmdId455lf3WbetZKlaQDMKER0Da9B5F0_1BuqdCaiiq4WLLTIY33HXjhkNdEGrL6SeOj3JcGIkygRGcjSm33KkIaeh2402C0hIU8KtDQLcdEwlKZeYKt4?purpose=inline)

**Contextual visualizations**

Generate charts only when relevant data exists. Never show empty or meaningless charts.

[Building With AI: From Better Prompts to Working Apps](https://images.openai.com/static-rsc-4/WtRCtfQ6uUyzJvuXmfwI05g3-ItbAsTGWw3ICN1cFpU3PpfLhy4a5b0Q-HjmsBA_paiJgFrDLYlK3zIrg96dcid4yvhWqMboUgE5HV1i4ITRr6oXNkDLM7FZ2ALZk-B0N_SGSss_JGkZ2sH2ZgtTNR-CUa7UChWrCGB25L38FBs?purpose=inline)

**Data provenance**

Every financial insight should link back to the original filing and field from which it was derived.

[Analytics Chart | Responsive Dashboard (Daily UI 018) by Karan Padhmanaban on Dribbble](https://images.openai.com/static-rsc-4/HjUqUbYXGvtTy6np9ArGu3TaLJQRWBsJnJxp_eFCAtG-jEiqTJIE7xnt8cluIz6IbY-vFOuYvL90pFAnUBHUfzMIRfa0C1OcVbB9vE-4AP6FiM8GU1QSWEy1rKD9Nird9FbnnUoVaoCllV6J2nKjRMhamjnjARsXWSsakafAt1w?purpose=inline)

**Responsive-first design**

Use collapsible navigation, stacked financial cards, touch-friendly charts and readable mobile timelines.

## **4. Additional engineering practices**

These will make your implementation more production-ready:

- **Observability:** Structured logs, processing duration, error tracking and AI token usage.
- **Idempotency:** Re-uploading the same JSON shouldn't create duplicate records or change results unexpectedly.
- **Caching:** Cache normalized data and expensive AI-generated insights.
- **Versioning:** Track processing-engine and normalization-rule versions.
- **Testing:** Unit tests, integration tests and malformed/large JSON stress tests.
- **Security:** File size limits, JSON depth limits, input validation and protection against prompt injection inside uploaded data.

## **5. My recommended final architecture**

**React Frontend**

Dashboard · Timeline · Charts · AI Chat · Reports

**FastAPI / Application Layer**

API Gateway · Validation · Use Cases

**Core Processing Layer**

Ingestion Engine

Schema Discovery

Adapter / Mapping

Normalization

Rule Engine

Financial Analytics

**AI Intelligence Layer**

RAG · LLM · Structured Outputs · Guardrails

**Output & Audit Layer**

Insights · Evidence · Reports · Processing Logs

## **My priority recommendation**

Don't implement every pattern just for the sake of mentioning it in your documentation.

I'd prioritize these seven:

1. Clean/Modular Architecture
2. Pipeline Pattern
3. Strategy + Adapter Patterns
4. Configurable Rule Engine
5. RAG with evidence-grounded answers
6. Human-in-the-loop schema mapping
7. Data provenance and auditability

These give you a strong combination of **software engineering, AI engineering, scalability and explainability**—exactly what I'd want to demonstrate in an AI engineering assignment.



*PROMPT* : Before presenting CompanyLens, there are some important technical concepts and design decisions you should understand. Evaluators may ask why you chose a particular architecture, how your system handles unfamiliar JSON, and whether the AI can be trusted with financial information.

Here are the most important things to prepare.

## **1. Technical concepts you must understand**

| Concept                        | What you should know                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------ |
| Schema-agnostic processing     | How your system understands JSON without assuming fixed field names or structures.   |
| Schema inference               | How you identify field types, nested objects, arrays and possible meanings.          |
| Canonical data model           | Why different source fields are converted into a common internal representation.     |
| Data provenance                | How every displayed insight can be traced to its original filing.                    |
| Idempotency                    | Why processing the same file twice should not create duplicate records.              |
| Deterministic vs AI processing | Why calculations and validation should use Python, while AI handles interpretation.  |
| Confidence scoring             | How your application handles uncertain field mappings instead of making assumptions. |
| RAG                            | How AI retrieves relevant filing information before answering questions.             |

## **2. Important financial concepts**

You should be able to explain these without hesitation:

- **Revenue:** Money earned through business operations.
- **Net profit:** Money remaining after expenses and taxes.
- **Profit margin:** Net profit divided by revenue × 100.
- **Year-on-year growth:** Percentage change compared with the previous year.
- **Assets:** What the company owns.
- **Liabilities:** What the company owes.
- **Share allotment:** Issuing shares to shareholders.
- **Director changes:** Changes in company management.
- **STP vs revenue growth:** Revenue growth does not necessarily mean improved profitability.

Also understand the difference between revenue, cash flow and profit. They are not interchangeable.

## **3. Questions evaluators might ask**

These are particularly important.

**Q1. How does your application handle completely different JSON structures?**

Answer: We use dynamic schema discovery, recursive JSON inspection, field classification and a canonical data model. Unknown fields are preserved instead of discarded.

**Q2. What happens if the JSON contains fields your system doesn't recognize?**

Answer: We retain the original field and value, classify it as unknown and expose it through the raw-data explorer. AI-assisted mapping can suggest its meaning, subject to confidence checks.

**Q3. Why use an LLM instead of traditional Python logic?**

Answer: Python is more reliable for numerical calculations, validation and anomaly detection. LLMs are useful for understanding context, explaining patterns and generating business-friendly narratives.

**Q4. How do you prevent AI hallucinations?**

Answer: We provide validated financial metrics and relevant filing evidence, enforce structured outputs, and verify generated numerical claims against source data.

**Q5. How do you identify duplicate filings?**

Answer: We use filing identifiers where available, supplemented by normalized content fingerprints and filing metadata.

**Q6. What if a company has missing financial years?**

Answer: We don't assume missing years have zero revenue or profit. We explicitly mark them as unavailable and avoid misleading growth calculations.

**Q7. How would you scale this to thousands of companies?**

Answer: Introduce asynchronous processing, background workers, persistent storage, caching, indexing and separate processing jobs for each company.

**Q8. How do you ensure your anomaly detection is accurate?**

Answer: We use deterministic rules, preserve the original data, explain each detected issue and distinguish genuine inconsistencies from unusual but potentially valid financial activity.

## **4. Important design decisions to defend**

These are things evaluators may challenge:

| Decision                             | Reason                                                             |
| ------------------------------------ | ------------------------------------------------------------------ |
| Why FastAPI?                         | Lightweight Python backend with validation and API support.        |
| Why React + TypeScript?              | Reusable components and type safety.                               |
| Why Pandas?                          | Convenient financial data transformation and analysis.             |
| Why Recharts?                        | Interactive, responsive financial visualizations.                  |
| Why not put everything into the LLM? | Cost, reliability, reproducibility and numerical accuracy.         |
| Why not hardcode field names?        | Different companies and filing sources can have different schemas. |
| Why keep original JSON?              | Auditability, traceability and recovery from incorrect mappings.   |

## **5. Five edge cases you should demonstrate live**

These could make a strong impression during your presentation.

## **Live demonstration checklist**

0 of 5 tested

0%

Upload a valid company JSON with nested objects and arrays.

Upload a JSON containing unknown/custom financial field names.

Upload duplicate and revised filings.

Upload JSON with missing values, inconsistent units and invalid dates.

Upload empty, malformed or unusually large JSON.

## **6. One important thing: Know your limitations**

Don't claim that your application understands absolutely every JSON file.

A schema-agnostic engine can parse arbitrary valid JSON, but it cannot reliably understand every unknown business concept automatically.

Be transparent:

- Parsing is generic.
- Field interpretation is confidence-based.
- Financial calculations require correctly identified metrics.
- AI-generated explanations need evidence.
- An anomaly is not necessarily fraud or financial misconduct.

This distinction will make your technical explanation much more credible.

## **7. How I would structure your presentation**

For a 5-minute presentation:

| Time      | What to present                                                           |
| --------- | ------------------------------------------------------------------------- |
| 0:00–0:40 | Problem statement and why raw company filings are difficult to understand |
| 0:40–1:30 | Architecture and dynamic JSON processing                                  |
| 1:30–3:00 | Live dashboard demonstration                                              |
| 3:00–4:00 | AI storytelling, anomaly detection and evidence-backed Q&A                |
| 4:00–5:00 | Edge cases, scalability and future improvements                           |

**My biggest advice:** Don't spend the entire presentation explaining technologies and architecture. Open the application, upload the JSON and demonstrate how raw filings become an understandable company story.

The evaluator should leave thinking: *This person hasn't just built a dashboard; they've built an intelligent system that can interpret messy business data while remaining transparent about its limitations.*