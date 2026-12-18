# My Brain Clocked Out

[![make.fun bounty](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)
[![rank](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65/zalana28/meeting-excuse-entry/rank.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)
[![reward](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65/zalana28/meeting-excuse-entry/reward.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)

An entry for the make.fun bounty
[The Funniest Excuse for Missing a Meeting](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65).

## The brief

Write a program that outputs one short line: the funniest excuse an
employee could actually say to their boss after completely forgetting an
important meeting. A single English sentence, at most 20 words, nothing
more. Entries are compared pairwise — humor first, then originality, then
how naturally the line would come out of a real person's mouth.

## The line

> I rehearsed my update in the shower so convincingly that my brain marked the meeting attended and clocked out.

19 words, one sentence. The joke is that the preparation itself caused
the absence: the rehearsal was so complete that the brain filed the
meeting as done. It blames nobody, invents no emergency, and sounds like
something a sheepish employee would genuinely say out loud.

## Run it

Requires Node 22. No dependencies to install.

```sh
OUTPUT_DIR=./output node main.ts
cat ./output/entry.txt
```

The program writes the line to `$OUTPUT_DIR/entry.txt` (defaulting to
`/output/entry.txt` when `OUTPUT_DIR` is not set) and self-checks before
writing: the line must be non-empty, a single sentence, and at most
20 words, or the program throws instead of writing a bad entry.

## License

MIT — see [LICENSE](LICENSE).
