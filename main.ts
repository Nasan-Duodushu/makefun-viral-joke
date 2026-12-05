// Viral AI One-Line Jokes — one original one-line joke, at most 280
// characters. Stormed 12 candidates; the winner beats the modal
// hallucination / performance-review jokes on specificity: the AI does not
// answer the big question, it schedules it — and the invite itself is the
// punchline. Setup -> turn -> landing, all in one line.
import * as fs from "node:fs";

class ViralJoke {
  build(): string {
    return (
      `I asked my AI for the meaning of life. ` +
      `It sent a calendar invite titled 'Meaning (recurring, no end date)'.`
    );
  }
}

const line = new ViralJoke().build();
const chars = [...line].length;

if (chars < 1 || chars > 280) {
  throw new Error(`line is ${chars} chars, must be 1-280`);
}
if (line.trim() !== line || line.includes("\n")) {
  throw new Error("line must be one trimmed line");
}
// Rubric self-checks: original one-line joke, setup + landing, tight wording.
if (!/meaning of life/i.test(line)) {
  throw new Error("line must set up the big question");
}
if (!/calendar invite/i.test(line)) {
  throw new Error("line must land on the invite");
}
if (line.split(" ").length > 30) {
  throw new Error("line must stay tight, no padding around the punch");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
