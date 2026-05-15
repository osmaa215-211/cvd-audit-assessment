# From Defaults to Discrimination: A Comparative Computational Audit of CVD Accessibility in FOSS UI Frameworks

This document describes a Playwright-Jupyter computational audit of colour-vision deficiency (CVD; also known as colour-blindness) perceptual risk and how it relates to accessibility of default-setting components in FOSS UI components.

## Project aim

This repository contains the technical artefact for my final project, "From Defaults to Discrimination".

This project investigates whether default-rendered components in mainstream open-source UI frameworks exhibit CVD-related perceptual fragility. The corresponding pipeline is designed to:

- Capture UI components in a controlled browser environment
- Define semantically meaningful colour pairs 
- Simulate how these colour pairs would appear under colourblindness conditions (protanopia, deuteranopia, tritanopia, achromatopsia)
- Calculate CIEDE2000 perceptual difference between the colours under baseline and experimental (for each type of colour-blindness) conditions
- Record redundant non-colour cues (e.g. labels, underlines, borders, shapes, spatial indicators)
- Export reproducible analysis outputs which constitute the core contribution of the project.

This audit is not intended to make automatic claims regarding WCAG compliance or non-compliance. Instead, it produces computational accessibility-risk indicators which can support closer manual inspection, remediation and further research.

## Research focus

This study focuses on:

- Default UI framework components of common FOSS UI libraries (Bootstrap, Material UI, Chakra, Fluent UI etc.)
- Semantic colour-pair relationships between colour pairs which exist within default UI component settings
- Algorithmic simulation of protanopia, deuteranopia, tritanopia and achromatopsia using the DaltonLens-Python suite
- CIEDE2000 perceptual-difference analysis under baseline (sighted) and experimental (colourblind; protanopia, deuteranopia, tritanopia, achromatopsia) conditions
- Redundant non-colour cues, including labels, icons, borders, underlines, shapes and spatial indicators
- Reproducible component-level accessibility analysis utilising Playwright and Jupyter.

## Architectural overview

The architecture of this study's pipeline is:

1. To render selected Bootstrap, Material UI, Chakra and Fluent UI components in a controlled local component library, self-hosted via Node.js.
2. To capture component screenshots and metadata using Playwright.
3. To define semantic colour pairs from each component, such as foreground/background, icon/background, border/background, and selected/unselected state pairs.
4. To simulate colour-vision deficiency conditions (protanopia, deuteranopia, tritanopia, achromatopsia) for each colour pair.
5. To calculate CIEDE2000 perceptual distinguishability between these colour pairs before and after applying the colourblindness simulation algorithms to each colour pair.
6. To record whether each component state includes redundant non-colour cues.
7. To export processed datasets, summary tables, figures and statistical outputs.

## Repository structure

```
cvd-audit-assessment/
|────**README.md**
|────docs/
|────component-library/
|────capture/
|────data/
|────analysis/
|────outputs/
|────tests/
```

## Methodological position

This project utilised CIEDE2000 as a perceptual-risk metric, not as a complete accessibility test. A low colour difference under simulated CVD conditions might indicate a need for closer evaluation, however formal accessibility judgement is still context-dependent, including upon the presence or absence of redundant non-colour cues.

This pipeline is thus designed as a reproducible support tool for component-level accessibility auditing, not a replacement for human accessibility review.

## Reproducing the final audit

This project uses two local runtimes:

1. **Node/npm** for the React component gallery and Playwright capture scripts.
2. **Python** for manifest validation and Jupyter-based colour analysis.

The local Python virtual environment folder `.venv/` is intentionally not committed. Readers should create their own environment before running validation or notebook commands.

### 1. Environment setup

From the repository root, create and activate a Python virtual environment.

#### Windows PowerShell

Run the following commands:
```bash
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

Then install the Node dependencies:
```bash
npm install
npm --prefix component-library ci
```

### 2. Build the React component gallery

From the repository root, run:

```bash
npm --prefix component-library run build
```

This confirms that the React/TypeScript component gallery can be compiled successfully.

### 3. Validate the audit manifests

From the repository root, with the Python virtual environment activated:

```bash
npm test
```

Although this command is run through npm, it is a wrapper around the Python manifest validator:
```bash
python tests/validate_manifests.py
```
A successful validation should report:

Manifest validation passed:
- components: 26
- semantic colour pairs: 28
- redundant cue rows: 28
- captured final style rows: 26

### 4. Regenerate the Playwright final audit capture

Before running this step on a clean machine, ensure that the Playwright Chromium browser has been installed:

```bash
npx playwright install chromium
```

To regenerate the Playwright audit capture, run the React app in one terminal from the repository root:

```bash
npm --prefix component-library run dev -- --host 127.0.0.1 --port 5173 --strictPort
```
Then, in a second terminal, run the Playwright capture from the repository root:

```bash
npm run capture:audit
```

The capture writes screenshots and computed-style data to the `outputs/` directory.

### 5. Execute the final analysis notebook

From the repository root, with the Python virtual environment activated, run:

```bash
jupyter nbconvert --to notebook --execute analysis/cvd_audit_analysis.ipynb
```

This produces an executed notebook at `analysis/cvd_audit_analysis.nbconvert.ipynb`.

### 6. Reproducibility evidence

The final validated run is documented in:

- docs/component-library-build-log.txt
- docs/final-audit-capture-log.txt
- docs/manifest-test-log.txt
- docs/notebook-execution-log.txt
- analysis/cvd_audit_analysis.nbconvert.ipynb

## Authorship and developmental process

This repository has been developed incrementally via small, documented commits. Design notes, component-selection decisions, manifest schemas, validation checks and implementation changes were recorded as the project developed.

The aim of this process is to ensure the data audit artefact(s) are transparent, reproducible and traceable from study initiation to implementation and output.