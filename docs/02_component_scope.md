# Component audit scope

## Purpose

This document defines the initial UI framework and component scope for the CVD automated accessibility audit.

## Final implemented corpus

The final audit corpus contains:

- 4 UI libraries: Bootstrap, Material UI, Chakra UI and Fluent UI
- 26 rendered components
- 28 semantic colour pairs
- 28 redundant-cue coding rows
- 26 final captured style rows

The corpus was expanded after the proof-of-concept stage to include Chakra UI and Fluent UI, and later extended with form-feedback examples for Bootstrap, Chakra UI and Fluent UI to balance the existing Material UI form-validation example.

## Initial component categories

The initial component categories included the following:

- Alerts
- Buttons
- Badges or tags
- Form inputs
- Checkboxes and radio buttons
- Tabs
- Navigation elements
- Progress/status indicators (e.g. 'Loading...')
- Cards, or list items
- Selected/unselected state components.

## Component selection rationale

Components are selected because they commonly communicate interface meaning through colour. This can include:

- Error
- Alert/Warning
- Success
- Information
- Selection
- Disabled state
- Active state
- Category difference
- Status difference

## Scope control

An initial component subset will be evaluated in the first iteration, before scaling to the full-scale corpus of UI components.

This proof-of-concept subset will include one Bootstrap alert, one Material UI alert, one semantic text/background pair, one CVD simulation run and one CIEDE2000 result row.

## Exclusions

This first iteration will not include custom themes, bespoke styling overrides, live external websites, animation-dependent states, user-generated content or formal WCAG pass/fail judgements.

## Final corpus table

The table below records the final implemented audit corpus after the preliminary Bootstrap/Material UI scoping stage, the Chakra UI and Fluent UI integration probe, and the final form-feedback corpus extension.

| Library | Component categories included | Example audited states or variants | Purpose in audit |
|---|---|---|---|
| Bootstrap | Alerts, buttons, badges, form validation, tabs/progress or status components | success, danger, warning, info, primary, disabled, invalid | Tests common semantic and/or status colour defaults in a widely used CSS framework. |
| Material UI | Alerts, buttons, chips, form validation, tabs/progress or status components | success, error, warning, info, contained, disabled, selected/error | Provides a React component-library comparison point with structured component states. |
| Chakra UI | Alerts/status components, buttons, badges/tags, form validation, selected/status components | success, error, warning, info, invalid | Extends the audit to a commonly used theme-token-based React UI library (Chakra UI). |
| Fluent UI | Message/status components, buttons, badges/tags, field validation, selected/status components | success, danger/error, warning, info, validation error | Extends this audit to Microsoft’s Fluent UI design-system components. |

The final validated corpus contains:

- 26 rendered components
- 28 semantic colour pairs
- 28 redundant-cue coding rows
- 26 captured final style rows

Each final component is listed in `data/manifests/component_manifest.csv`, with semantic colour-pair relationships defined in `data/manifests/semantic_colour_pairs.csv` and redundant-cue coding recorded in `data/manifests/redundant_cue_coding.csv`.

## Original corpus planning table

The table below records the initial Bootstrap/Material UI planning stage. It was later expanded into the final four-library corpus described above, and is retained as documentation of the process followed.

Each component must satisfy the below inclusion criteria:

1. It is available as a default component in the selected FOSS UI framework.
2. It commonly communicates state, meaning or priority through colour
3. It can be rendered locally in a stable, non-random state.
4. It can be assigned a stable `data-audit-id`.
5. It can be linked to at least one semantically meaningful colour pair.
6. Its colour meaning can be assessed for redundant non-colour cues.

| Category | Bootstrap | Material UI | Notes |
|---|---|---|---|
| Alerts | success, danger, warning, info | success, error, warning, info | status communication |
| Buttons | primary, danger, success, disabled | contained primary, error, success, disabled | action/state meaning |
| Badges | primary, danger, warning, success | Chip variants if equivalent | category/status labels |
| Form validation | valid, invalid | error, helper text | form feedback |
| Tabs | active/inactive | active/inactive | selection state |
| Progress/status | progress bars | linear progress | state/progress communication |

## Corpus control rule

No component should be added to the gallery, unless it meets the below criteria:

- A planned `component_id`
- A framework/library version
- A component category
- A variant/state
- A stable selector
- A screenshot filename
- At least 1 semantic colour pair
- Redundant cue coding notes

