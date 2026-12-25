/**
 * Draws app/fonts/zh-punctuation-*.ttf: the seven marks ，。、；：！？ at the bottom left of their
 * square. The Traditional Chinese fonts of Windows, macOS and phones centre them, which the client
 * does not want. Run with `node scripts/build-zh-punctuation.mjs` after changing a shape.
 */
import { writeFileSync } from "node:fs";

const EM = 1000;
const TAU = Math.PI * 2;

/** Contours are lists of points; clockwise is filled, counter-clockwise cuts a hole. */
const circle = (x, y, r, hole = false, steps = 40) =>
  Array.from({ length: steps }, (_, i) => {
    const a = ((hole ? 1 : -1) * i * TAU) / steps;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  });

const bezier = ([a, b, c, d], steps = 16) =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const u = 1 - t;
    return [0, 1].map(
      (k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k],
    );
  });

const clockwise = (points) => {
  const area = points.reduce((sum, [x, y], i) => {
    const [nx, ny] = points[(i + 1) % points.length];
    return sum + x * ny - nx * y;
  }, 0);
  return area > 0 ? [...points].reverse() : points;
};

/** A line of the given width along a path; the width may change from start to end. */
function stroke(path, from, to = from) {
  const left = [];
  const right = [];
  path.forEach(([x, y], i) => {
    const [px, py] = path[Math.max(0, i - 1)];
    const [nx, ny] = path[Math.min(path.length - 1, i + 1)];
    const length = Math.hypot(nx - px, ny - py) || 1;
    const half = (from + ((to - from) * i) / (path.length - 1)) / 2;
    left.push([x - ((ny - py) / length) * half, y + ((nx - px) / length) * half]);
    right.push([x + ((ny - py) / length) * half, y - ((nx - px) / length) * half]);
  });
  return clockwise([...left, ...right.reverse()]);
}

/** `w` is the line width of the weight, `r` the radius of its dots. */
function glyphs(w, r) {
  const comma = (x, y) => [
    circle(x, y, r),
    clockwise([
      ...bezier([[x + r, y], [x + r + 8, y - r * 1.5], [x - r * 0.1, y - r * 2.8], [x - r * 1.25, y - r * 3.2]]),
      ...bezier([[x - r * 1.45, y - r * 2.6], [x - r * 0.4, y - r * 2.2], [x + r * 0.25, y - r * 1.5], [x + r * 0.2, y - r * 0.7]]),
    ]),
  ];
  return {
    "、": [
      clockwise([...stroke(bezier([[95, 165], [150, 120], [205, 60], [250, -15]]), w * 0.9, w * 1.5)]),
      circle(250, -15, w * 0.75),
      circle(95, 165, w * 0.45),
    ],
    "。": [circle(195, 45, 80 + w * 0.6), circle(195, 45, 80 - w * 0.4, true)],
    "，": comma(180, 48),
    "：": [circle(200, 52, r), circle(200, 478, r)],
    "；": [...comma(200, 52), circle(200, 478, r)],
    "！": [
      circle(200, 52, r),
      clockwise([[200 - w * 0.68, 755], [200 + w * 0.68, 755], [200 + w * 0.4, 220], [200 - w * 0.4, 220]]),
    ],
    "？": [
      circle(265, 52, r),
      stroke(
        [
          ...bezier([[92, 655], [135, 725], [195, 752], [265, 750]]),
          ...bezier([[265, 750], [365, 748], [428, 690], [428, 600]]).slice(1),
          ...bezier([[428, 600], [428, 465], [262, 440], [262, 220]]).slice(1),
        ],
        w,
      ),
    ],
  };
}

const u16 = (...values) => {
  const buffer = Buffer.alloc(values.length * 2);
  values.forEach((value, i) => buffer.writeUInt16BE(value & 0xffff, i * 2));
  return buffer;
};
const u32 = (...values) => {
  const buffer = Buffer.alloc(values.length * 4);
  values.forEach((value, i) => buffer.writeUInt32BE(value >>> 0, i * 4));
  return buffer;
};
const pad = (buffer) => Buffer.concat([buffer, Buffer.alloc((4 - (buffer.length % 4)) % 4)]);

function drawGlyph(contours) {
  const rounded = contours.map((points) =>
    points
      .map((point) => point.map(Math.round))
      .filter(([x, y], i, all) => {
        const [px, py] = all[(i + all.length - 1) % all.length];
        return x !== px || y !== py;
      }),
  );
  const points = rounded.flat();
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const bounds = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  let end = -1;
  const ends = rounded.map((contour) => (end += contour.length));
  const deltas = (values) => u16(...values.map((value, i) => value - (i ? values[i - 1] : 0)));
  const data = pad(
    Buffer.concat([
      u16(rounded.length, ...bounds, ...ends, 0),
      Buffer.alloc(points.length, 1), // every point is on the outline
      deltas(xs),
      deltas(ys),
    ]),
  );
  return { data, bounds, points: points.length, contours: rounded.length };
}

function buildFont(name, weight, w, r) {
  const drawn = Object.entries(glyphs(w, r))
    .map(([char, contours]) => ({ code: char.codePointAt(0), ...drawGlyph(contours) }))
    .sort((a, b) => a.code - b.code);
  const count = drawn.length + 1; // glyph 0 is the empty "missing" glyph
  const box = [0, 1, 2, 3].map((i) =>
    (i < 2 ? Math.min : Math.max)(...drawn.map((glyph) => glyph.bounds[i])),
  );

  let offset = 0;
  const loca = u32(0, 0, ...drawn.map((glyph) => (offset += glyph.data.length)));
  const segments = drawn.length + 1;
  const power = Math.floor(Math.log2(segments));
  const codes = drawn.map((glyph) => glyph.code);
  const cmapBody = u16(
    segments * 2, 2 ** power * 2, power, segments * 2 - 2 ** power * 2,
    ...codes, 0xffff, 0,
    ...codes, 0xffff,
    ...codes.map((code, i) => i + 1 - code), 1,
    ...Array(segments).fill(0),
  );
  const names = [[1, name], [2, "Regular"], [3, `${name} ${weight}`], [4, name], [5, "Version 1.0"], [6, name.replace(/ /g, "")]];
  const strings = names.map(([, text]) => Buffer.from(text, "utf16le").swap16());
  let at = 0;
  const nameRecords = names.map(([id], i) => {
    const record = u16(3, 1, 0x409, id, strings[i].length, at);
    at += strings[i].length;
    return record;
  });

  const tables = {
    "OS/2": Buffer.concat([
      u16(4, EM, weight, 5, 0, 650, 600, 0, 75, 650, 600, 0, 350, 50, 300, 0),
      Buffer.alloc(10), u32(0, 1 << 16, 0, 0), Buffer.from("ICRT"),
      u16(0x40, codes[0], codes.at(-1), 880, -120, 0, 880, 120), u32(0, 0),
      u16(500, 733, 0, 32, 1),
    ]),
    cmap: Buffer.concat([u16(0, 1, 3, 1), u32(12), u16(4, cmapBody.length + 6, 0), cmapBody]),
    glyf: Buffer.concat(drawn.map((glyph) => glyph.data)),
    head: Buffer.concat([
      u32(0x10000, 0x10000, 0, 0x5f0f3cf5), u16(3, EM), u32(0, 3849984000 % 2 ** 32, 0, 3849984000 % 2 ** 32),
      u16(...box, weight >= 700 ? 1 : 0, 8, 2, 1, 0),
    ]),
    hhea: Buffer.concat([
      u32(0x10000), u16(880, -120, 0, EM, box[0], 0, box[2], 1, 0, 0, 0, 0, 0, 0, 0, count),
    ]),
    hmtx: u16(EM, 0, ...drawn.flatMap((glyph) => [EM, glyph.bounds[0]])),
    loca,
    maxp: Buffer.concat([
      u32(0x10000),
      u16(count, Math.max(...drawn.map((g) => g.points)), Math.max(...drawn.map((g) => g.contours)), 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0),
    ]),
    name: Buffer.concat([u16(0, names.length, 6 + names.length * 12), ...nameRecords, ...strings]),
    post: Buffer.concat([u32(0x30000, 0), u16(-100, 50), u32(0, 0, 0, 0, 0)]),
  };

  const sum = (buffer) => {
    const padded = pad(buffer);
    let total = 0;
    for (let i = 0; i < padded.length; i += 4) total = (total + padded.readUInt32BE(i)) >>> 0;
    return total;
  };
  const tags = Object.keys(tables).sort();
  const log = Math.floor(Math.log2(tags.length));
  let position = 12 + tags.length * 16;
  const directory = tags.map((tag) => {
    const entry = Buffer.concat([Buffer.from(tag), u32(sum(tables[tag]), position, tables[tag].length)]);
    position += pad(tables[tag]).length;
    return entry;
  });
  const font = Buffer.concat([
    u32(0x10000), u16(tags.length, 2 ** log * 16, log, tags.length * 16 - 2 ** log * 16),
    ...directory, ...tags.map((tag) => pad(tables[tag])),
  ]);
  const headAt = directory[tags.indexOf("head")].readUInt32BE(8);
  font.writeUInt32BE((0xb1b0afba - sum(font)) >>> 0, headAt + 8);
  return font;
}

for (const [weight, w, r] of [[300, 46, 46], [400, 66, 56], [700, 112, 80]]) {
  const file = new URL(`../app/fonts/zh-punctuation-${weight}.ttf`, import.meta.url);
  const font = buildFont("iCreator Zh Punctuation", weight, w, r);
  writeFileSync(file, font);
  console.log(file.pathname.split("/").pop(), font.length, "bytes");
}
