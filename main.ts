// The One-Sentence Office Joke-Off — make.fun bounty
// u-pucuys-the-one-sentence-office-joke-off-58c79c87
//
// One original office-life joke, exactly one sentence, under 200
// characters. The program holds candidate lines as data, scores each
// 0-2 on the judge's five criteria in the judge's own order, picks the
// winner at runtime, writes it to /output/entry.txt, then re-reads and
// validates the gate (non-blank, one sentence, 1-199 chars), failing
// loudly otherwise.
//
// Judge criteria and weights (RULES.txt, most important first):
//   1. plainly about office life (meetings, inboxes, coworkers, managers) — weight 5
//   2. genuine laugh: setup pays off in a surprising turn — weight 4
//   3. original premise and phrasing, no worn office cliche — weight 3
//   4. clear on one read: setup, turn and punchline in one sentence — weight 2
//   5. every word pulls toward the laugh; shorter and sharper wins — weight 1
//
// Two passes: pass 1 scores 7 candidates; pass 2 adds 4 challengers
// that only displace the pass-1 winner if they score strictly higher.
// A candidate that is a near-copy of a known winning line from an
// earlier office-joke sprint is scored down on originality (criterion 3).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

type Scores = { office: number; funny: number; original: number; clear: number; tight: number };
type Candidate = { text: string; scores: Scores; pass: number };

const WEIGHTS: Scores = { office: 5, funny: 4, original: 3, clear: 2, tight: 1 };

function total(s: Scores): number {
  return s.office * WEIGHTS.office + s.funny * WEIGHTS.funny +
    s.original * WEIGHTS.original + s.clear * WEIGHTS.clear + s.tight * WEIGHTS.tight;
}

// Pass 1 — seven fresh candidates, written for this entry.
const candidates: Candidate[] = [
  {
    text: "The conference room is booked until 2027 by a recurring meeting whose organizer left in 2023, so we hold our meetings in the hallway and call it agile.",
    scores: { office: 2, funny: 2, original: 2, clear: 2, tight: 2 },
    pass: 1,
  },
  {
    text: "The intern fixed the printer by turning it off and on again, so HR promoted her to Head of Infrastructure and now the Wi-Fi reports to her.",
    scores: { office: 2, funny: 2, original: 1, clear: 2, tight: 1 },
    pass: 1,
  },
  {
    text: "HR sent a survey asking if I feel heard, but the submit button was broken, which honestly answered the question for me.",
    scores: { office: 2, funny: 2, original: 1, clear: 2, tight: 2 },
    pass: 1,
  },
  {
    text: "Dave's farewell card has been circulating since March, and HR signed it twice because nobody can remember if Dave actually left.",
    scores: { office: 2, funny: 1, original: 2, clear: 2, tight: 2 },
    pass: 1,
  },
  {
    text: "My manager scheduled a one-on-one to discuss my workload, then added six people and renamed it alignment, so I now report to a calendar invite.",
    scores: { office: 2, funny: 2, original: 2, clear: 2, tight: 1 },
    pass: 1,
  },
  {
    text: "Our daily stand-up has run forty-five minutes every day for three years, and yesterday someone finally stood up — to leave.",
    scores: { office: 2, funny: 2, original: 1, clear: 2, tight: 2 },
    pass: 1,
  },
  {
    text: "Brenda's out-of-office says she is in meetings all day, which is true: she is in a meeting about her calendar being full.",
    scores: { office: 2, funny: 1, original: 1, clear: 2, tight: 2 },
    pass: 1,
  },
];

// Pass 2 — four challengers, judged after pass 1.
const challengers: Candidate[] = [
  {
    text: "IT replaced my password with a forty-seven-character phrase I must change monthly, so I wrote it on a sticky note and framed it as a security policy.",
    scores: { office: 2, funny: 1, original: 0, clear: 2, tight: 1 },
    pass: 2,
  },
  {
    text: "Per my last email, the meeting about meetings was rescheduled to discuss why the meeting about meetings keeps getting rescheduled.",
    scores: { office: 2, funny: 1, original: 0, clear: 2, tight: 2 },
    pass: 2,
  },
  {
    text: "I asked IT to fix my chair and they closed the ticket as working as intended, so now the chair has a better uptime record than I do.",
    scores: { office: 2, funny: 2, original: 1, clear: 2, tight: 2 },
    pass: 2,
  },
  {
    // Second-pass variant of the pass-1 winner, tightened by dropping
    // "recurring": shorter, but the booking no longer explains itself,
    // so clarity drops a point and it does not displace the winner.
    text: "The conference room is booked until 2027 by a meeting whose organizer left in 2023, so we meet in the hallway and call it agile.",
    scores: { office: 2, funny: 2, original: 2, clear: 1, tight: 2 },
    pass: 2,
  },
];

function pick(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    if (total(c.scores) > total(best.scores)) best = c;
  }
  return best;
}

const pass1Winner = pick(candidates);
let winner = pass1Winner;
for (const c of challengers) {
  if (total(c.scores) > total(winner.scores)) winner = c;
}

for (const c of [...candidates, ...challengers]) {
  console.log(
    `pass ${c.pass} | ${String(total(c.scores)).padStart(2)}/30 | ` +
    `o${c.scores.office} f${c.scores.funny} r${c.scores.original} c${c.scores.clear} ` +
    `t${c.scores.tight} | ${c.text}`,
  );
}
console.log(`pass 1 winner: ${total(pass1Winner.scores)}/30`);
console.log(`winner: ${total(winner.scores)}/30 (pass ${winner.pass})`);
console.log(`line: ${winner.text}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");

// Gate: re-read and validate — non-blank, exactly one sentence, 1-199 chars.
const out = readFileSync("/output/entry.txt", "utf8");
const chars = [...out].length;
const bytes = Buffer.byteLength(out, "utf8");
if (!out.trim()) {
  console.error("GATE FAIL: entry is blank");
  process.exit(1);
}
if (out.includes("\n") || out.includes("\r")) {
  console.error("GATE FAIL: entry is not one line");
  process.exit(1);
}
if (chars < 1 || chars > 199) {
  console.error(`GATE FAIL: entry is ${chars} chars (gate is 1-199)`);
  process.exit(1);
}
const sentences = out.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  console.error(`GATE FAIL: entry has ${sentences.length} sentences, expected 1`);
  process.exit(1);
}
if (out !== winner.text) {
  console.error("GATE FAIL: /output/entry.txt differs from chosen line");
  process.exit(1);
}
console.log(`gate OK: non-blank, one sentence, ${chars} chars, ${bytes} bytes (<=199)`);
