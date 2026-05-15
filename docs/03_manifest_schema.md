# Manifest schema design

## Purpose

This document defines the planned manifest files used to connect the frontend component libraries/gallery, Playwright capture process and Jupyter analysis workflow.

## `component_manifest.csv`

This manifest defines which rendered components should be captured by Playwright.

Planned columns:

- `component_id`
- `library`
- `library_version`
- `component_category`
- `variant`
- `state`
- `page_url`
- `selector`
- `screenshot_filename`
- `notes`

## `semantic_colour_pairs.csv`

This manifest defines the colour-pair relationships to be analysed within the UI components themselves.

Planned columns:

- `pair_id`
- `component_id`
- `library`
- `component_category`
- `pair_type`
- `meaning`
- `colour_a_role`
- `colour_b_role`
- `colour_a_source`
- `colour_b_source`
- `colour_a_hex`
- `colour_b_hex`
- `state`
- `include_in_analysis`
- `notes`

## `redundant_cue_coding.csv`

This manifest records whether the meaning of each colour pair is supported by non-colour cues.

Planned columns:

- `pair_id`
- `has_text_label`
- `has_icon`
- `has_border`
- `has_underline`
- `has_shape_difference`
- `has_spatial_label`
- `has_pattern`
- `redundant_cue_summary`
- `manual_review_notes`

## Result dataset

The final processed dataset should include:

- `result_id`
- `pair_id`
- `component_id`
- `library`
- `component_category`
- `condition`
- `deltae_original`
- `deltae_cvd`
- `absolute_loss`
- `proportional_distinguishability`
- `proportional_loss`
- `has_redundant_cue`
- `risk_label`
- `manual_review_required`

## Design principle

The aim of this manifest system is to make every result traceable from final output back to the rendered component and semantic colour pair.

## Final manifest status

The final manifest system is implemented in `data/manifests/`. The validation script `tests/validate_manifests.py` checks that:

- Every component manifest row has a stable component ID and selector;
- every semantic colour pair links to a known component;
- every semantic colour pair has corresponding redundant-cue coding;
- and that final captured style rows match the expected component corpus.

The current validation result is recorded accordingly in `docs/manifest-test-log.txt`.