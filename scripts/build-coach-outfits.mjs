import { paintMeowl } from '../extension/lib/coach-action-renderer.js';
import { writeCatPortrait } from './cat-portrait.mjs';

// Compile the same drawing used by live animation at its resting pose.
for (const id of ['meowl','baby','owl','paws','mellow','scout','evil']) {
  await writeCatPortrait(id, g => paintMeowl(g,id), {}, 1254);
}
