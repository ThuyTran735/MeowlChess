// The cat portraits use the same 400-unit viewBox as their live poses.
export const scale = 1254 / 400;

// Reuse constant geometry. Keep the cache bounded for moving lids and limbs.
const paths = new Map();
function shape(d) {
  if (paths.has(d)) return paths.get(d);
  const path = new Path2D(d);
  if (paths.size < 512) paths.set(d, path);
  return path;
}

export function drawCat(ctx, pose, paintCat, units = 400) {
  const paint = (path, fill, stroke, width) => {
    if (fill) { ctx.fillStyle = fill; ctx.fill(path); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(path); }
  };
  ctx.save();
  ctx.scale(1254/units, 1254/units);
  ctx.lineCap = ctx.lineJoin = 'round';
  paintCat({
    layer(draw) { draw(ctx); },
    path(d, ...styles) { paint(shape(d), ...styles); },
    ellipse(x, y, rx, ry, ...styles) {
      const oval = new Path2D();
      oval.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      paint(oval, ...styles);
    },
    begin(x, y, angle = 0, sx = 1, sy = 1) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.scale(sx, sy);
    },
    clip(d) { ctx.save(); ctx.clip(shape(d)); },
    end() { ctx.restore(); }
  }, pose);
  ctx.restore();
}
