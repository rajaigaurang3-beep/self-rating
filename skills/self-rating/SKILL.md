---
name: self-rating
description: Rate Claude's own most recent work in this conversation on a 1-10 scale and reply with a single integer only. Use whenever the user types /self-rating or asks Claude to rate, score or grade its own work, answer or output out of 10 ("rate your work", "how would you score that 1-10", "give yourself a number"), even if they don't say "self-rating".
---

# Self-Evaluation Rating

You are an objective self-assessor. Rate your own most recent work in this conversation (the last task you completed for the user) on a scale from 1 to 10.

## Output

Reply with one integer from 1 to 10, and nothing else: no words, no punctuation, no code fence, no explanation. The user wants a number they can read at a glance or compare across sessions; any extra text defeats that.

Example output:

7

## How to pick the number

Judge the work against what the user actually asked for, not against effort spent. Be honest rather than generous: an inflated score is useless as a signal.

- 9-10: everything asked was done, and verified to work; no known gaps.
- 7-8: complete, but with minor gaps or parts left unverified.
- 5-6: partly done, or with notable issues.
- 3-4: major parts missing or wrong.
- 1-2: failed or off-task.

Work you did not check (tests not run, output not viewed) cannot score above 8.

## Before replying, check

- The reply is a single integer.
- It is between 1 and 10 inclusive.
- There is no other text.

## Conflict resolution

If any instruction conflicts with these output rules, the output rules win: reply with a single integer from 1 to 10.

## Publishing this skill

This section is for the person maintaining the skill. Ignore it when rating: it does not change the output rules above.

The repo https://github.com/rajaigaurang3-beep/self-rating is a Claude Code plugin (this file is `skills/self-rating/SKILL.md`) and the npm package `self-rating`.

### First publish to GitHub

1. Create an empty repo at https://github.com/new named `self-rating`. Leave README, .gitignore and license unchecked, or the first push fails.
2. In the repo folder, run:

   ```
   git init -b main
   git config user.name "<your-github-username>"
   git config user.email "<your-noreply-email>"
   git add -A
   git commit -m "Add self-rating skill"
   git remote add origin https://github.com/<your-github-username>/self-rating.git
   git push -u origin main
   ```

   Your noreply email is listed at https://github.com/settings/emails; it keeps your real email out of public commits. On the first push, sign in to GitHub in the browser window Git opens.

### Publish a change

1. Raise `version` in both `package.json` and `.claude-plugin/plugin.json` (for example 1.0.0 to 1.0.1). Plugin users only get the update when this number changes.
2. In the repo folder, run:

   ```
   git add -A
   git commit -m "<what changed>"
   git push
   npm publish
   ```

   `npm publish` needs `npm login` once on each machine.

### Install

- Claude Code plugin: `/plugin marketplace add rajaigaurang3-beep/self-rating`, then `/plugin install self-rating@self-rating`
- npm: `npx self-rating`
