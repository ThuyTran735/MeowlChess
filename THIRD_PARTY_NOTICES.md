# Third-party notices

## Stockfish.js 18 / npm stockfish 18.0.5

MeowlChess bundles the upstream, unmodified `stockfish-18-lite-single.js` and `stockfish-18-lite-single.wasm` from npm package `stockfish@18.0.5`.

Stockfish.js copyright © 2026 Chess.com, LLC. Port maintained by Nathan Rugg and contributors. Based on Stockfish by Tord Romstad, Marco Costalba, Joona Kiiski, Gary Linscott, and other contributors. The embedded lite evaluation network is by Linmiao Xu (linrock). Upstream's complete `AUTHORS` file is included in the corresponding-source archive.

License: GNU General Public License, version 3. The full license is included in the extension at `licenses/stockfish.txt` and in the source archive as `Copying.txt`.

- Project: https://github.com/nmrugg/stockfish.js
- Exact npm source revision: `082eeba46b0c5f8f8065e5386750aa0ecfa2062c`
- Pinned source: https://github.com/nmrugg/stockfish.js/tree/082eeba46b0c5f8f8065e5386750aa0ecfa2062c
- Source archive: https://codeload.github.com/nmrugg/stockfish.js/tar.gz/082eeba46b0c5f8f8065e5386750aa0ecfa2062c
- Lite network: https://tests.stockfishchess.org/api/nn/nn-9067e33176e8.nnue

The MeowlChess ZIP includes the pinned upstream source, its build scripts, the required evaluation network, license notices, and build instructions under `third-party-source/`. Keep those source materials alongside the extension binary when redistributing it, with equivalent access. The upstream links supplement the supplied source materials.

This attribution does not imply that Chess.com or any Stockfish contributor endorses MeowlChess.

## Lozza 9

MeowlChess bundles the self-contained JavaScript engine and embedded evaluation network from upstream `examples/lozza9.0.js`. It runs in a local Web Worker, with no runtime downloads. Author: Colin Jenkins (op12no2).

- Project: https://github.com/op12no2/lozza
- Pinned revision: `9822ff0d34ea1f7b57c77a6d8a2453aa19ba702b`
- Original source: https://github.com/op12no2/lozza/blob/9822ff0d34ea1f7b57c77a6d8a2453aa19ba702b/examples/lozza9.0.js
- Upstream license: https://github.com/op12no2/lozza/blob/9822ff0d34ea1f7b57c77a6d8a2453aa19ba702b/LICENCE

The upstream permission notice is included at `extension/licenses/lozza.txt`. The readable source, including its embedded network, is distributed at `extension/vendor/lozza-9.js`. MeowlChess changes only timed-search final-move selection (retain the last completed result), the UCI mate-distance rounding, terminal scores, forced-position searches (complete an evaluation before stopping), and the no-legal-move output (`0000`). These changes are marked in the source header.

Lozza is exposed as a best-move-only option: this upstream version's extra lines are historical root candidates rather than independently searched, coherent MultiPV alternatives. Its small JavaScript package avoids Stockfish's WebAssembly startup, but it is a weaker alternative; the selected per-position time budget still determines review speed.

## chess.js 1.4.0

Project: https://github.com/jhlywa/chess.js

MeowlChess bundles the ESM distribution from `chess.js@1.4.0`, with only its source-map reference removed. License: BSD 2-Clause. Its full notice is reproduced below and included at `licenses/chess-js.txt` in the extension. This license does not require source distribution.

Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice,
   this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
POSSIBILITY OF SUCH DAMAGE.

## Chess.com Neo pieces and move symbols

The twelve unmodified 300×300 Neo PNG piece images in `extension/pieces/` are from Chess.com:

- `https://www.chess.com/chess-themes/pieces/neo/300/{piece}.png`, where piece is wp, wn, wb, wr, wq, wk, bp, bn, bb, br, bq, or bk.

The purple `tricky.svg` badge was drawn for MeowlChess. The other move-badge SVGs in `extension/move-icons/` use symbol contours extracted from Chess.com's public Chess V3 icon font, with circular backgrounds, colors and sizing matching the supplied screenshots.

- Font source: https://www.chess.com/bundles/web/fonts/chessglyph-v3/chessglyph-v3.274864ae.woff
- Palette reference: https://www.chess.com/bundles/app/vite/main-global-styles.HF1rcCqZrQ.css

These third-party artwork files are not authored by MeowlChess and are excluded from MeowlChess's GPL code-license grant. No redistribution permission or other license grant from Chess.com is asserted here. The small filled and outlined piece symbols used in move notation are also extracted from that font. Their paths are bundled in `extension/lib/figurine-paths.js` and rendered as inline SVG.

The original font is not bundled; only the used outlines are included. MeowlChess does not claim endorsement by Chess.com.

## Meowl / Melonpi Cat

The cat likeness behind the Meowl meme is **Melonpi Cat (瓜皮 / Guapi)**. Credit to Melonpi Cat and the photo account **瓜皮的id酱 (@melonpi on Weibo)**.

- Cat/photo account: [Melonpi Cat — 瓜皮的id酱](https://weibo.com/melonpi).
- Original Meowl post: [zhumaokele’s cat/owl images on Weibo, April 28, 2013](https://weibo.com/1505044005/zuePUyE2D), documented in [Know Your Meme’s Meowl history](https://knowyourmeme.com/memes/meowl).

The MeowlChess icon is a chess-themed adaptation of Meowl, featuring Melonpi Cat. The seven Meowl coaches in `extension/icons/coaches/` also adapt the Meowl character, with cat-likeness credit to **Melonpi Cat (瓜皮 / Guapi)** and the photo account linked above. The app-icon artwork is stored in `extension/icons/logo.png`; the browser icons are resized copies. Each animated Meowl uses separate vector layers for the head, ears, face, clothes, torso, wings and feet. Run `node scripts/build-coach-outfits.mjs` to generate the matching SVG portraits. MeowlChess does not claim authorship or ownership of Melonpi’s photographs or the underlying Meowl meme. These credits do not grant a license to the underlying third-party artwork.

## Chíp

Chíp’s appearance and calling pose take inspiration from the cat featured on [Chíp tồ (@chiptodayhihi on TikTok)](https://www.tiktok.com/@chiptodayhihi). MeowlChess draws Chíp locally from original vector paths. Run `node scripts/build-ayebruh-portrait.mjs` to regenerate the picker and resting portraits. The optional sounds use the cat recordings credited below.

## Mei Mei

The separate cat coach is inspired by **[Mei Mei (@toletole_meimei)](https://meimeicat.com/)**. Her family’s photos were visual references for the tabby markings, swept-back ears and short tail. The illustration shares Meowl’s animated eyes and mouth. Run `node scripts/build-meimei-portrait.mjs` to regenerate the static portrait. The optional voice uses the recordings credited below. The family’s photos and recordings are not included.

## Recorded coach meows

The 45 WAV clips in `extension/sounds/coaches/` are edited excerpts of real cat recordings released under the [CC0 1.0 Universal Public Domain Dedication](https://creativecommons.org/publicdomain/zero/1.0/):

| Bundled clips | Recording and creator |
| --- | --- |
| `MeowlChess-meow-01.wav` | [cat meow — tuberatanka](https://freesound.org/people/tuberatanka/sounds/110011/) |
| `MeowlChess-meow-02.wav` | [meow-1.wav — nathan-osman](https://freesound.org/people/nathan-osman/sounds/686775/) |
| `MeowlChess-meow-03.wav` through `MeowlChess-meow-07.wav` | [Cat meowing x5 — peridactyloptrix](https://freesound.org/people/peridactyloptrix/sounds/214759/) |
| `MeowlChess-meow-08.wav` through `MeowlChess-meow-15.wav` | [cat meowing — nekoninja; cat: Sushi](https://freesound.org/people/nekoninja/sounds/414042/) |
| `MeowlChess-meow-16.wav` through `MeowlChess-meow-18.wav` | [Cat meows for food — Sadiquecat; cat: Petit chat](https://freesound.org/people/Sadiquecat/sounds/706278/) |
| `MeowlChess-meow-19.wav` through `MeowlChess-meow-22.wav` | [Autumn_Mehs1.wav — Keskaowl; cat: Autumn](https://freesound.org/people/Keskaowl/sounds/646955/) |
| `MeowlChess-meow-23.wav` | [Cat Meowing — lextrack](https://freesound.org/people/lextrack/sounds/333916/) |
| `MeowlChess-meow-24.wav` | [cat chirp.wav — dreamstobecome; cat: Queen Felicia](https://freesound.org/people/dreamstobecome/sounds/451250/) |
| `MeowlChess-meow-25.wav` | [catpurrchirp.m4a — dreamstobecome; cat: Queen Felicia](https://freesound.org/people/dreamstobecome/sounds/535318/) |
| `MeowlChess-meow-26.wav` | [Cat trill 1 — MBPL](https://freesound.org/people/MBPL/sounds/668822/) |
| `MeowlChess-meow-27.wav` | [Cat trill 2 — MBPL](https://freesound.org/people/MBPL/sounds/668821/) |
| `MeowlChess-meow-28.wav` | [Cat trill 3 — MBPL](https://freesound.org/people/MBPL/sounds/668820/) |
| `MeowlChess-meow-29.wav` | [Cat trill 4 — MBPL](https://freesound.org/people/MBPL/sounds/668825/) |
| `MeowlChess-meow-30.wav` | [Cat trill 5 — MBPL](https://freesound.org/people/MBPL/sounds/668824/) |
| `MeowlChess-meow-31.wav` | [Cat trill 6 — MBPL](https://freesound.org/people/MBPL/sounds/668823/) |
| `MeowlChess-meow-32.wav` | [Cat Meow — d.n.audio.uk](https://freesound.org/people/d.n.audio.uk/sounds/264507/) |
| `MeowlChess-meow-33.wav` | [mew.wav — Ayana225](https://freesound.org/people/Ayana225/sounds/615893/) |
| `MeowlChess-meow-34.wav` | [Cat meow — Sadiquecat](https://freesound.org/people/Sadiquecat/sounds/689324/) |
| `MeowlChess-meow-35.wav` | [cat meow II — tuberatanka](https://freesound.org/people/tuberatanka/sounds/110010/) |
| `MeowlChess-meow-36.wav`, `MeowlChess-meow-44.wav` | [Kitten Meowing.wav — lolamadeus](https://freesound.org/people/lolamadeus/sounds/196251/) |
| `MeowlChess-meow-37.wav` | [Kitten_Meows — Countrygirls13](https://freesound.org/people/Countrygirls13/sounds/725043/) |
| `MeowlChess-meow-38.wav` | [kitten_meowing.wav — 16FPanskaRollerova_Adriena](https://freesound.org/people/16FPanskaRollerova_Adriena/sounds/498843/) |
| `MeowlChess-meow-39.wav` | [Cat Purr — Kerne_123](https://freesound.org/people/Kerne_123/sounds/785712/) |
| `MeowlChess-meow-40.wav` | [Cat Purring.wav — Joao_Janz](https://freesound.org/people/Joao_Janz/sounds/473696/) |
| `MeowlChess-meow-41.wav` | [Cat_Meow — Countrygirls13](https://freesound.org/people/Countrygirls13/sounds/763906/) |
| `MeowlChess-meow-42.wav`, `MeowlChess-meow-45.wav` | [Animal - Cat Meow — Vrymaa](https://freesound.org/people/Vrymaa/sounds/756236/) |
| `MeowlChess-meow-43.wav` | [felicia.m4a — dreamstobecome](https://freesound.org/people/dreamstobecome/sounds/424357/) |

The source pages' public high-quality MP3 previews were used as complete short calls or trimmed into individual calls, converted to mono 32 kHz PCM, normalized, and given short edge fades. Original pitch and playback speed are preserved. `extension/sounds/coaches/NOTICE.txt` and `provenance.json` include source links, excerpt times, and file hashes. Attribution does not imply endorsement by the recordists.

## Lichess accuracy method

MeowlChess's accuracy calculation independently implements the mathematical method described at [Lichess Accuracy metric](https://lichess.org/page/accuracy): a move-score curve, volatility weighting, and harmonic averaging. It uses MeowlChess's local evaluations and excludes Book moves. No Lichess source code is bundled for this calculation, and the resulting scores are not official Lichess or Chess.com scores.

## Lichess opening names

The local opening reference derives from the lichess-org/chess-openings dataset, released under the CC0 1.0 Universal Public Domain Dedication. The complete dedication is included at `extension/licenses/chess-openings.txt` and alongside the source.

- Project: https://github.com/lichess-org/chess-openings
- Pinned revision: `712a58be746c143f4ab935b68acc50f4bac813eb`
- Source: https://github.com/lichess-org/chess-openings/tree/712a58be746c143f4ab935b68acc50f4bac813eb
- License: https://github.com/lichess-org/chess-openings/blob/712a58be746c143f4ab935b68acc50f4bac813eb/COPYING.txt

The five unmodified TSV source files and provenance are bundled in `third-party-source/chess-openings/`. `scripts/build-openings.mjs` converts their legal mainlines to compact UCI sequences at `extension/data/openings.js`. Opening recognition and Book labels use only exact mainline prefixes from the standard starting position; the dataset is not a complete opening-theory or move-quality oracle. Attribution does not imply endorsement by Lichess.
