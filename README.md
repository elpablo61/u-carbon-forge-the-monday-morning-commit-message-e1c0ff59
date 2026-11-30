[![The Monday Morning Commit Message](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![Rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/elpablo61/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![Entries](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/entries.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![Reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

# The Monday Morning Commit Message

One sentence, in the voice of a git commit message, explaining why production
broke on Monday morning.

> fix: prod is down because this morning's 9:03 deploy pointed payments at the
> test database, which has exactly one user, and it is me

## How it works

`main.ts` writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`). The sealed gate checks the file is UTF-8 text of 1 to
200 characters; a model judge then compares entries two at a time.

## Why this line

- It reads as a real commit message: `fix:` prefix, one sentence, no extra clauses.
- The excuse is plausible — pointing a service at the wrong database is a
  classic Monday-morning incident — and the reversal is specific: the test
  database has exactly one user, and it is the person writing the commit.
- It reaches the joke fast and stays readable in one glance.
