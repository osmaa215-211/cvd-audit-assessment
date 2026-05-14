/*
scripts/reset_audit.mjs

License: Apache License 2.0
Author: Muhammad Anan Osman

This script deletes the live final-audit screenshots and 
computed-style tables so that the next `npm run capture:audit` starts from a
clean slate. Run `npm run archive:audit -- <label>` first
if you want to preserve the existing outputs.

Usage:
  node scripts/reset_audit.mjs
  npm run reset:audit
*/

import fs from "fs";
import path from "path";

const capturesDir = path.join("outputs", "captures", "final-audit");
const tablesDir = path.join("outputs", "tables");
const tableFiles = [
  "audit_component_computed_styles.csv",
  "audit_component_computed_styles.json",
];

let screenshotsRemoved = 0;
if (fs.existsSync(capturesDir)) {
  for (const entry of fs.readdirSync(capturesDir)) {
    if (entry.endsWith(".png")) {
      fs.unlinkSync(path.join(capturesDir, entry));
      screenshotsRemoved += 1;
    }
  }
}

let tableFilesRemoved = 0;
for (const fileName of tableFiles) {
  const filePath = path.join(tablesDir, fileName);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    tableFilesRemoved += 1;
  }
}

console.log("Reset audit output state.");
console.log(`- Screenshots removed: ${screenshotsRemoved}`);
console.log(`- Table files removed: ${tableFilesRemoved}`);
console.log("Next: run `npm run capture:audit` to regenerate.");