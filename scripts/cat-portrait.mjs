import { writeFile } from 'node:fs/promises';

export async function writeCatPortrait(name, paintCat, pose = {}, units = 400) {
  const lines = [`<svg xmlns="http://www.w3.org/2000/svg" width="1254" height="1254" viewBox="0 0 ${units} ${units}" stroke-linecap="round" stroke-linejoin="round">`];
  let clipId = 0;
  const paint = (fill, stroke, width) => 'fill="' + (fill || 'none') + '"' +
    (stroke ? ' stroke="' + stroke + '" stroke-width="' + width + '"' : '');
  paintCat({
    layer(_draw, svg) { lines.push(svg()); },
    path(d, ...styles) { lines.push(`<path d="${d}" ${paint(...styles)}/>`); },
    ellipse(x, y, rx, ry, ...styles) {
      lines.push(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${paint(...styles)}/>`);
    },
    begin(x, y, angle = 0, sx = 1, sy = 1) {
      const rotate = angle ? ` rotate(${angle * 180 / Math.PI})` : '';
      const scale = sx !== 1 || sy !== 1 ? ` scale(${sx} ${sy})` : '';
      lines.push(`<g transform="translate(${x} ${y})${rotate}${scale}">`);
    },
    clip(d) {
      const id = 'eye-' + ++clipId;
      lines.push(`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`);
    },
    end() { lines.push('</g>'); }
  }, pose);
  lines.push('</svg>', '');
  const url = new URL(`../extension/icons/coaches/MeowlChess-coach-${name}.svg`, import.meta.url);
  await writeFile(url, lines.join('\n'));
}
