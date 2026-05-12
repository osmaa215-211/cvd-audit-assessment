/*
capture_integration_probe.mjs

License: Apache License 2.0
Author: Muhammad Anan Osman

Playwright validation script for the Chakra UI and Fluent UI
library integration probe.

This script checks that each integration-probe component:
1. can be found by its data-audit-id selector,
2. can be captured as a screenshot,
3. exposes computed CSS colour values for later semantic colour-pair analysis.

*/

import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const manifestPath = "data/manifests/integration_probe_manifest.csv";
const captureDirectory = "outputs/captures/integration-probe";
const tableDirectory = "outputs/tables";
const csvOutputPath = path.join(
  tableDirectory,
  "integration_probe_computed_styles.csv"
); // Export to CSV
const jsonOutputPath = path.join(
  tableDirectory,
  "integration_probe_computed_styles.json"
); // Export to JSON

function parseCsvLine(line) {
  const values = [];
  let current = "";
  let insideQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    const nextCharacter = line[index + 1];

    if (character === '"' && insideQuotes && nextCharacter === '"') {
      current += '"';
      index += 1;
    } else if (character === '"') {
      insideQuotes = !insideQuotes;
    } else if (character === "," && !insideQuotes) {
      values.push(current);
      current = "";
    } else {
      current += character;
    }
  }

  values.push(current);
  return values;
}

function readManifest(filePath) {
  const raw = fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, "");
  const lines = raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const headers = parseCsvLine(lines[0]);

  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    return Object.fromEntries(
      headers.map((header, index) => [header, values[index] ?? ""])
    );
  });
}

function escapeCsv(value) {
  const serialised =
    typeof value === "object" && value !== null
      ? JSON.stringify(value)
      : String(value ?? "");

  return `"${serialised.replaceAll('"', '""')}"`;
}

function isProblematicColour(value) {
  if (!value) return true;

  const normalised = value.toLowerCase().replace(/\s/g, "");

  return (
    normalised === "transparent" ||
    normalised === "rgba(0,0,0,0)" ||
    normalised === "inherit" ||
    normalised === "initial"
  );
}

fs.mkdirSync(captureDirectory, { recursive: true });
fs.mkdirSync(tableDirectory, { recursive: true });

const components = readManifest(manifestPath);

if (components.length === 0) {
  throw new Error(`No components found in ${manifestPath}`);
}

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: {
    width: 1280,
    height: 900,
  },
});

const rows = [];
const failures = [];

for (const component of components) {
  const componentId = component.component_id;
  const selector = component.selector;
  const url = component.page_url;
  const screenshotPath = path.join(captureDirectory, `${componentId}.png`);

  try {
    await page.goto(url, { waitUntil: "networkidle" });

    const locator = page.locator(selector).first();
    await locator.waitFor({ state: "visible", timeout: 5000 });

    await locator.screenshot({ path: screenshotPath });

    const styles = await locator.evaluate((element) => {
      const rootStyle = window.getComputedStyle(element);

      const descendants = Array.from(element.querySelectorAll("*")).map(
        (node, index) => {
          const style = window.getComputedStyle(node);

          return {
            index,
            tag: node.tagName,
            className: String(node.className),
            text: node.textContent?.trim().slice(0, 80) ?? "",
            color: style.color,
            backgroundColor: style.backgroundColor,
            borderColor: style.borderColor,
            outlineColor: style.outlineColor,
            boxShadow: style.boxShadow,
          };
        }
      );

      return {
        root: {
          tag: element.tagName,
          className: String(element.className),
          text: element.textContent?.trim().slice(0, 120) ?? "",
          color: rootStyle.color,
          backgroundColor: rootStyle.backgroundColor,
          borderColor: rootStyle.borderColor,
          outlineColor: rootStyle.outlineColor,
          boxShadow: rootStyle.boxShadow,
        },
        descendants,
      };
    });

    const rootHasUsableForeground = !isProblematicColour(styles.root.color);
    const rootHasUsableBackground = !isProblematicColour(
      styles.root.backgroundColor
    );

    rows.push({
      component_id: componentId,
      library: component.library,
      component_category: component.component_category,
      variant: component.variant,
      state: component.state,
      page_url: url,
      selector,
      screenshot: screenshotPath,
      found: true,
      root_color: styles.root.color,
      root_background_color: styles.root.backgroundColor,
      root_border_color: styles.root.borderColor,
      root_has_usable_foreground: rootHasUsableForeground,
      root_has_usable_background: rootHasUsableBackground,
      descendant_count: styles.descendants.length,
      root_styles: styles.root,
      descendant_styles: styles.descendants,
    });

    console.log(`PASS ${componentId}`);
  } catch (error) {
    failures.push({
      component_id: componentId,
      selector,
      page_url: url,
      error: error.message,
    });

    rows.push({
      component_id: componentId,
      library: component.library,
      component_category: component.component_category,
      variant: component.variant,
      state: component.state,
      page_url: url,
      selector,
      screenshot: screenshotPath,
      found: false,
      root_color: "",
      root_background_color: "",
      root_border_color: "",
      root_has_usable_foreground: false,
      root_has_usable_background: false,
      descendant_count: 0,
      root_styles: {},
      descendant_styles: [],
    });

    console.error(`FAIL ${componentId}: ${error.message}`);
  }
}

await browser.close();

const headers = [
  "component_id",
  "library",
  "component_category",
  "variant",
  "state",
  "page_url",
  "selector",
  "screenshot",
  "found",
  "root_color",
  "root_background_color",
  "root_border_color",
  "root_has_usable_foreground",
  "root_has_usable_background",
  "descendant_count",
  "root_styles",
  "descendant_styles",
];

const csv = [
  headers.join(","),
  ...rows.map((row) => headers.map((header) => escapeCsv(row[header])).join(",")),
].join("\n");

fs.writeFileSync(csvOutputPath, csv, "utf8");
fs.writeFileSync(jsonOutputPath, JSON.stringify(rows, null, 2), "utf8");

console.log(`\nWrote ${csvOutputPath}`);
console.log(`Wrote ${jsonOutputPath}`);

if (failures.length > 0) {
  console.error("\nSome integration probe components failed:");
  console.error(JSON.stringify(failures, null, 2));
  process.exit(1);
}

console.log("\nAll integration probe components were found and captured.");
