// milo-formula: scene-locked animation formula for Milo and the Rain Lantern.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const formula = [
  'LOCK: Milo = small orange tabby, cream muzzle, one torn left ear, teal scarf; never redesign. Style: painterly 2D, indigo rain, warm amber lantern light, 24fps, 16:9.',
  'WORKFLOW: character sheet + 3 expression refs -> storyboard -> image model (seed fixed, ref weight high) -> image-to-video (motion 4/10, camera locked) -> upscale -> grade.',
  'SCENES: 1 rainy street, Milo shakes off rain; 2 he finds the dark lantern; 3 paw tap, first ember; 4 wind nearly kills it, scarf shields the flame; 5 lantern blooms, rain turns to gold sparks; 6 Milo walks home, glow reflected in puddles.',
  'SOUND: rain bed throughout, soft piano motif, lantern chime on scenes 3 and 5, no dialogue.',
  'CHECK: same scarf knot, same ear tear, same lantern shape in every scene; reject any frame that drifts.',
].join(' ');

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${formula}\n`, 'utf8');
console.log(`milo-formula: entry.txt written (${formula.length}/1000 characters)`);
