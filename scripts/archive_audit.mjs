/*
scripts/archive_audit.mjs

License: Apache License 2.0
Author: Muhammad Anan Osman

This file archives the current final-audit capture outputs 
into outputs/archive/<label>/, ensuring that subsequent 
reset + capture runs do not destroy the previous run's evidence.

Usage:
  node scripts/archive_audit.mjs <label>
  npm run archive:audit -- <label>

<label> must contain only letters, digits, dots, underscores
or hyphens (no spaces or slashes).
*/

import fs from "fs";
import path from "path";

const label = process.argv[2];

if (!label) {
  console.error("Usage: node scripts/archive_audit.mjs <label>");
  process.exit(1);
}

if (!/^[A-Za-z0-9._-]+$/.test(label)) {
  console.error(
    `Invalid label "${label}". Use only letters, digits, dots, underscores or hyphens.`
  );
  process.exit(1);
}

const sourceCaptures = path.join("outputs", "captures", "final-audit");
const sourceTables = path.join("outputs", "tables");
const archiveBase = path.join("outputs", "archive", label);
const destCaptures = path.join(archiveBase, "captures", "final-audit");
const destTables = path.join(archiveBase, "tables");

const tableFiles = [
  "audit_component_computed_styles.csv",
  "audit_component_computed_styles.json",
];

if (fs.existsSync(archiveBase)) {
  console.error(
    `Archive folder already exists: ${archiveBase}\n` +
      "Choose a different label or remove the existing folder."
  );
  process.exit(1);
}

fs.mkdirSync(destCaptures, { recursive: true });
fs.mkdirSync(destTables, { recursive: true });

let captureCount = 0;
if (fs.existsSync(sourceCaptures)) {
  for (const entry of fs.readdirSync(sourceCaptures)) {
    if (entry.endsWith(".png")) {
      fs.copyFileSync(
        path.join(sourceCaptures, entry),
        path.join(destCaptures, entry)
      );
      captureCount += 1;
    }
  }
} else {
  console.warn(`No captures source folder: ${sourceCaptures} (skipping)`);
}

let tableCount = 0;
for (const fileName of tableFiles) {
  const src = path.join(sourceTables, fileName);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(destTables, fileName));
    tableCount += 1;
  } else {
    console.warn(`Missing table file (skipping): ${src}`);
  }
}

// Write a tiny metadata file so the archive is self-documenting.
const metaPath = path.join(archiveBase, "run_info.txt");
const meta = [
  `archive_label: ${label}`,
  `archived_at: ${new Date().toISOString()}`,
  `screenshots_copied: ${captureCount}`,
  `table_files_copied: ${tableCount}`,
  `source_captures: ${sourceCaptures}`,
  `source_tables: ${sourceTables}`,
].join("\n");
fs.writeFileSync(metaPath, meta + "\n", "utf8");

console.log(`Archived audit run to ${archiveBase}`);
console.log(`- Screenshots copied: ${captureCount}`);
console.log(`- Table files copied: ${tableCount}`);
console.log(`- Metadata: ${metaPath}`);