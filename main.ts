// Writes the entry text to entry.txt
const fs = require('node:fs');
const path = require('node:path');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), "I hit snooze on myself. I'm not proud of it. You hit snooze nine times. I'm not an alarm clock anymore. I'm a suggestion.", 'utf8');
