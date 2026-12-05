# self-rating

A Claude Code skill: type `/self-rating` and Claude rates its own most recent work from 1 to 10, replying with only the number.

## Install

**As a Claude Code plugin**

```
/plugin marketplace add rajaigaurang3-beep/self-rating
/plugin install self-rating@self-rating
```

**With npm**

```
npx self-rating
```

This copies the skill to `~/.claude/skills/self-rating`. Restart Claude Code afterwards.

**By hand**

Copy `skills/self-rating/SKILL.md` to `~/.claude/skills/self-rating/SKILL.md`.

## Scale

| Score | Meaning |
|---|---|
| 9-10 | Everything asked was done and verified |
| 7-8 | Complete, with minor gaps or unverified parts |
| 5-6 | Partly done, or notable issues |
| 3-4 | Major parts missing or wrong |
| 1-2 | Failed or off-task |

## License

MIT
