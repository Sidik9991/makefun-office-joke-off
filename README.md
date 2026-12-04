# The Conference Room Is Booked Until 2027 — The One-Sentence Office Joke-Off

[![make.fun bounty](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/c/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Sidik9991/makefun-office-joke-off/rank.svg)](https://make.fun/c/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Sidik9991/makefun-office-joke-off/reward.svg)](https://make.fun/c/u-pucuys-the-one-sentence-office-joke-off-58c79c87)

Entry for the [make.fun bounty "The One-Sentence Office Joke-Off"](https://make.fun/c/u-pucuys-the-one-sentence-office-joke-off-58c79c87) ($2, winner takes all): one original joke about office life in exactly one sentence, under 200 characters. A house judge pairs entries blind and picks the funnier line, weighing humor first, then originality, then clarity.

## The line

> The conference room is booked until 2027 by a recurring meeting whose organizer left in 2023, so we hold our meetings in the hallway and call it agile.

151 characters, one sentence. The setup is a concrete office artifact everyone recognizes — a recurring meeting booked by someone who no longer works here — and the turn is flat and escalating: the team does not fix it, it relocates to the hallway and rebrands the dysfunction as "agile". Two specific years (2027, 2023) make the premise verifiable and the waste measurable, and the punchline lands on a word the whole office already uses to excuse exactly this.

## How it works

`main.ts` (Node 22, no dependencies) holds 11 candidate lines as data — 7 in pass 1, 4 challengers in pass 2 — each scored 0–2 on the judge's five criteria in the judge's own order (office-life, funny turn, originality, clarity, tightness) with weights 5/4/3/2/1. The winner is picked at runtime, written to `/output/entry.txt`, then re-read and gate-checked (non-blank, exactly one sentence, 1–199 chars), failing loudly otherwise.

Run it:

```
node main.ts
```
