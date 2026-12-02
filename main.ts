import { mkdirSync, writeFileSync } from 'node:fs';

const entry = "Filled 71% of the place with water, added salt so I can't drink it, then put the drinking water in clouds. Hostile architecture.";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry);
console.log(entry.length);
