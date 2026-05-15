# Pipeline originality and development

This document records the development process for the technical artefact used in this study *From Defaults to Discrimination: A Comparative Computational Audit of CVD Accessibility in FOSS UI Frameworks*.

The purpose of this log is as a transparent record of the originality of this project pipeline, including its authorship, design decisions and implementation process. Each entry records what was designed, implemented, tested or otherwise revised during development.

## Authorship statement

I have developed this project as my own technical artefact in fulfilment of the original contribution requirement of this Final Project module. I have consulted external documentation of the UI libraries used in my project (Bootstrap, Material UI, Chakra UI and Fluent UI) to understand tools, libraries and APIs, but the project structure, implementation decisions, manifest schemas, analysis workflow and interpretation are my own unique work.

Where external tools, libraries or documentation influence my implementation, I will record that in this log or in the relevant project documentation.

This project has been developed via incremental commits in lieu of a single completed code dump, to maintain academic traceability from research design to implementation.

## AI and external assistance disclosure

I used AI assistance as a support tool for debugging, documentation planning, command-line troubleshooting, and report-structure advice. The project’s research question, audit framing, component selection rationale, manifest schema, final interpretation, and submitted code decisions remain my responsibility.

Where AI assistance influenced implementation or documentation, I reviewed, tested and adapted the output before committing it. I have provided reproducibility evidence through the build logs, capture logs, manifest validation logs and executed notebook output.

## Reproducibility decisions

### Decision 001: Remove `node_modules` from project archive

During the first technical scaffold review, this project was tested for portability against a compressed copy of the `/cvd-audit/` root directory. 

Although the TypeScript scaffold and Vite application structure were present, the copied `node_modules/` directory caused portability problems because dependency folders can contain platform-specific binaries, file permissions and generated install-state defaults. This made the project less reproducible across machines.

To address this, I changed the project workflow so that `node_modules/` is treated as a local generated dependency directory, rather than as part of the research artefact. The repository should preserve `package.json` and `package-lock.json`, but not the installed dependency folder itself. A clean installation should be recreated using the below set of commands:

```bash
cd component-library
rm -rf node_modules
npm ci
npm run build
npm run dev
```

`npm ci` installs dependencies from the existing lockfile, fails if `package.json` and `package-lock.json` disagree, removes any existing `node_modules/` directory before installation and does not rewrite `package.json` or the lockfiles, supporting portability in demonstration.

## Log entries

### Entry 001

**Date: 08/05/2026**
**Files changed:** `README.md`

**Work completed:**
I created the initial project README. This defines the project aim, methodological overview, intended pipeline, planned repository structure and current status.

**Reason for change:**
This README was created and committed first to establish this repository's purpose, before the implementation work begins.

**Sources or tools consulted:**
Project draft and methodology notes.

**Original contribution:** This file defines the repository purpose and pipeline overview in my own words, based on the research project.

**Validation:**

I checked that the README accurately reflects the intended pipeline, namely: 

- Component rendering of UI library components with their default settings, 
- Playwright-driven automated capture of these components,
- Semantic colour-pair analysis, 
- CVD simulation, 
- CIEDE2000 calculation, 
- Redundant-cue coding 
- Statistical output.

---

### Entry 002

**Date: 08/05/2026**
**Files changed:** `.gitignore`

**Work completed:**
Added repository ignore rules

**Reason for change:**
Instantiating a `.gitignore` file prevents generated files, dependencies, environments and temporary outputs from being committed.

**Sources or tools consulted:**
General knowledge of how to organise a Git repository; README.md.

**Validation:**

I checked that ignored files and folders matched the planned repository structure.

---

### Entry 003

**Date: 08/05/2026**
**Files changed:** `docs/pipeline_originality.md`

**Work completed:**
I created this pipeline originality/development log document.

**Reason for change:**
This originality log records the development process, ensuring my authorship of this repository is transparently recorded.

**Sources or tools consulted:**
General knowledge of how to organise a Git repository; README.md.

**Original contribution:**
This document defines the documentation process which will be used to record design decisions, implementation work and validation checks throughout this project.

**Validation:**

I checked that the log template can be reused for future development logging.

---

### Entry 004

**Date: 09/05/2026**
**Files changed:** `docs/01_method_design.md`

**Work completed:**
I created the method design document for the Playwright-Jupyter CVD automated accessibility audit. This document defines the planned pipeline stages, unit of analysis, methodological constraints and reproducibility principles before its implementation begins.

**Reason for change:**
This document was created before coding to ensure that the implementation follows a planned research method rather than being improvised during development.

**Sources or tools consulted:**
I consulted the final project draft, methodology notes and the repository README.

**Original contribution:**
I defined the project-specific pipeline stages and clarified that the unit of analysis is a semantically meaningful colour pair within a rendered UI component, rather than a whole screenshot.

**Validation:**
I checked that the method design is in line with the project aim, including Playwright automated screen-capture, semantic colour-pair analysis, CVD simulation, redundant-cue coding and statistical output.

---

### Entry 005

**Date: 09/05/2026**
**Files changed:** `docs/02_component_scope.md`

**Work completed:**
I created the component audit scope document. This defines the initial UI frameworks, component categories, selection rationale, proof-of-concept subset and exclusions for the first iteration of the audit.

**Sources or tools consulted:**
I consulted the final project draft, README and method design notes.

**Original contribution:**
I selected the initial framework and component scope for the audit, defining the proof-of-concept subset as its first validation target.

**Validation:**
I checked that the scope supports the project research questions and remains small enough to implement reproducibly before expanding the component corpus.

---

### Entry 006

**Date: 09/05/2026**
**Files changed: `docs/03_manifest_schema.md`**

**Work completed:**
I wrote up the manifest schema design document. This defines the planned structure of `component_manifest.csv`, `semantic_colour_pairs.csv`, `redundant_cue_coding.csv` and the final processed result dataset.

**Reason for change:**
The manifest schemas were documented before coding so that the frontend, Playwright capture process and Jupyter analysis workflow can be connected through explicit data structures.

**Sources or tools consulted:**
I consulted `README.md`, the method design document `docs/01_method_design.md` and the project methodology notes.

**Original contribution:**
I defined the project-specific metadata and result schema needed to make each output row traceable from final processed data back to the rendered component and semantic colour-pair.

**Validation:**
I checked that the planned manifest columns support traceability across component ID, library, selector, screenshot filename, semantic colour-pair, CVD condition (protanopia, deuteranopia, tritanopia, achromatopsia etc.) and output result.

---

### Entry 007

**Date: 09/05/2026**
**Files changed:** `docs/04_frontend_capture_spec.md`

**Work completed:**
I created the frontend capture specification document. This defines the frontend requirements for the local component which will be captured by Playwright.

**Reason for change:**
This document was created before frontend coding, to ensure that the component gallery is built as a controlled environment, not a custom-designed website.

**Sources or tools consulted:**
I consulted `README.md`, the method design document `docs/01_method_design.md`, component scope document `docs/02_component_scope.md` and manifest schema document `docs/03_manifest_schema.md`.

**Original contribution:**
I defined the frontend requirements, including the use of React and TypeScript, stable component states, minimised use of custom styling and the `data-audit-id` selector convention.

**Validation:**
I checked that the frontend specification supports Playwright capture and preserves the default UI framework component styling insofar as possible.

---

### Entry 008

**Date: 09/05/2026**
**Files changed:** `docs/05_reproducibility_validation.md`

**Work completed:**
I wrote up the reproducibility validation document, defining the validation checks which must pass before expanding the component corpus.

**Reason for change:**
This document was created to establish a proof-of-concept validation gate before scaling the project. Its aim is to confirm that the pipeline can run from source files, producing traceable outputs.

**Sources or tools consulted:**
I consulted `README.md`, `docs/01_method_design.md`, `docs/02_component_scope.md` and `docs/03_manifest_schema.md` documents.

**Original contribution:**
I defined the project-specific reproducibility criteria for the proof-of-concept pipeline, including frontend rendering, stable selectors, Playwright capture, manifest validation, Jupyter execution, processed CSV export and clean regeneration of outputs.

**Validation:**

I checked that the validation criteria align with the proof-of-concept scope and project traceability requirements.

---

### Entry 009

**Date:** 09/05/2026
**Files changed:** `component-library/`

**Work completed:**
Created initial React/TypeScript component gallery using Vite. Added temporary `/proof-of-concept` route containing one Bootstrap danger alert and one Material UI error alert. Each component was given a stable `data-audit-id` in order that it can be later captured by Playwright.

**Reason for change:**
This page provides the smallest reproducible frontend slice needed to validate the pipeline before expanding the component corpus.

**Sources or tools consulted:**
I have consulted Vite documentation for React and TypeScript project scaffolding, Bootstrap documentation for npm installation, Material UI documentation for package installation, and React Router documentation for route structure.

**Original contribution:**
I have defined the proof-of-concept gallery structure and stable audit selector convention for this project's capture pipeline.

**Validation:**
I have run the local development server, confirming `/proof-of-concept` renders both test components with stable `data-audit-id` attributes.

---

### Entry 010

**Date:** 10/05/2026
**Files changed:** `docs/02_component_scope.md`, `docs/04_frontend_capture.md`, `component-library/src/pages/ProofOfConceptGallery.tsx`, `capture/capture_components.mjs`

**Work completed:**
The proof-of-concept pipeline was validated using one Bootstrap alert and one Material UI alert. The prototype confirmed that rendered framework components can be assigned stable 'data-audit-id' selectors, captured through Playwright, connected to semantic colour-pair metadata and processed through the Jupyter analysis workflow.

**Reason for change:**
This validation step was completed before expanding the audit corpus, ensuring the full component gallery is based on a working capture-analysis pipeline instead of ad-hoc component addition.

**Original contribution:**
I confirmed the feasibility of the project-specific Playwright-Jupyter workflow, and identified the need to move from a hardcoded proof-of-concept gallery to a manifest-driven component corpus.

**Validation:**
The frontend page `/proof-of-concept` rendered both test components, which Playwright captured as screenshots; computed styles were exported and the notebook produced CIEDE2000 result rows for all four CVD simulations. 

**Next step:**
The next step is to define the full component corpus in `docs/02_component_scope.md`.

---

### Entry 011

**Date:** 11/05/2026
**Files changed:** `component-library/package.json`, `component-library/package-lock.json`

**Work completed:**

I added Chakra UI and Fluent UI dependencies using npm:

```bash
npm install @fluentui/react-components @chakra-ui/react @emotion/react
```

---

### Entry 012

**Date:** 11/05/2026
**Files changed:** `capture/capture_integration_probe.mjs`, `data/manifests/integration_probe_manifest.csv`, `outputs/captures/integration-probe/`, `outputs/tables/integration_probe_computed_styles.csv`, `outputs/tables/integration_probe_computed_styles.json`

**Work completed:**
I ran the Playwright integration probe for Chakra UI and Fluent UI. All 6 probe components were found using their `data-audit-id` selectors, captured as individual screenshots, and exported via CSV and JSON outputs.

**Validation outcome:**
This probe passed selector detection, screenshot capture, foreground-colour extraction and background-colour extraction for all 6 components.

**Next steps:**
I will promote the validated Chakra UI and Fluent UI components into the final manifest-driven `AuditGallery.tsx` page and then define their semantic colour pairs before running the full audit.

---

### Entry 013

**Date:** 12/05/2026
**Files changed:** `package.json`

**Work completed:**
I updated `package.json` to improve package script organisation, making the project workflow explicit and reproducible through named npm scripts:

```json
"scripts": {
  "capture": "npm run capture:scope",
  "capture:scope": "node capture/capture_components.mjs",
  "capture:probe": "node capture/capture_integration_probe.mjs",
  "capture:audit": "node capture/capture_audit_components.mjs",
  "validate:manifests": "python tests/validate_manifests.py",
  "test": "npm run validate:manifests"
}
```

**Validation outcome:**
This ensures clean subdivision of the package scripts to reflect the three stages in which this audit has been conducted, from initial component scoping to final audit.

**Next steps:**
To code the missing validation scripts (if any).

---

### Entry 014

**Date:** 12/05/2026

**Files changed:** `component-library/src/audit`, `component-library/src/pages/AuditGallery.tsx`, `data/manifests/component_manifest.csv`, `data/manifests/semantic_colour_pairs.csv`, `capture/capture_audit_components.mjs`

**Work completed:**
I promoted the validated Chakra UI and Fluent UI probe components into the final manifest-driven gallery and combined them with Bootstrap and Material UI component examples. The final audit gallery is now rendered from `auditComponents.ts`, which imports per-UI library component definitions instead of hardcoding examples in one page.

**Reason for change:**
This change separates project chronology into three stages:

1. Proof-of-concept capture,
2. Library integration validation
3. Final audit corpus construction

**Original contribution:**
I defined a stage audit pipeline and manifest-driven component corpus for measuring perceptual fragility at the level of semantic colour pairs.

**Validation:**
The final audit capture script writes `outputs/tables/audit_component_computed_styles.csv` and final screenshot files in `outputs/captures/final-audit/`.

---

### Entry 015

**Date:** 13/05/2026
**Files changed:** `data/manifests/semantic-colour-pairs.csv`

**Work completed:** I scoped only the Bootstrap form-feedback border row to mirror the MUI outline baseline; helper-text rows were left unscoped across libraries, also mirroring MUI. There is no numerical impact; the notebook resolves class tokens against captured descendants only, and this constitutes a cosmetic change.

---

### Entry 016

**Date:** 14/05/2026
**Files changed:** `component-library/src/audit/bootstrapComponents.tsx`, `component-library/src/audit/chakraComponents.tsx`, `component-library/src/audit/fluentComponents.tsx`, `data/manifests/component_manifest.csv`, `data/manifests/component_doc_anchors.csv`, `data/manifests/semantic_colour_pairs.csv`, `data/manifests/redundant_cue_coding.csv`, `tests/validate_manifests.py`

**Work completed:**
I extended the final audit corpus with documentation-anchored form-feedback React components for Bootstrap, Chakra UI and Fluent UI. This is to establish balance with the existing Material UI `TextField` error example so that form-validation feedback is represented evenly across all four libraries. 

Each new React component uses default library styling, no custom colours, and a stable `data-audit-id` selector. Component definitions were added to the three TSX files (Bootstrap inline-class invalid feedback; Chakra `Field.Root invalid` with `Field.ErrorText`; Fluent `Field` with `validationState="error"` and `validationMessage`). The capture script was not modified; the corpus extension flows through `component_manifest.csv` as designed.

**Reason for change:**
The previous corpus contained only one form-feedback example (Material UI). Adding in balanced form-feedback rows for the other three libraries supports cross-library comparison of validation-state colour fragility without expanding scope into other categories.

**Sources or tools consulted:**
I consulted Bootstrap form validation documentation (`https://getbootstrap.com/docs/5.3/forms/validation/`), Chakra UI Field documentation (`https://www.chakra-ui.com/docs/components/field`), Fluent UI Field documentation (`https://fluent2.microsoft.design/components/web/react/core/field/usage`). Documentation URLs are recorded in `data/manifests/component_doc_anchors.csv`.

**Original contribution:**
I designed and implemented the form-feedback corpus extension as a bounded, manifest-driven addition to the existing pipeline rather than a rewrite of the capture script. I then also resolved four traceability discrepancies between the implementation guide and the existing repo state:

1. *Background-reference selector.* For the four new semantic colour pairs, I used `[data-audit-frame-id='<componentId>-frame']` in the `_b` column to mirror the Material UI baseline at lines 18–19 of `semantic_colour_pairs.csv`. The audit gallery automatically wraps every component in a `data-audit-frame-id` div (../component-library/src/pages/AuditGallery.tsx), ensuring that this selector form is available without any React-layer change.
2. *Descendant selector scoping.* Only the `bootstrap-form-feedback-invalid-border-bg` row was scoped with `[data-audit-id='…']`, mirroring the MUI outline row. Helper-text rows for Bootstrap, Chakra and Fluent were left unscoped, mirroring the MUI helper-text row. No numerical impact: the notebook resolver in `analysis/cvd_audit_analysis.ipynb` matches class tokens against captured descendants only, never against live DOM.
3. *Notes-column convention.* The four new rows in `redundant_cue_coding.csv` use the established `Manually reviewed final screenshot; semantic pair meaning: …` prefix, preserving the per-row screenshot-review assertion already present on the 23 prior rows.
4. *Runtime class token verification.* After capture, I confirmed via `Select-String` against `audit_component_computed_styles.json` that `chakra-field__errorText` and `validationMessage` appear in the captured `descendant_styles` for the Chakra and Fluent form-feedback components respectively, validating the provisional class selectors in `semantic_colour_pairs.csv`.

The validator pins in `tests/validate_manifests.py` were bumped from `len(components) == 23` to `26` and from `len(pairs) == 24` to `28` to reflect the intended new corpus size.

**Validation:**
`npm run capture:audit` passed for all 26 components, including the three new form-feedback rows. `npm run validate:manifests` then passed with summary `components: 26 / semantic colour pairs: 28 / redundant cue rows: 28 / captured final style rows: 26`.

**Next step:**
I will rerun the audit end-to-end and then run `analysis/cvd_audit_analysis.ipynb` top-to-bottom and update the report wording to reference this change to the component corpora in my final project codebase.

---

### Entry 017

**Date:** 14/05/2026
**Files changed:** `scripts/archive_audit.mjs`, `scripts/reset_audit.mjs`, `package.json`

**Work completed:**
I added two repository-level utility scripts and corresponding npm script entries, ensuring that successive final-audit runs do not silently overwrite the previous run's evidence. `scripts/archive_audit.mjs` copies the live `outputs/captures/final-audit/` directory and the `audit_component_computed_styles.{csv,json}` tables into `outputs/archive/<label>/`, writing a `run_info.txt` metadata file alongside them. `scripts/reset_audit.mjs` deletes the live screenshots and table files, ensuring that the next `npm run capture:audit` starts from a clean slate. Two new npm scripts (`archive:audit`, `reset:audit`) expose these utilities through the same `npm run` interface as the existing capture commands.

**Reason for change:**
Each `npm run capture:audit` invocation overwrote `outputs/tables/audit_component_computed_styles.csv` and the PNG directory in place. Without a reset utility, partial runs could leave stale screenshots in the capture directory; without an archive utility, project-level traceability between successive corpus extensions was lost. The two scripts together close both gaps and give the dissertation a transparent capture history.

**Original contribution:**
I designed the archive/reset workflow as additive utilities rather than modifying `capture/capture_audit_components.mjs`, preserving the capture script's single responsibility. Label validation in `archive_audit.mjs` and a refuse-to-overwrite check on existing archive folders make the snapshot operation safe to invoke repeatedly without risk to prior runs.

**Validation:**
I exercised the reset-then-recapture half of the workflow in this session: `npm run reset:audit` removed 26 screenshots and 2 table files from the live outputs, after which `npm run capture:audit` regenerated all 26 components (PASS for every component_id including the three form-feedback rows) and `npm run validate:manifests` returned the `26 / 28 / 28 / 26` summary. The archive script's full round-trip was not exercised in this session because no pre-rerun snapshot was required — the rerun reproduced the existing corpus state. Round-trip validation of `archive_audit.mjs` against the newly captured outputs is recorded as a follow-up.

**Next step:**
Run `npm run archive:audit -- 2026-05-14-form-feedback-post-rerun` once to confirm the archive script copies the newly captured outputs correctly, then commit the new scripts and the form-feedback corpus extension.

---

### Entry 018

**Date:** 15/05/2026  
**Files changed:** `.gitignore`, `package.json`, `package-lock.json`, `component-library/package.json`, `component-library/package-lock.json`, `docs/*.txt`, `analysis/cvd_audit_analysis.nbconvert.ipynb`

**Work completed:**  
I performed a final reproducibility and packaging pass. This included confirming that generated dependency/build folders are not tracked by Git, adding the missing Node dependencies needed for Playwright capture, rebuilding the React component library, validating manifests, rerunning the Playwright final audit capture, and executing the Jupyter analysis notebook through `nbconvert`.

**Validation:**  
The following checks passed with exit code 0:

- `npm --prefix component-library run build`
- `npm test`
- `npm run capture:audit`
- `jupyter nbconvert --to notebook --execute analysis/cvd_audit_analysis.ipynb`

The evidence logs are stored in `docs/`.