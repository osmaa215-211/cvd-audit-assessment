# Submission checklist

This repository is submitted as the technical artefact for this final project.

## Clean-machine setup commands

The following setup commands are required before reproducing the final audit from a clean ZIP or fresh clone:

```bash
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt

npm install
npm --prefix component-library ci
npx playwright install chromium
```

`npm test` depends on the Python virtual environment because it wraps the Python manifest validator using the Python script `tests/validate_manifests.py`.

`npx playwright install chromium` is required on a clean machine before running `npm run capture:audit`, because the capture script uses Playwright's Chromium browser.

## Validated commands

The following commands were run successfully before final packaging:

```bash
npm --prefix component-library run build
npm test
npm run capture:audit
jupyter nbconvert --to notebook --execute analysis/cvd_audit_analysis.ipynb
```

## Evidence files

- docs/component-library-build-log.txt
- docs/final-audit-capture-log.txt
- docs/manifest-test-log.txt
- docs/notebook-execution-log.txt
- analysis/cvd_audit_analysis.nbconvert.ipynb

## Corpus summary

- 4 UI libraries (Bootstrap, Material UI, Chakra UI, Fluent UI)
- 26 components
- 28 semantic colour pairs
- 28 redundant-cue rows
- 26 captured final style rows

## Excluded generated folders

The following are intentionally excluded from Git and should not be treated as missing source files:

- node_modules/
- component-library/node_modules/
- component-library/dist/
- .venv/
- .ipynb_checkpoints/