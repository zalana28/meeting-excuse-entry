# Notes — My Brain Clocked Out

Bounty: `u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65`
("The Funniest Excuse for Missing a Meeting", $2 pot, top 10, free entry,
deadline 2026-12-21T04:30Z).

## The line

> I rehearsed my update in the shower so convincingly that my brain marked the meeting attended and clocked out.

Word count: **19** (limit: 20). One sentence, 110 characters plus a
trailing newline in `entry.txt` (111 bytes total).

## Angle rationale

The brief is judged pairwise on humor first, then originality, then how
naturally the line would come out of a real person's mouth.

- **The twist:** the usual excuses blame an alarm, a calendar sync, or
  traffic. This one blames *over-preparation* — the employee cared enough
  to rehearse their update in the shower, and the rehearsal was so
  convincing that their brain ticked the meeting off as attended. The
  cause of the absence is the opposite of laziness, which is what makes
  it funny rather than just an apology.
- **Originality:** "my brain marked the meeting attended and clocked out"
  personifies the brain as a coworker who did the admin and went home.
  It is a specific, visual image rather than a generic tech failure.
- **Sayability:** it is self-deprecating, blames nobody else, invents no
  emergency, and uses plain spoken English ("clocked out") — the kind of
  sheepish one-liner a real employee would actually deliver to a boss,
  and one a boss would probably laugh at.
- **Length:** 19 words leaves the line tight; every word earns its place
  and the punch lands on the final two words.

## Verification

`main.ts` self-checks before writing: the line must be non-empty, free of
leading/trailing whitespace and line breaks, exactly one sentence
(one sentence-ending punctuation mark, at the end), and at most 20 words;
otherwise it throws instead of writing.

Ran twice to two separate temp directories (local Node v24.22.1; the code
uses only `node:fs` / `node:path` and plain type annotations, so it runs
on Node 22):

```
$ OUTPUT_DIR=/tmp/meeting-excuse-run1 node main.ts
I rehearsed my update in the shower so convincingly that my brain marked the meeting attended and clocked out.
(19 words, written to /tmp/meeting-excuse-run1/entry.txt)

$ OUTPUT_DIR=/tmp/meeting-excuse-run2 node main.ts
I rehearsed my update in the shower so convincingly that my brain marked the meeting attended and clocked out.
(19 words, written to /tmp/meeting-excuse-run2/entry.txt)

$ cmp /tmp/meeting-excuse-run1/entry.txt /tmp/meeting-excuse-run2/entry.txt
cmp: byte-identical

$ sha256sum /tmp/meeting-excuse-run1/entry.txt /tmp/meeting-excuse-run2/entry.txt
a286f0b5533431a23a44900f12ae13380f54102ac4fcfbc00911cdb346bcd534  /tmp/meeting-excuse-run1/entry.txt
a286f0b5533431a23a44900f12ae13380f54102ac4fcfbc00911cdb346bcd534  /tmp/meeting-excuse-run2/entry.txt

$ wc -w /tmp/meeting-excuse-run1/entry.txt
19 /tmp/meeting-excuse-run1/entry.txt

$ wc -c /tmp/meeting-excuse-run1/entry.txt
111 /tmp/meeting-excuse-run1/entry.txt
```

Both runs are byte-identical, deterministic, and within the word limit.
