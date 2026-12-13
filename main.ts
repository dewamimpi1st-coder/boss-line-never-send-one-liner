// The message typed, stared at, and deleted: one line to the boss,
// if there were no consequences. Gate: 1-200 characters, one line.
// Judge: funnier, more specific, more relatable, exact boss moment.
//
// Three drafts weighed in this session (lands first read / fresh /
// specific real behaviour / dense / twist at the end):
//
//   A. "Funny how my wins get a private 'nice work' but my one typo at
//       9:04 got CC'd to your boss, HR, and someone named Greg from
//       Finance."
//      The CC escalation is true to life and Greg is a good small
//      twist, but "per my last email"-style inbox jokes are a crowded
//      shelf. Score: 8/10.
//   B. "Your 'typing...' for eleven minutes after my resignation letter
//       told me everything the 'we're a family' speech didn't."
//      Dense and the typing indicator is a real, specific moment, but
//      it is quiet rather than laugh-out-loud. Score: 8/10.
//   C. "Thanks for answering my March raise request with a pizza party:
//       two slices of pepperoni is the closest I've come to a
//       cost-of-living adjustment."
//      A named month, a real substitution every employee recognises
//      (food instead of money), and the payroll punchline saved for
//      the last three words. Score: 9/10. Chosen.
//
// The brief's own examples (2am ping, final_v7_REAL, the nephew's
// promotion, the stolen idea, the Friday quick question) were avoided
// on purpose: with 192 entries already in, those shelves are full.

import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "Thanks for answering my March raise request with a pizza party: two slices of pepperoni is the closest I've come to a cost-of-living adjustment.";

function audit(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("the unsent line still has to say something");
  }
  if (text.length > 200) {
    throw new Error(`line is ${text.length} characters, over the 200 cap`);
  }
  if (text.includes("\n")) {
    throw new Error("one line only, that is the whole dare");
  }
}

function publish(text: string): void {
  let delivered = false;
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text + "\n", "utf8");
    delivered = true;
  } catch {
    delivered = false;
  }
  if (!delivered) {
    console.error("note: /output/entry.txt not writable here, stdout only");
  }
  console.log(text);
}

audit(line);
publish(line);
