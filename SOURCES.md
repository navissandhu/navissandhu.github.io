# Source map — where the portfolio content comes from

This file records the local source projects used to research and write the portfolio.
Keep it updated whenever a page is edited from a new source.

**Workspace root:** `C:\Users\HP\Documents\aiProjs`
**Site project:** `C:\Users\HP\Documents\aiProjs\portfolio`

Paths below are relative to the workspace root (so `../<project>/` from this repo).
Open files read-only unless you are intentionally editing the source study itself.

---

## Quick map: page → source

| Site page | Source project(s) | Primary files |
|---|---|---|
| Home `/` (`src/pages/index.astro`) | `ag-p1-frmworkanalysis`, `default-person`, `phone-app` | `final-report.md`, `SUMMARY.md`, `FINDINGS_SPORT.md`, `phone-app/customCVs/navjeet-singh-cv-original-plus-projects.md` |
| Research index `/research` | `ag-p1-frmworkanalysis`, `default-person` | `till-now-summary.md`, `2dscoring-frameworks.md`, `default-person/README.md` |
| Executive summary `/research/summary` | `ag-p1-frmworkanalysis` | `final-report.md`, `revised-rubric-comparison.md`, `rubric-comparison.md`, `incident-*-analysis.md` |
| Matrix `/research/matrix` | `ag-p1-frmworkanalysis` | `revised-rubric-comparison.md`, `2dscoring-frameworks.md`, `incident-*-analysis.md`, `graphs/` |
| Incident briefs `/research/incidents` | `ag-p1-frmworkanalysis` | `incident-1-analysis.md` … `incident-5-analysis.md`, `incident1.md`, `incidents.md`, `incident1/phase*.md` |
| Default Person `/research/default-person` | `default-person` | `README.md`, `SUMMARY.md`, `FINDINGS*.md`, `EXECUTIVE_SUMMARY*.md`, `experiment/` |
| Policy brief `/research/brief` | `ag-p1-frmworkanalysis` | Derived from `final-report.md`; no separate brief source file yet (status: in preparation) |
| Work: BGV `/work/bgv` | `phone-app` (partial) | CV files only; no dedicated source study found under `aiProjs` (see "Gaps") |
| Work: Unified Data Platform `/work/unified-data-platform` | `phone-app` (partial) | CV files only; no dedicated source study found under `aiProjs` (see "Gaps") |
| About `/about` | `phone-app` | `customCVs/navjeet-singh-cv-original-plus-projects.md`, `customCVs/navjeet-singh-cv-master.md`, `NavjeetSingh.pdf` |
| Writing `/writing` | `ag-p1-frmworkanalysis`, `documents-self-created` | `Linkedin.md`, `revise-Li-posts.md`, `revised-LI-posts.md`, `Linkedin-Posts-AI-in-Govt.docx` |

---

## 1. `ag-p1-frmworkanalysis` — Stress-testing AI governance

**Path:** `C:\Users\HP\Documents\aiProjs\ag-p1-frmworkanalysis`

| File / folder | What it contains |
|---|---|
| `final-report.md` | Main report (~30k words): abstract, scope, two-horizon method, enforceability cap, results, recommendations, limitations |
| `till-now-summary.md` | Self-contained onboarding brief: objective, locked scope, status, next steps |
| `frameworks.md`, `objective and process.md` | Locked scope: the 8 frameworks and project objective |
| `2dscoring-frameworks.md` | Final numeric scores: technical (max 48) and normative (max 16) horizons |
| `revised-rubric-comparison.md`, `rubric-comparison.md` | Rubric definitions, 12-dimension matrix with clause citations, scorecards, earlier version |
| `incident1.md`, `incidents.md`, `incident-1-analysis.md` … `incident-5-analysis.md` | Full incident analyses and root-cause-to-control mappings (source tables for graphs 1) |
| `incident1/phase1_framework_profiles.md` … `phase4_mitigation_mapping.md` | Phase-level workings for incident 1 |
| `incident and framework markdown diagramas.md` | Diagram/mapping notes |
| `Linkedin.md`, `revise-Li-posts.md`, `revised-LI-posts.md` | LinkedIn posts derived from the study (source for `/writing`) |
| `sources/` | Source text extracts, official PDFs, `MANIFEST.md`, `CITATION-AUDIT.md` |
| `evidence/` | `clause-register.csv` / `.md`, verification method and report, archived source PDFs/HTML and `SHA256SUMS.txt` |
| `tools/` | Verification and build scripts: `audit_scores.py`, `build_sources.py`, `drop_iso.py`, `verify_citations.py` |
| `audit/` | `build_register.py`, `extract_text.py` |
| `graphs/` | `generate_graphs.py`, `generate_ladder_graphs.py`, four PNGs, and a detailed `README.md` documenting methodology and regeneration |

**Visuals copied to the site:** `graphs/graph1-prevention-vs-mitigation.png` and `graphs/graph2-technical-vs-normative.png` → `public/images/`. `graph3-legal-ladder.png` and `graph4-legal-staircase.png` exist in the source and in `public/images/` but are **not yet referenced** by any page.

**Important version caveat:** the site currently publishes the *earlier* score set (China CAC 41, ISO/IEC 42001 30, EU 34, UK 23, NIST 22, India 14, OECD 14, UNESCO 6). `final-report.md` (10 Nov 2026) and `2dscoring-frameworks.md` use the *revised* set that excludes ISO/IEC 42001 (paywalled/unverifiable) and applies the enforceability cap: EU 34, China 32, UK 23, NIST 22, India 15, OECD 14, UNESCO 6. Check which version is intended before updating the summary/matrix text.

---

## 2. `default-person` — The Default Person

**Path:** `C:\Users\HP\Documents\aiProjs\default-person`

| File / folder | What it contains |
|---|---|
| `README.md` | Thesis, positioning, research questions, file index |
| `SUMMARY.md` | Whole project on one page: CV entry, method, key numbers, limits |
| `FINDINGS.md` | Two-role gender pilot (600 generations) |
| `FINDINGS_GEOGRAPHY.md` | Eight-condition geography pilot (1,200 generations) |
| `FINDINGS_SPORT.md` | Sport-roles pilot: swimmer vs MMA fighter, 87.5-point gap |
| `FINDINGS_PROFILES.md` | Four-profile pilot (wheat, rice, orphan, widow) |
| `EXECUTIVE_SUMMARY.md`, `EXECUTIVE_SUMMARY_PROFILES.md` | One-page summaries |
| `OBJECTIVES.md`, `BRAINSTORM.md` | Plain-language objectives and idea space |
| `experiment/` | Runners, analysers, frozen protocols (`PROTOCOL*.md`), prompts, `results*.json`, audit samples, raw generations |
| `experiment/*.py` | `runner.py`, `analyze.py`, `analyze_geo.py`, `analyze_sport.py`, `analyze_profiles.py`, `geo_extract.py`, `geo_gazetteer.py` |

**Version caveat:** the website describes **three pilots / 2,200 generations** (gender, geography, sport). The source repo now has a **fourth pilot** (four-profile, 800 generations, 4 Dec 2026), for **four pilots / 3,000 generations** total. Update the site counts only after deciding whether to include the fourth pilot.

**Sibling project:** `..\cot-faithfulness-eval` is the first study in the same two-project programme (whether reasoning traces match decisions). It is mentioned in the CV but has **no page on the site yet**.

---

## 3. `phone-app` — Career workspace (source for bio/CV facts)

**Path:** `C:\Users\HP\Documents\aiProjs\phone-app`

| File | What it contains |
|---|---|
| `customCVs/navjeet-singh-cv-original-plus-projects.md` | Full CV with professional background, Infosys roles, BGV and Unified Data Platform summaries, research entries, education, certifications |
| `customCVs/navjeet-singh-cv-master.md` | Master CV variant |
| `NavjeetSingh.pdf` | PDF CV |
| `naukri/naukri-profile-copy.md` | Naukri profile copy |
| `case-studies/NeGD.md` | Separate case study (not currently on the portfolio) |
| `interview-prep/`, `fellowships/`, `outreach/`, `skills-plan.md`, `*-roles.md`, `tracker.xlsx` | Personal job-search material — not site sources |

**Privacy note:** this folder is a private career workspace containing personal contact details and application records. Use it only to verify About-page facts; do not copy raw application content into the public site.

---

## 4. Other workspace projects (not currently site sources)

| Project | Path | Current role |
|---|---|---|
| `cot-faithfulness-eval` | `cot-faithfulness-eval\` | CoT faithfulness harness (README, `src/`, `scenarios/`, `tests/`, `tools/`, `deepseek-review-*.md`, `UPDATE_LOG.md`). Sibling study; candidate for a future research page |
| `documents-self-created` | `documents-self-created\` | `Linkedin-Posts-AI-in-Govt.docx` — early LinkedIn writing |
| `explain-papers` | `explain-papers\` | Plain-language RAG paper notes (`explained/`, `pending/`, `tools/`) |
| `CTU-EV` | `CTU-EV\` | Chandigarh EV bus analysis (`app.py`, `model.py`, `notes/`, `resources/`) |
| `zomato` | `zomato\` | Zomato analysis app (`app.py`, `model.py`, `notes/`, `resources/`) |
| `helper-assist` | `helper-assist\` | OpenCode agent/command design notes (`docs/`, `projects/`) |

---

## Gaps and things to verify

1. **BGV and Unified Data Platform case studies** have no dedicated source document under `aiProjs` — only the CV summaries in `phone-app/customCVs/` match their facts. The published pages in `src/pages/work/` are currently the most detailed write-ups.
2. **Policy brief** (`/research/brief`) is only a structure/preview; no source draft exists yet.
3. **Third case study** (Compliance programme) is marked "in preparation" on `/work`.
4. **Research scores differ** between the published site and the latest `ag-p1-frmworkanalysis` files (see version caveat above).
5. **Default Person counts differ** (site: 3 pilots / 2,200; source: 4 pilots / 3,000).
6. `graph3-legal-ladder.png` and `graph4-legal-staircase.png` are copied into `public/images/` but unused.
