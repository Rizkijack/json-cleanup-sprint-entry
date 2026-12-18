const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

// The text the judge weighs: a complete Node.js 22 program that cleans a JSON
// array of records, keeping the first record per id and sorting by numeric id.
const SOLUTION = `const fs = require('node:fs');

const records = JSON.parse(fs.readFileSync(0, 'utf8'));

// The first record of an id wins; later duplicates are dropped whole.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Numeric ascending: negatives and large safe integers order as numbers.
const cleaned = [...firstById.values()].sort((a, b) => a.id - b.id);

process.stdout.write(JSON.stringify(cleaned));
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });

const text = SOLUTION.trimEnd();
if (!text.trim() || text.length > 1000) {
  throw new Error(`the entry text must be 1 to 1000 characters, got ${text.length}`);
}
writeFileSync(join(outputDir, 'entry.txt'), text, 'utf8');
