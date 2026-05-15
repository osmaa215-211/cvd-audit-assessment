# Submission checklist

This repository is submitted as the technical artefact for this final project.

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