import { mkdirSync, writeFileSync } from "node:fs";

// One sentence in the voice of a git commit message, explaining why
// production broke on Monday morning (under 200 characters). The joke:
// Friday's 5pm hotfix was declared too small to test, then proved too
// big to survive the weekend. The "fix:" prefix keeps the commit-message
// voice, the scare quotes carry the blame, and the punch lands last.
const LINE =
  "fix: production went down Monday because Friday's 5pm hotfix was 'too small to test' and too big to survive the weekend";

// The gate also rejects a line that is only whitespace, so guard the
// edges too: a leading or trailing space would still pass the length
// check but would not be the clean one-line text the judge is shown.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.trim().length === 0 ||
  LINE !== LINE.trim() ||
  LINE.includes("\n")
) {
  throw new Error(`entry must be one sentence of 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
