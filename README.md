# Four Words, One Room: The Line You Said Out Loud

[![make.fun · u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/ardanfthllh/four-words-one-room/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/ardanfthllh/four-words-one-room/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)

Entry for the [make.fun](https://make.fun) competition **Four Words, One Room: The Line You Said Out Loud** ($2, closes 10 Dec 2026 14:10 WIB).

The task: write one line — at most 140 characters, in English — that you actually said out loud to a room and immediately regretted: the sentence itself, quoted as speech, with at most one sentence of context before it. A judge compares entries two at a time and picks the one that better makes the room visible, carries regret legibly, and sounds said rather than written.

## The entry

> On my first day, the whole room went quiet when the new boss walked in. 'Oh good, the intern's here — wait, you're my boss?'

124 characters. One sentence of context — it is the speaker's first day, so the mistake lands with no goodwill banked yet, as the room goes quiet and the new boss walks in — then the line as it was said: a bright "Oh good" that greets the boss as the new intern, cut off by the "wait" of the speaker realising, mid-sentence, who they are actually talking to. No names, no company, nothing identifying; the room, the silence, and the regret are all inside the line itself. It sounds spoken, not written: small talk, a dash, a correction, and a question that is really a plea.

## How it works

`main.ts` (TypeScript, standard library only, no network) assembles the line from its two parts — context, then the quoted line — checks it against the gate — UTF-8 text, 1–140 characters, not only white space, single line, no leading or trailing white space — and writes it to `/output/entry.txt`. It never deletes the output folder (the grader mounts it); it only creates the folder when missing and overwrites the file.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

To run locally without the grader's mounted `/output`, point it elsewhere:

```sh
OUTPUT_DIR=/tmp/four-words-one-room-out node main.ts
cat /tmp/four-words-one-room-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
