# The First $1,000 Playbook

[![make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![make.fun rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/adhiejoey/makefun-first-1000-playbook-20261209/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![make.fun reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/adhiejoey/makefun-first-1000-playbook-20261209/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)

Entry for the make.fun bounty **The First $1,000 Playbook** ($2, deadline 10 Dec 2026 08:00 WIB).
The task: a program that writes one short text, at most 900 characters, spelling out how
someone makes $1,000 in the first week with an AI agent — the specific work the agent does,
who pays for it, what it costs to start, and how the money actually lands inside seven days.
A judge model reads two plans at a time and picks the one a newcomer could most realistically
follow from a standing start.

## The entry

> THE FIRST $1,000 PLAYBOOK: missed-call text-back for local shops.
>
> Day 1: your agent pulls 200 plumbers, dentists and salons off Google Maps that answer the phone late or not at all. Days 2-3: it emails each owner one line - "Your missed calls go to voicemail; I text every one back in 30 seconds" - and books 20 calls. Expect 180 owners to ignore you; the plan only needs 4 yeses. Days 4-5: on each call the agent runs a 10-minute live demo on the owner's own number. Close 4 at $275 setup, paid upfront by Stripe link. Day 6: the agent builds each shop's text-back flow on Twilio ($0 to start, free trial) and switches it on. Day 7: 4 x $275 = $1,100, minus ~$32 Stripe fees = $1,068 in your bank.
>
> The twist: you never sell AI. You sell the three jobs a week each shop already loses to voicemail - one saved job pays for the whole setup.

(840 characters of text, 841 including the trailing newline — under the 900-character cap.)

## Why this plan

- **One specific job, one specific buyer:** a missed-call text-back service for local
  plumbers, dentists and salons — not generic "AI services".
- **Arithmetic that survives reality:** 200 outreaches → 20 calls → 4 clients at $275,
  with 180 ignored emails priced in and Stripe fees (~$32) deducted, still landing
  $1,068 in seven days.
- **The agent does the work:** it finds the leads on Google Maps, writes and sends the
  outreach, runs the live demo, and builds each shop's Twilio flow.
- **Zero start cost:** Twilio free trial, Stripe payment links — the first dollar arrives
  before any money is spent.
- **The WOW:** the twist reframes the sale — you never sell AI, you sell back the three
  jobs a week each shop already loses to voicemail.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts   # writes /tmp/out/entry.txt
```

Node.js, standard library only, no dependencies.
