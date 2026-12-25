# Evidence register

Every public claim on the portfolio traces back to a row here. Verified 25 Dec 2026.

**Status vocabulary** (never interchanged): Implemented · Tested · Evaluated · Dataset created · Merged · Accepted · Registered · Published · In progress · Proposed.

**Verdicts:** `verified` = reproduced from a primary source · `reported` = stated in the project's own docs, raw output not in the repository · `not verified` = no source found, **not published**.

Primary sources were read directly: the public GitHub API (PRs, reviews, comments, labels), full git clones of the three repositories, and the Hugging Face API. The local `cv/reff/` folder (CV, copyright screenshot, IEEE acceptance e-mail, `kannada_slm.md`) is private input and is **not committed**; it contains personal e-mail addresses.

> `cv/reff/opensource-prs.json` contains `gh search prs --help` output rather than PR data, so the PR inventory was rebuilt from the GitHub API.

---

## 1. Open-source pull requests (verified)

11 authored PRs: **5 merged · 5 closed without merge · 1 open.** Source: `GET /search/issues?q=author:kowshikramtg+type:pr`, then per-PR `/pulls`, `/reviews`, `/comments`.

| PR | Repo | Status | Opened | Closed/merged | Size | Evidence |
|---|---|---|---|---|---|---|
| #786 Preserve selected stop when returning to map | OneBusAway/wayfinder | **Merged** | 2026-11-29 | 2026-12-01 | +17 −3, 2 files | Approved by maintainer; closes #771; test added |
| #652 Preserve selected trip instance in trip details | OneBusAway/wayfinder | **Merged** | 2026-10-07 | 2026-11-27 | +1344 −147, 13 files, 11 commits | Two maintainers requested changes across 6 weeks; approved by both. References #330 but **not shown to fix it** (see notes) |
| #610 Google Translate language persistence, navbar theme | Suhani1234-5/TourEase | **Merged** | 2026-07-11 | 2026-07-22 | +636 −1016, 10 files | Labels `Gssoc'26`, `gssoc:approved`, `level:advanced` |
| #381 Trip planner, features page, home features list | Suhani1234-5/TourEase | **Merged** | 2026-05-22 | 2026-05-23 | +1370 −1784, 11 files | Labels `gssoc:approved`, `level:advanced` |
| #66 FAQ accordion (issue #55) | AbhishekChamp879/Mind_Care | **Merged** | 2025-10-05 | 2025-10-05 | +57 −32, 1 file | Labels `hacktoberfest`, `hacktoberfest-accepted`, `enhancement` |
| #323 Trip planner headings and date selection | Suhani1234-5/TourEase | Closed, not merged | 2026-05-19 | 2026-05-22 | GitHub reports 0 files | Superseded by #381 (same title and body; conflicts reported) |
| #95 Middleware layer for AI agents | Nasiko-Labs/nasiko | Closed, not merged | 2026-05-09 | 2026-08-25 | +2858 −254, 22 files | Closed by maintainer in bulk: platform rewritten Python → Rust. "No reflection of the quality of your work" |
| #705 Sign-in/sign-up UI and architecture (closes #704) | Charushi06/StudyPlan | Closed, not merged | 2026-05-24 | 2026-07-26 | +348 −67, 4 files | No review or maintainer comment |
| #3 Initial open-source contribution | zcorpan/resume | Closed, not merged | 2025-09-24 | 2025-12-17 | +3 −2, 1 file | No review |
| #101038 Added name to contributors list | firstcontributions/first-contributions | Closed, not merged | 2025-07-26 | 2025-07-28 | 1 file | Maintainer closed it (practice repository) |
| #204 Social-list colour, responsive toggle | codewithsadee/vcard-personal-portfolio | **Open** | 2025-07-26 | — | +1091 −1037, 3 files (mostly re-indented `index.html`) | No review |

**Programme participation (verified from maintainer labels):** Hacktoberfest 2025 — Mind_Care #66 (5 Oct 2025). GSSoC'26 — TourEase #381 and #610 (May–Jul 2026).

**Notes that constrain wording**
- Wayfinder #652: the maintainers asked for `Fixes #330` to become `Refs #330` because the symptom was never reproduced. The merged change is trip-identity/live-state handling, region-timezone and DST-correct schedule times, a stale-response guard and arrival-label rounding. It is described that way, not as "fixed #330". Reviewer tooling (CodeRabbit, a Claude Code review bot) also commented; those are not human review.
- Wayfinder #652 earlier versions sent `time=` to the server; maintainers showed this broke live tracking and it was removed before merge.
- TourEase #381 includes committed `.vite/deps` files and lockfile churn; the line count overstates meaningful change. Described by file purpose only.
- vcard #204 diff is dominated by whitespace re-indentation of `index.html`; real change is 1 CSS line + 7 JS lines.

---

## 2. Kannada_SLM (`Imkumar80/KannadaSLM`, public)

Collaborative repository. Commit authorship (git, see note): `first_module/` 8 commits — **6 `kowshikramtg`, 2 repo owner**; `third_module/` 2 commits — **both repo owner**; `Kannada_SLM/` (CPT/SFT/tokenizer work) — repo owner and `Kumar R Shet`, 1 commit `kowshikramtg`; `paper/` — repo owner.

> **Attribution note (resolved by author statement, 25 Dec 2026).** The author states they personally implemented all of `first_module/` and `third_module/`, working on a teammate's computer that was signed in to the teammate's GitHub account, so some commits carry that account. Git metadata therefore does **not** independently verify authorship of these modules (it shows `first_module/` 6 of 8 commits from the author's account and `third_module/` 2 of 2 from the teammate's account); the attribution rests on the author's confirmation. The site credits Modules 1 and 3 to the author and does not mention the teammate's account.

### Module 1 — voice input and speech representations (status: research prototype)

| Claim | Status | Verdict | Source |
|---|---|---|---|
| TEN-VAD on 16 ms hops; onset 2 hops, offset 12 hops; shared 2 s ring buffer with independent cursors | Implemented | verified | `first_module/README.md`, `vad_worker.py`, `ring_buffer.py` |
| Local SraVaani-1.0 encoder, 480 ms windows (7,680 samples) → `[1,1024,T]`; 7.631 s clip → 96 frames (≈80 ms/frame) | Implemented | verified | README; same-audio probe |
| WAV test run: 476 VAD hops, 2 speech start/end, max hop latency **2.783 ms** (mock encoder, 15 windows; real encoder 11 windows) | Tested | verified | `PIPELINE_ANALYSIS.md` |
| Real-encoder WAV run: max VAD latency 18.96 ms (over the 16 ms budget), encoder ≈125.8 ms/window, cold start 920 ms | Tested | verified | `PIPELINE_ANALYSIS.md` |
| Live mic run: 704 VAD hops, max 0.671 ms, 4 encoder windows, mean/p95 308.0 / 984.7 ms, 2 skips, 105,472 dropped samples | Tested | reported (raw log not stored; README says "not reproducible benchmark evidence") | README |
| **"476 hops, 0.504 ms max"** | — | **not verified** — repo says 2.783 ms for 476 hops | brief |
| **"888 mic hops, 8.487 ms, 5 events, 14 windows, 128.5 / 473.9 ms, 4 skipped"** | — | **not verified** — absent from repo and its full history (`git log -S`) | brief |
| Embedding evaluation package; **27-clip** pilot: baseline mean/p95 313.97 / 544.55 ms vs fine-tuned 275.86 / 463.18 ms; 1,024-d | Evaluated (latency/integrity only) | reported (stored run output); README states no semantic evaluation, 2-speaker pilot, latency not deployment-grade | README |
| Contrastive encoder fine-tune on IndicVoices Kannada: **313,221 train / 4,126 validation**, 9,789 steps, BF16, lr 1e-5; audio→text Recall@1 0.073% → 78.60%, text→audio 0.024% → 76.66% | Evaluated | reported (stored `benchmark.json`); **218 speakers overlap, 205 validation transcripts also in train** → not a generalisation result | README |
| Task-note recalls 78.48 / 76.76% | — | **not verified** (do not match stored benchmark) | README |
| Prosody: feature extractor + SVM (emotion, dialect) code; 165 local files; no real-audio trained artefacts; pipeline uses a mock detector | Partially implemented | verified (counts: directory inventory only; dataset not committed and embargoed) | README, `prosody/` |
| Backchannel: 30 metadata entries / 30 ID-matched files, **25 decode, 5 invalid**; policy controller, 17 passing tests (reported); code not in public tree | Partially integrated | reported | README |
| Native SraVaani decoder on Kannada fixture | Evaluated | inconclusive: output not Kannada script; no reference transcript; CER/WER unmeasured | README |
| Speech→reasoner→TTS integration | **Proposed** | no LLM/reasoner is connected anywhere | README |

### Module 3 — Kannada TTS adaptation (Svara-TTS v1 LoRA)

| Claim | Status | Verdict | Source |
|---|---|---|---|
| IndicVoices-R Kannada audited: **3,105 utterances, 6.60 h, 120 speakers**; speaker-disjoint train 2,287 / val 356 / test 462; 24 districts | Dataset created (curated split) | verified | `phase2_dataset_audit.md` |
| LoRA r=32, α=64 on q/k/v/o; 18.35 M trainable of 3.32 B (0.553%); **300 train / 50 val samples**, 152 steps, 4 epochs; val loss 4.591 → 4.529 | Implemented, trained ("Model A") | verified | `training_metrics.json`, `train_summary.json`, `adapter_config.json` |
| 12-configuration decoding sweep; repetition-penalty 1.0 collapses; C01 (T0.7, p0.80, rep1.1) selected | Evaluated | verified (`ranked_results.csv`), narrative in dossier | `parameter_search/` |
| Truncation bug: `max_seq_len=768` cut 42.3% of utterances; pitch outlier at 1385 Hz clamped | Evaluated | reported (dossier §Phase 6) | dossier |
| 72-sample controlled comparison (Models A/B/C); B and C scored better on loss / variance but **a single listener preferred A**; C "exploits pauses" | Evaluated | reported; raw `stage3_*` CSVs **not in repository**; single rater, no MOS | dossier §4.3, §6, §8.2 |
| 29 automated tests, 100% pass (module 3 runtime) | Tested | reported (runtime code not in public tree) | dossier |
| Svara-TTS v1 base model | — | third-party (`kenpath/svara-tts-v1`, Llama 3.2 licence) — **not** a featured project | dossier §10 |
| Prosody archive (150 wav) | — | **embargoed — no audio from it is published** | dossier §10.3 |

Internal inconsistency to avoid repeating: `final_report.md` says RTF "1.4–1.6" while its own table reports 2.7–3.1; and its "2,287 training samples" wording conflicts with the 300 used for Model A. The site uses `train_summary.json` and the table values.

---

## 3. WebMind (`kowshikramtg/WebMind`, public, all 32 commits by the author, 19 Nov – 9 Dec 2026)

| Claim | Status | Verdict |
|---|---|---|
| Self-hostable assistant infrastructure; hybrid retrieval (vector + FTS5/BM25, RRF), citations, read-only validated SQL analytics (no model-written SQL), RBAC/ABAC, tenant isolation, row/field policy, audit log, Python and React SDKs | Implemented, Tested | verified — `docs/status.md`, README |
| Version | **Alpha 0.1.0, not on PyPI/npm, not production-hardened, no load testing** | verified |
| "156 Python, 35 JavaScript, 51 security-gate tests" | — | **outdated.** Collected today: **804 Python tests (262 marked `security`)**; 35 JS test cases counted statically. README and CV still say 156 / 51. Execution result: see §6 |
| OpenTelemetry, Prometheus, Redis, Celery | — | **not implemented** (`docs/status.md`: "config reserves the telemetry section but it does nothing"; no Prometheus/OTel code in `src/`). Not published. The only observability is the audit log |
| CI | Implemented | verified — `.github/workflows/ci.yml`: ruff lint, security gate, full suite on Py 3.10–3.13 + Windows, PostgreSQL/pgvector job |
| Live LLM services, Docker image | — | mocked / not built locally; stated as limitation |

## 4. Hiring Intelligence Engine (`kowshikramtg/Recruiter-Engine`, public, Sep 2026, 12 commits)

| Claim | Status | Verdict |
|---|---|---|
| Two-stage design: offline precompute (Role DNA, 50+ candidate features, MiniLM semantic alignment, evidence validation) → SQLite store → network-free `rank.py` | Implemented | verified (`submission_metadata.yaml`, README, code) |
| 100K candidate profiles scored in the pipeline | Implemented | verified (README); the dataset itself is a competition input, not authored |
| Published model `kowshiktg/recruiter-engine-minilm`: fine-tuned from all-MiniLM-L6-v2, CosineSimilarityLoss, dataset size 8,500, 384-d | Published | verified (Hugging Face API: tags `dataset_size:8500`, `loss:CosineSimilarityLoss`; created 2026-09-06) |
| Downloads | — | HF API 2026-12-25: **325 all-time**, 16 last 30 days, 5 likes. "298+" is consistent as a floor. Shown as a dated snapshot, not a live statistic |
| **350 ms p95 ranking latency** | — | **not verified** — no latency measurement or log in repo. Not published |
| **"NDCG@10 of 9.6s retrieval"** | — | **not verified, malformed** (NDCG is unitless; 9.6 s is a time). No evaluation log. Not published |
| Pipeline uses the fine-tuned model | — | **No.** `ai/semantic_alignment/engine.py` loads base `all-MiniLM-L6-v2`; the README says fine-tuned. Site states this. |
| 8.5K samples are "recruiter-domain" | — | training data not in repo; stated as "8,500 training pairs (per model card)" |

## 5. Research, IP and affiliations

| Item | Status | Verdict / limits |
|---|---|---|
| IEEE 3rd ACOIT 2027 — *An Integrated Deep Learning Framework for Automated Diabetic Retinopathy Grading and Lesion Segmentation*, paper ID 324, full paper | **Accepted** (notification 1 Dec 2026, Microsoft CMT) | verified (e-mail PDF). **Not published**: the e-mail says accepted and presented papers "will be submitted to IEEE Xplore". Registration payment deadline was 5 Dec 2026; payment/camera-ready status unknown. Reviewer asked for more result-oriented content |
| Copyright — *SPACENOVA – Ace your creative flow*, class **Computer Software**, status **Registered** | **Registered** | verified via status-page screenshot (Copyright Office, Govt. of India). Screenshot shows applicant "JSS Academy of Technical Education"; **diary number and author names are not visible**. Authors (Kowshik T G, Sukrutha C B) come from the CV only. No certificate in `reff/` |
| TNBC / breast-carcinoma grading | — | **no evidence found** in `reff/` or the author's public repositories; not published |
| Diabetic_Retinopathy-ML | — | a fork on GitHub (JavaScript); no authored paper code found; not claimed |
| GDG JSSATE-B technical core; VERVE 2024 vice head (+180% attendance); mentored 400+; JSSATEB Alumni website contribution | — | CV only; **no external evidence** → shown as "stated on CV" at most |
| 470+ DSA problems (LeetCode, Codeforces, GFG) | — | CV only; platform profiles not machine-verifiable here (JS-rendered). Linked, no number published |
| Udemy (Krish Naik) and NPTEL Elite certificates | — | CV only, no certificate in `reff/` |
| GPA 8.74, JSSATE ISE 2023–2027 | — | CV |

## 6. Other repositories (public, GitHub API)

WebMind, Recruiter-Engine, resonance_ai (1 star; CV: "50+ users" — **not verified**, not published), Namma_Metro-adv-feature, TypeIt (live: typit-seven.vercel.app), Personal_Portfolio (kowshiktg.me), Tasks (PWA). PageRover exists as a repository without description or homepage (the earlier site copy called it private; the repository is currently listed publicly — re-checked at publish time). PowerPredict and POLARIS were not found among the author's public repositories; PowerPredict keeps its existing deployed link. AI_OS and Svara-TTS are intentionally excluded as standalone projects.

## 7. CV claims contradicted by evidence (not published)

1. "Contributed to TourEase through carousel components and Bento-grid layouts…revamped MindCare with centralized state management" — the merged PRs show trip planner, features page, i18n and an FAQ accordion; no carousel/Bento/state-management PR exists among the 11. Published wording follows the PRs.
2. WebMind "OpenTelemetry, Prometheus, Redis, Celery" — not implemented.
3. HIE "350 ms p95", "NDCG@10 of 9.6s" — no evidence.
4. WebMind "156/35/51 tests" — superseded by current counts.
5. Prior brief VAD numbers (0.504 ms, 888 hops, 8.487 ms, 128.5/473.9 ms) — not in the repository.

## 8. Test execution (WebMind)

Run on 25 Dec 2026, Python 3.13, fresh venv, `pip install -e ".[dev]"`, commit `013444a`: `pytest -m security`: **259 passed, 3 skipped** (the 3 skips are POSIX-only filesystem capability tests on Windows; CI runs them on Linux), 130 s. Full suite (`pytest -q`): **758 passed, 46 skipped, 0 failed** of 804 collected, 473 s. JavaScript tests were counted (35) but not executed (no space for `npm install` on the build drive).



## 9. Résumé PDF

`cv/public/Kowshik_T_G_Resume.pdf` was replaced on 25 Dec 2026 with the author's supplied `Kowshik_CV_AIML_a_.pdf` (byte-identical copy). That résumé still contains items this register marks **not verified or contradicted**: WebMind OpenTelemetry/Prometheus/Redis/Celery and the 156/35/51 test counts, HIE "350ms at p95" and "NDCG@10 of 9.6s", Resonance AI "50+ users", and the TourEase/MindCare wording. The website does not repeat them.

## 10. Refinement pass, 25 Dec 2026

- **Medium** (`src/data/writing.ts`): public profile page read 25 Dec 2026. 13 posts exist; 8 technical ones are shown. Excluded as non-technical or stubs: "As said.!!", "About learning, Machine Learning", "ML for TNBC detection" (93 words; the TNBC research claim is not verified), "Ahh, Mom s happy as my client..". Claps and responses are the public counts; reading time is Medium's estimate. Views and readers are author-dashboard only and not available, so none are shown. Order: claps, then responses, then date; not a Medium score. Only 8 relevant articles exist, so the list is not padded to 10.
- **Problem solving** (`src/data/practice.ts`): LeetCode public GraphQL (445 solved: 152/235/58, contest rating 1393, 21 contests) and Codeforces public API (rating 1048, Newbie, 27 distinct accepted problems from 63 submissions, 5 rated contests), 25 Dec 2026. Static dated snapshot. No profile links are published on the site, by the author's request; handles are kept only here and in the data-source notes.
- **Certificates:** NPTEL "Introduction to Machine Learning" (Jul–Sep 2025, certificate fetched; shows score 62, roll no. omitted from the site) and Udemy "Complete Data Science, Machine Learning, DL, NLP Bootcamp" (page title fetched; the CV says Krish Naik, the page excerpt does not name the instructor, so the site does not either). The CV's "NPTEL Elite" level is **not** shown by the certificate text I could extract, so it is not claimed.
- **Community:** JSSATEB Alumni site footer credits "Kowshik T G" as designer and developer (live site, updated 30 Jul 2026). GDG JSSATE-B and VERVE 2024: no public evidence found (web search); shown as "stated on my résumé".
- **Not included:** POLARIS Lunar Project (no repository or page found); TourEase as a standalone project (it is someone else's project; shown under open source).
- **Closed, unmerged PRs** remain in `src/data/open-source.ts` and section 1 above; they are no longer rendered publicly.
- **Favicon:** `src/app/favicon.ico` removed; no icon metadata is configured, so no tab icon is declared.
