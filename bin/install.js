#!/usr/bin/env node
// Copies the self-rating skill into the Claude Code skills folder.
const fs = require('fs');
const path = require('path');
const os = require('os');

const src = path.join(__dirname, '..', 'skills', 'self-rating', 'SKILL.md');
const claudeDir = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude');
const dest = path.join(claudeDir, 'skills', 'self-rating');

fs.mkdirSync(dest, { recursive: true });
fs.copyFileSync(src, path.join(dest, 'SKILL.md'));
console.log(`Installed the self-rating skill to ${dest}`);
console.log('Restart Claude Code, then type /self-rating.');
