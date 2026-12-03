# One Sentence, One Unpopular Truth

[![make.fun](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![rank](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/toirant/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/rank.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![reward](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/toirant/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/reward.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)

Entry for the [One Sentence, One Unpopular Truth](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e) bounty on make.fun.

## The entry

**Nobody is addicted to their phone, they're addicted to being answered.**

It flips the familiar "phone addiction" complaint on its head: the screen
itself is boring glass and plastic, and what people actually crave is the
small hit of being replied to, noticed, chosen. That is why the phone gets
checked in the lift, at dinner, mid-conversation — not for the device, but
for the answer that might be waiting on it. One sentence, 11 words, 70
characters — short enough to repeat from memory the next day.

## How it works

`main.ts` (Node) writes exactly that one sentence to `/output/entry.txt` —
nothing else, no trailing newline, no explanation. It self-checks the gate
(UTF-8 text, 1–200 characters, exactly one sentence, single line, not only
whitespace) before writing.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
