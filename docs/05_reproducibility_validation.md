# Reproducibility validation

## Purpose

This document defines the validation checks which this project must pass before expanding the component corpora of the audit.

The aim is to prove that the proof-of-concept pipeline can be run from source files and produce traceable outputs.

## Proof-of-concept scope

This proof-of-concept validation uses:

- One Bootstrap alert component
- One Material UI alert component
- One semantic text/background colour pair
- One CVD simulation run
- One CIEDE2000 result row.

## Validation criteria

This proof-of-concept pipeline is considered reproducible when:

1. The frontend component gallery runs locally through Node.js.
2. The proof-of-concept page renders both test components.
3. Each auditable component has a stable `data-audit-id`.
4. Playwright captures each component, using the manifest selector.
5. Captured screenshot files are written to the expected output folders.
6. The manifest validator confirms that each manifest row is complete.
7. The Jupyter Notebook executes from top to bottom without manual editing.
8. This notebook then exports a processed result CSV.
9. Each result row is subsequently traceable to a component, selector, screenshot, semantic colour pair and CVD condition.
10. Generated outputs can then be deleted and regenerated using the same commands.

## Reproducibility principle

Generated files should *not* be edited manually. If an output is wrong, the source manifest, component gallery or analysis code should be corrected and the output regenerated.