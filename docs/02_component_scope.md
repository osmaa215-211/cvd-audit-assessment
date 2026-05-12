# Component audit scope

## Purpose

This document defines the initial UI framework and component scope for the CVD automated accessibility audit.

## Frameworks

The planned scope of this study includes the following FOSS UI frameworks:

- Bootstrap
- Material UI
- Fluent UI
- Chakra UI

## Initial component categories

The initial component categories include the following:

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

## Final component corpus plan

The final audit corpus will be defined before audit implementation in order to avoid arbitary component selection.

Each component must satisfy the below inclusion criteria:

1. It is available as a default component in the selected FOSS UI framework.
2. It commonly communicates state, meaning or priority through colour
3. It can be rendered locally in a stable, non-random state.
4. It can be assigned a stable `data-audit-id`.
5. It can be linked to at least 1 semantically meaningful colour pair.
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

