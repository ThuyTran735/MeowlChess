import { writeCatPortrait } from './cat-portrait.mjs';
import { paintAyeBruh, ayeBruhHead } from '../extension/lib/coach-ayebruh-art.js';

await writeCatPortrait('ayebruh', paintAyeBruh);
// Show the distinctive call in the picker, while the animated actor starts at rest.
await writeCatPortrait('ayebruh-call', g => {
  g.begin(181, 192, 0, 2.02, 2.02);
  ayeBruhHead(g, { mouth: 1, lookX: .48, lookY: -.4 });
  g.end();
});
