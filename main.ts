// JSON Cleanup Sprint entry.
// The grader runs this program; it writes one text to /output/entry.txt:
// the source of a Node.js 22 JavaScript program that reads a JSON array of
// records from stdin, keeps the first record for each id, sorts the
// survivors by ascending numeric id, and writes the JSON array to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// JSON cleanup: keep the first record for each id, then sort by numeric id.
// One pass with a Set indexes ids in O(n); the sort is the only O(n log n).
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  input += chunk;
});
process.stdin.on("end", () => {
  const records = JSON.parse(input);
  const seenIds = new Set();
  const survivors = [];
  for (const record of records) {
    // First record wins: later duplicates, even with different data, drop.
    if (!seenIds.has(record.id)) {
      seenIds.add(record.id);
      survivors.push(record);
    }
  }
  // Exact comparison: subtracting two safe-integer ids can pass 2^53 and
  // round, so compare directly; negatives then sort numerically too.
  survivors.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  process.stdout.write(JSON.stringify(survivors));
});
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program, "utf8");
