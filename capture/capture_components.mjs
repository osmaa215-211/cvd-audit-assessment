/*
capture_components.js

License: Apache License 2.0
Author: Muhammad Anan Osman

This is a proof-of-concept screen capture script 
for the use of Playwright in Node.js to capture 
Bootstrap and Material UI components.
*/
import { chromium } from "playwright";
import fs from "fs";

const components = [
  {
    component_id: "bootstrap-alert-danger-default",
    selector: "[data-audit-id='bootstrap-alert-danger-default']",
    url: "http://localhost:5173/proof-of-concept",
    screenshot: "outputs/captures/bootstrap-alert-danger-default.png",
  },
  {
    component_id: "mui-alert-error-default",
    selector: "[data-audit-id='mui-alert-error-default']",
    url: "http://localhost:5173/proof-of-concept",
    screenshot: "outputs/captures/mui-alert-error-default.png",
  },
];

fs.mkdirSync("outputs/captures", { recursive: true });
fs.mkdirSync("outputs/tables", { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

const rows = [];

for (const component of components) {
  await page.goto(component.url);
  const locator = page.locator(component.selector);
  await locator.screenshot({ path: component.screenshot });

  // Debug-friendly version of style extraction block

  const styles = await locator.evaluate((el) => {
    const root = window.getComputedStyle(el);

    const descendants = Array.from(el.querySelectorAll("*")).map((node, index) => {
      const s = window.getComputedStyle(node);
      return {
        index,
        tag: node.tagName,
        className: String(node.className),
        text: node.textContent?.trim().slice(0, 60),
        color: s.color,
        backgroundColor: s.backgroundColor,
        borderColor: s.borderColor,
        outlineColor: s.outlineColor,
        boxShadow: s.boxShadow,
      };
    });

    return {
      root: {
        color: root.color,
        backgroundColor: root.backgroundColor,
        borderColor: root.borderColor,
        outlineColor: root.outlineColor,
        boxShadow: root.boxShadow,
      },
      descendants,
    };
  });

  rows.push({
    component_id: component.component_id,
    selector: component.selector,
    screenshot: component.screenshot,
    ...styles,
  });
}

await browser.close();

const header = Object.keys(rows[0]).join(",");

const csv = [
  header,
  ...rows.map((row) =>
    Object.values(row)
      .map((value) => {
        const serialised =
          typeof value === "object" && value !== null
            ? JSON.stringify(value)
            : String(value);

        return `"${serialised.replaceAll('"', '""')}"`;
      })
      .join(",")
  ),
].join("\n");

fs.writeFileSync("outputs/tables/computed_styles.csv", csv);
console.log("Wrote outputs/tables/computed_styles.csv");
