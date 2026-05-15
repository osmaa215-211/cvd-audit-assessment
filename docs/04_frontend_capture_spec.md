# Frontend capture specification

## Purpose

This document defines the frontend requirements for the local component gallery that will be captured by Playwright.

The frontend is not intended to be a complete, custom-designed standalone website. It is a controlled rendering environment for default UI framework components.

## Frameworks

The gallery should support examples from Bootstrap, Material UI, Fluent UI, and Chakra UI.

## Technical requirements

The frontend should use React and TypeScript, run locally via Node.js, render components in stable, repeatable states, avoid random or time-dependent content, unnecessary custom styling and preserve framework default colours insofar as possible. Above all, it should expose stable selectors for Playwright.

## Selector convention

Each auditable component should use a stable selector of the format

```
data-audit-id="library-component-variant-state"
```

For example, a data audit of the danger variant of the default alert component in Bootstrap would be defined as `data-audit-id="bootstrap-alert-danger-default"`.

## Final implementation status

The final React/TypeScript component gallery is implemented accordingly in `component-library/src/pages/AuditGallery.tsx` and `component-library/src/audit/`.

The final gallery uses stable `data-audit-id` selectors and renders default component states from Bootstrap, Material UI, Chakra UI and Fluent UI. The Playwright final audit capture reads the manifest and writes screenshots and computed-style data to `outputs/captures/final-audit/` and `outputs/tables/`.