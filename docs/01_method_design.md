# Method design

## Purpose

This document defined the planned method for the Playwright-Jupyter CVD automated accessibility audit before its implementation.

## Pipeline stages

1. Local UI library component engineering
2. Playwright-driven UI library component capture
3. Component metadata recording (details about component characteristics)
4. Semantic colour-pair definition
5. Simulation of CVD conditions (protanopia, deuteranopia, tritanopia, achromatopsia)
6. CIEDE2000 calculation
7. Redundant non-colour cue coding
8. Statistical analysis
9. Export of tables and figures

## Final implementation status

The implemented final pipeline follows the above design with three development stages:

1. Preliminary scope capture using a small React component subset.
2. Chakra UI and Fluent UI integration probe.
3. Final audit capture across Bootstrap, Material UI, Chakra UI and Fluent UI.

The final audit used semantic colour pairs as the unit of analysis, rather than whole screenshots. The final reproducibility evidence is recorded in `docs/component-library-build-log.txt`, `docs/final-audit-capture-log.txt`, `docs/manifest-test-log.txt`, and `docs/notebook-execution-log.txt`.

## Unit of analysis

The unit of analysis defined for this project is a semantically meaningful colour pair within a rendered UI component, not a whole screenshot.

These can include foreground/background, icon/background, border/background, selected/unselected state, error/default state, warning/default state and success/default state.

## Methodological constraints

This pipeline does not claim automatic WCAG compliance or non-compliance. It produced perceptual-risk indicators which can support closer manual inspection of UI libraries and their components.

## Reproducibility principle

Each result row should be traceable to:

- UI framework
- Framework version
- Component category
- Component variant/state
- Playwright selector
- Screenshot filename
- Semantic colour pair
- CVD condition
- CIEDE2000 result
- Redundant-cue coding

These (excluding the semantic colour pair) constituted the per-component metadata recorded in Step 3 of this pipeline.
