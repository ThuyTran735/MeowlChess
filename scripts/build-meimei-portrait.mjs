import { writeCatPortrait } from './cat-portrait.mjs';
import { paintMeiMei } from '../extension/lib/coach-meimei-art.js';

await writeCatPortrait('meimei', paintMeiMei);
