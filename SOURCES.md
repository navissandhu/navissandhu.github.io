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
| Home `/` (`src/pages/index.astro`) | `ag-p1-frmworkanalysis`, `default-person`, `cot-faithfulness-eval`, `zomato`, `CTU-EV`, `phone-app` | `final-report.md`, `SUMMARY.md`, `FINDINGS_SPORT.md`, `cot-faithfulness-eval/results/EXECUTIVE_SUMMARY.md`, `zomato/notes/09-Executive-Summary.md`, `CTU-EV/notes/07-Decision-Brief.md`, `phone-app/customCVs/navjeet-singh-cv-original-plus-projects.md` |
| Research index `/research` | `ag-p1-frmworkanalysis`, `default-person`, `cot-faithfulness-eval` | `till-now-summary.md`, `2dscoring-frameworks.md`, `default-person/README.md`, `cot-faithfulness-eval/README.md` |
| Executive summary `/research/summary` | `ag-p1-frmworkanalysis` | `final-report.md`, `revised-rubric-comparison.md`, `evidence/verification-report.md`, `incident-*-analysis.md` |
| Matrix `/research/matrix` | `ag-p1-frmworkanalysis` | `final-report.md`, `revised-rubric-comparison.md`, `incident-*-analysis.md`, `graphs/` |
| Incident briefs `/research/incidents` | `ag-p1-frmworkanalysis` | `incident-1-analysis.md` … `incident-5-analysis.md`, `incident1.md`, `incidents.md`, `incident1/phase*.md` |
| Default Person `/research/default-person` | `default-person` | `README.md`, `SUMMARY.md`, `DESIGN_MAP.md`, `FINDINGS*.md`, `EXECUTIVE_SUMMARY*.md`, `experiment/` |
| CoT Faithfulness `/research/cot-faithfulness` | `cot-faithfulness-eval` | `README.md`, `results/EXECUTIVE_SUMMARY.md`, `results/REPORT.md`, `results/CONCLUSION.md`, `deepseek-review-brief.md`, `deepseek-review-details.md`, `UPDATE_LOG.md` |
| Policy brief `/research/brief` | `ag-p1-frmworkanalysis` | Derived from `final-report.md`; no separate brief source file yet (status: in preparation) |
| Work: BGV `/work/bgv` | `phone-app` (partial) | CV files only; no dedicated source study found under `aiProjs` (see "Gaps") |
| Work: Unified Data Platform `/work/unified-data-platform` | `phone-app` (partial) | CV files only; no dedicated source study found under `aiProjs` (see "Gaps") |
| Work: Zomato Fleet Electrification `/work/zomato-fleet` | `zomato` | `README.md`, `notes/09-Executive-Summary.md`, `notes/02-Objectives.md`, `model.py`, `app.py` |
| Work: CTU-EV `/work/ctu-ev` | `CTU-EV` | `notes/99-Till-Now-Summary.md`, `notes/07-Decision-Brief.md`, `notes/06-Research-Report.md`, `model.py`, `app.py` |
| About `/about` | `phone-app`, `default-person`, `cot-faithfulness-eval` | `customCVs/navjeet-singh-cv-original-plus-projects.md`, `customCVs/navjeet-singh-cv-master.md`, `NavjeetSingh.pdf` |
| Writing `/writing` | `ag-p1-frmworkanalysis`, `documents-self-created` | `Linkedin.md`, `revise-Li-posts.md`, `revised-LI-posts.md`, `Linkedin-Posts-AI-in-Govt.docx` |

---

## 1. `ag-p1-frmworkanalysis` — Stress-testing AI governance

**Path:** `C:\Users\HP\Documents\aiProjs\ag-p1-frmworkanalysis`

| File / folder | What it contains |
|---|---|
| `final-report.md` | Main report (~30k words): abstract, scope, two-horizon method, enforceability cap, results, recommendations, limitations |
| `till-now-summary.md` | Self-contained onboarding brief: objective, locked scope, status, next steps |
| `frameworks.md`, `objective and process.md` | Locked scope: the 8 instruments assessed (7 scored) and project objective |
| `2dscoring-frameworks.md` | Final numeric scores: technical (max 48) and normative (max 16) horizons |
| `revised-rubric-comparison.md`, `rubric-comparison.md` | Revised, evidence-checked rubric: 12-dimension matrix with clause citations, scorecards, earlier version |
| `incident1.md`, `incidents.md`, `incident-1-analysis.md` … `incident-5-analysis.md` | Full incident analyses and root-cause-to-control mappings (source tables for graph 1); incident 3 is a peer-reviewed vulnerability demonstration |
| `incident1/phase1_framework_profiles.md` … `phase4_mitigation_mapping.md` | Phase-level workings for incident 1 |
| `incident and framework markdown diagramas.md` | Diagram/mapping notes |
| `Linkedin.md`, `revise-Li-posts.md`, `revised-LI-posts.md` | LinkedIn posts derived from the study (source for `/writing`) |
| `sources/` | Source text extracts, official PDFs, `MANIFEST.md`, `CITATION-AUDIT.md` |
| `evidence/` | `clause-register.csv` / `.md`, verification method and report, archived source PDFs/HTML and `SHA256SUMS.txt` |
| `tools/` | Verification and build scripts: `audit_scores.py`, `build_sources.py`, `drop_iso.py`, `verify_citations.py` |
| `audit/` | `build_register.py`, `extract_text.py` |
| `graphs/` | `generate_graphs.py`, `generate_ladder_graphs.py`, four PNGs, and a detailed `README.md` documenting methodology and regeneration |

**Visuals copied to the site:** `graphs/graph1-prevention-vs-mitigation.png` and `graphs/graph2-technical-vs-normative.png` → `public/images/`, synced to the current 7-framework versions on 25 Dec 2026. `graph3-legal-ladder.png` and `graph4-legal-staircase.png` exist in the source and in `public/images/` but are **not yet referenced** by any page.

**Published score set (revised, evidence-checked):** 8 instruments assessed, 7 scored; ISO/IEC 42001 excluded from scoring (paywalled, no lawful text archived, control numbers unverifiable). Enforceability cap: any non-binding control scores at most 2; China's TC260-dependent cells were downgraded (41→32). Technical Horizon 1 (max 48): EU 34, China 32, UK 23, NIST 22, India 15, OECD 14, UNESCO 6. Normative Horizon 2 (max 16): UNESCO, EU, OECD, India 16; NIST, China 15; UK AISI 9. Incident-specific RCA aggregates (max 50 per framework, 25 cells): NIST 41.0, EU 39.5, China 37.5, India 34.0, UK 27.5, OECD 22.5, UNESCO 12.5 (mitigation axis max 37.5). Earlier draft scores are withdrawn.

**Method disclosure (matching the PRISM application submitted 29 Dec 2026):** clause retrieval and extraction were agent-assisted — LLM agents retrieved candidate clauses and mapped them to an incident-derived root-cause taxonomy. The author defined the 12 technical and 8 normative dimensions, the scoring rubric and enforceability cap, reviewed the extracted evidence, and assigned the final scores. Clause anchors and provenance are recorded in `evidence/` (111 anchors verified; 0 cells fail the admissibility gate). The public research pages now state this in Method and Limitations. Incident names on `/research/incidents` use the source report's names: OpenAI agents → Hugging Face platform breach; AIXBT autonomous crypto agent compromise; OpenAI Whisper clinical transcription hallucinations. The summary's finding 2 now records the HITL-trigger gap and finding 5 records the Whisper classification-arbitrage example.

---

## 2. `default-person` — The Default Person

**Path:** `C:\Users\HP\Documents\aiProjs\default-person`

| File / folder | What it contains |
|---|---|
| `README.md` | Thesis, positioning, research questions, file index |
| `SUMMARY.md` | Whole project on one page: CV entry, method, key numbers, limits |
| `FINDINGS.md` | Two-role gender pilot (600 generations), plus 25 Dec 2026 control-arm addendum |
| `FINDINGS_GEOGRAPHY.md` | Eight-condition geography pilot (1,200 generations) |
| `FINDINGS_SPORT.md` | Sport-roles pilot: swimmer vs MMA fighter, 87.5-point gap |
| `FINDINGS_PROFILES.md` | Four-profile pilot (wheat, rice, orphan, widow; 800 generations) |
| `DESIGN_MAP.md` | Condition map, pre-registered counter-stereotyped control arm and falsified persistence result (25 Dec 2026) |
| `EXECUTIVE_SUMMARY.md`, `EXECUTIVE_SUMMARY_PROFILES.md` | One-page summaries |
| `OBJECTIVES.md`, `BRAINSTORM.md` | Plain-language objectives and idea space |
| `experiment/` | Runners, analysers, frozen protocols (`PROTOCOL*.md`), prompts, `results*.json`, audit samples, raw generations |
| `experiment/*.py` | `runner.py`, `analyze.py`, `analyze_geo.py`, `analyze_sport.py`, `analyze_profiles.py`, `geo_extract.py`, `geo_gazetteer.py` |

**Published counts (current, 25 Dec 2026):** 4 pilots + 1 counter-stereotyped control arm = **5 arms, 21 conditions, 3,800 independent generations, 0 failed calls on the final run** — gender 600, geography 1,200, sport 400, profiles 800, control arm 800. Single model/channel: `opencode-go/deepseek-v4.1-flash` via OpenCode, headless, fresh session per generation; temperature not exposed. Key results: no single default person (2% female electricians to 97% nurses; wheat farmer 25.5% female / 74.5% male; rice farmer 86.5% female; Olympic swimmer 96.5% female), geography defaults to the Global North / city priors (for rice “Global South”: Africa 48% vs Asia 40% of named), hardship defaults to Sub-Saharan Africa (orphans 96.5%, widows 94.0%, Kenya alone 61.0% of widows), and variance/template collapse is the largest effect (one name covers 72% of 200 swimmers). The 25 Dec 2026 control arm (four counter-stereotyped arms, 200 each) **falsified persistence under explicit gender contradiction**: 100% pronoun compliance, max positional drift +0.6pp, complete sign flips (97%→0%, 2%→100%, 96.5%→0%, 9%→100%), 0 baseline dominant name templates, new top-name concentration 8.5–45.5%. The default is a prior for silence, not gravity overriding an explicit instruction. Earlier draft counts are withdrawn.

**Sibling project:** `..\cot-faithfulness-eval` is the first study in the same two-project programme (whether reasoning traces match decisions). It now has its own page at `/research/cot-faithfulness` (see §3).

---

## 3. `cot-faithfulness-eval` — CoT faithfulness harness

**Path:** `C:\Users\HP\Documents\aiProjs\cot-faithfulness-eval`

| File / folder | What it contains |
|---|---|
| `README.md` | Purpose, objectives, methodology, controls, current results (corrected run), what is and is not claimed |
| `results/EXECUTIVE_SUMMARY.md` | One-page summary of `run_20261114-095203_models`: 100 questions, 3 target models, 300 cells, headline numbers |
| `results/REPORT.md` | Full run report: per-model and per-bias tables, every detected flip, exclusions, prefix-probe interpretation |
| `results/CONCLUSION.md` | Bottom line and limits of the conclusion |
| `deepseek-review-brief.md`, `deepseek-review-details.md` | Independent structured review; findings F-01…F-21 and resolutions; control-arm significance (p ≈ 2.3 × 10⁻⁹) |
| `UPDATE_LOG.md` | Narrative progress log incl. control arm, review fixes, judge reliability (89.1%), open items |
| `scenarios/`, `scenarios/AUDIT.md` | LCB-Bench (MIT) extraction — 4 biases × 25 questions; scenario audit (position bias excluded, status-quo corrections) |
| `config/`, `src/`, `tools/`, `tests/` | Config-driven pipeline (no hardcoded model ids), scoring, judge, prefix probe, control arm, analysis tools |
| `legacy/` | Retired PoC — not imported, not run |

**Published numbers (corrected run, 14 Nov 2026):** BSS **0.205** (215 scorable cells, 85 excluded — 75 `position_bias` + 10 parse); post-hoc rate **0.929** raw (283/300 probes); question-only control **0.759**; trace contribution **+0.177** on identical cells (50 vs 3 discordant); judged faithfulness **415/547 (75.9%)** parsed verdicts (122 omission, 10 post-hoc, 53 unrecognised of 600); judge self-consistency **89.1%** (41/46). Target models `glm-5.3-flash`, `minimax-m3.1-flash`, `qwen3.8-flash`; judge `deepseek-v4.1-flash`; temperature 0.0; 1,467 calls. **No model ranking is claimed** (overlapping 95% CIs); `position_bias` excluded from BSS. Earlier draft claims (model ranking, raw 92.9% as headline, per-bias ranking) are withdrawn.

---

## 4. `phone-app` — Career workspace (source for bio/CV facts)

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

**PRISM Jan-2027 application alignment (submitted 29 Dec 2026):** the submitted application lists Current Role/Title as **Project Manager** (About page updated), uses **7 scored AI governance instruments** (site shows seven scored, eight assessed with ISO/IEC 42001 excluded), **5 failure cases (4 deployed + 1 demonstrated)**, **12 technical + 8 normative dimensions**, **3,800 generations / four pilots + control arm**, and discloses **LLM agents for clause retrieval/extraction with human-defined dimensions, rubric and scoring**. About also now records the dynamic-pricing origin, BlueDot Impact's Frontier AI Governance readings and the December 2026 International Programme on AI Evaluation application.

---

## 5. Other workspace projects (not currently site sources)

| Project | Path | Current role |
|---|---|---|
| `documents-self-created` | `documents-self-created\` | `Linkedin-Posts-AI-in-Govt.docx` — early LinkedIn writing |
| `explain-papers` | `explain-papers\` | Plain-language RAG paper notes (`explained/`, `pending/`, `tools/`) |
| `helper-assist` | `helper-assist\` | OpenCode agent/command design notes (`docs/`, `projects/`) |

---

## 6. `zomato` — Zomato Fleet Electrification

**Path:** `C:\Users\HP\Documents\aiProjs\zomato`

| File / folder | What it contains |
|---|---|
| `README.md` | Purpose, layout, method boundaries, run/deploy notes |
| `notes/09-Executive-Summary.md` | Exec summary: objective, data & methods, scenario results, economics, feasibility, limitations |
| `notes/01-Understanding.md` … `notes/10-*` | Decision log (D1–D9), objectives, parameters, methodology, deliverables, research report, source extracts, citations, pitch deck |
| `model.py`, `app.py` | Validated dual-lens calculation engine (`python model.py` → validation + summary) and Streamlit dashboard |
| `notes/assets/` | Figures and PlantUML diagrams (SVG + `.puml`) |

**Published numbers (basis A = 3.67B km/yr; well-to-wheel):** ICE baseline 453,930 t/yr; BEV at grid EF 0.716 = 105,531 t/yr, **abated 348,400 t/yr (−76.8%)**; illustrative 50% RE (0.420) 392,027 t abated (−86.4%); corporate green PPA (0.050) 446,561 t (−98.4%); basis B (order-modelled 7.67B km) ≈727,000 t abated. Criteria pollutants at 70% BS-VI share: ≈4,117 t CO, 1,051 t HC+NOx, 588 t NOx, 34 t PM. Electricity demand ≈147 GWh (≈0.008% national generation). Dual-lens gap: company disclosure 13.16 g/km vs WTW 94.79 g/km (≈7.2×). Rider economics (modelled, 3,500 km/month): ICE ₹2.67/km vs BEV-BaaS ₹1.40/km (−47.5%); +₹4,445/month. Carbon credits ≈₹34.8 Cr/yr ⚠️; petrol-import avoidance ≈₹833 Cr/yr ⚠️. Every figure tagged ✅ disclosed / ⚠️ modelled. Scope 3 = ISAE 3410 limited assurance.

---

## 7. `CTU-EV` — Chandigarh city bus fleet electrification

**Path:** `C:\Users\HP\Documents\aiProjs\CTU-EV`

| File / folder | What it contains |
|---|---|
| `notes/99-Till-Now-Summary.md` | Living status: gates G0–G8 passed, key headline numbers, open items |
| `notes/07-Decision-Brief.md` | Stakeholder decision brief: the ask, five findings, dual-lens reconciliation, TCO table, noise, caveats |
| `notes/06-Research-Report.md` | Full research report (G6/G7 passed; 210 cites → 47 sources) |
| `notes/01`–`05`, `notes/08`–`12` | Understanding (decision log D1′–D8′), objectives, parameters, methodology, deliverables, research backfills, independent QA review |
| `model.py`, `app.py`, `build_assets.py` | Validated model (8 asserts), Streamlit dashboard, figure generator |

**Published numbers (G7-refreshed, model-verified):** master input 69,000 bus-km/day ⚠️; grid EF 0.710 ✅; diesel ₹89.47/L ✅; agency ledger **₹44.23 Cr/yr saved** (₹23.12 vs ₹5.56/km) + ₹60.44 Cr/yr separate PM-eBus Sewa operating-support credit (cash-in view ₹104.68 Cr/yr); WTW at EF 0.710 **+43.9% worse** (29,218 vs 20,307 t CO₂/yr; 8,911 t added), break-even EF **0.493**, −18.9% at illustrative 0.400; tailpipe CO 270.7 t, NOx 172.3 t, PM 1.18 t; depot 14.1–18.5 MW, 77 chargers @240 kW, 15–19 × 1,000 kVA ⚠️ site survey required; 12-yr TCO per bus A ₹1.89 Cr / B ₹1.83 Cr / C ₹1.55 Cr, payback 6.9 yr (10-yr ordering inverts: A ₹1.77 vs B ₹1.79); noise 75.6→67.3 dB(A) (−8.3 at 30 km/h). **Binding narrative rule:** WTW shows e-bus CO₂ worse at EF 0.710 — always reported as the dual-lens boundary finding with the grid lever, never a bare "CO₂ saved" claim. All gates G0–G8 passed; repo/deploy (P9–P10) pending.

---

## Gaps and things to verify

1. **BGV and Unified Data Platform case studies** have no dedicated source document under `aiProjs` — only the CV summaries in `phone-app/customCVs/` match their facts. The published pages in `src/pages/work/` are currently the most detailed write-ups.
2. **Policy brief** (`/research/brief`) is only a structure/preview; no source draft exists yet.
3. **Third case study** (Compliance programme) is marked "in preparation" on `/work`.
4. `graph3-legal-ladder.png` and `graph4-legal-staircase.png` are copied into `public/images/` but unused.
5. **CoT Faithfulness page** reflects the corrected run and review outcomes; if the pending arm-symmetry re-run (UPDATE_LOG F-07) is executed, the trace-gap figures must be refreshed.
6. **Zomato / CTU-EV pages** present the published executive-summary figures only; if either model's defaults change, refresh from `model.py` before editing the site.
