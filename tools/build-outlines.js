/**
 * Authoring tool — converts Natural Earth derived TopoJSON into the plain SVG
 * paths the Outline Guesser ships (FR-146, NFR-10, NFR-22).
 *
 * Run with: node tools/build-outlines.js
 *
 * This file is NOT shipped to the browser. It runs once, by hand, and its
 * output is committed. The application itself never parses TopoJSON and never
 * makes a network request.
 *
 * Source: world-atlas@2.0.2 countries-110m, derived from Natural Earth.
 * Natural Earth is public domain: https://www.naturalearthdata.com/about/terms-of-use/
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');

const TOPO_50M_PATH = join(here, 'data', 'countries-50m.topo.json');
const TOPO_10M_PATH = join(here, 'data', 'countries-10m.topo.json');
const TOPO_110M_PATH = join(here, 'data', 'countries-110m.topo.json');
const COUNTRIES_PATH = join(root, 'src', 'trainers', 'geography', 'countries.json');
const OUT_PATH = join(root, 'src', 'trainers', 'geography', 'outlines.json');

/**
 * Natural Earth abbreviates long names, so ours have to be translated.
 */
const NAME_ALIASES = new Map([
  ['United States', 'United States of America'],
  ['Bosnia and Herzegovina', 'Bosnia and Herz.'],
  ['Central African Republic', 'Central African Rep.'],
  ['Republic of the Congo', 'Congo'],
  ['Democratic Republic of the Congo', 'Dem. Rep. Congo'],
  ['Dominican Republic', 'Dominican Rep.'],
  ['Equatorial Guinea', 'Eq. Guinea'],
  ['Eswatini', 'eSwatini'],
  ['Ivory Coast', "Côte d'Ivoire"],
  ['North Macedonia', 'Macedonia'],
  ['Solomon Islands', 'Solomon Is.'],
  ['South Sudan', 'S. Sudan'],
  ['Antigua and Barbuda', 'Antigua and Barb.'],
  ['Marshall Islands', 'Marshall Is.'],
  ['Saint Kitts and Nevis', 'St. Kitts and Nevis'],
  ['Saint Vincent and the Grenadines', 'St. Vin. and Gren.'],
  ['Sao Tome and Principe', 'São Tomé and Principe'],
  ['Vatican City', 'Vatican'],
  ['Faroe Islands', 'Faeroe Is.'],
  ['Cook Islands', 'Cook Is.'],
  ['Cayman Islands', 'Cayman Is.'],
  ['Turks and Caicos Islands', 'Turks and Caicos Is.'],
  ['U.S. Virgin Islands', 'U.S. Virgin Is.'],
  ['British Virgin Islands', 'British Virgin Is.'],
  ['Falkland Islands', 'Falkland Is.'],
  ['French Polynesia', 'Fr. Polynesia'],
  ['Saint Pierre and Miquelon', 'St. Pierre and Miquelon'],
  ['Saint Barthélemy', 'St-Barthélemy'],
  ['Wallis and Futuna', 'Wallis and Futuna Is.'],
  ['Pitcairn Islands', 'Pitcairn Is.'],
  ['Northern Mariana Islands', 'N. Mariana Is.'],
  ['Åland Islands', 'Åland'],
  ['Macau', 'Macao'],
  ['Western Sahara', 'W. Sahara'],
]);

/** Every silhouette is normalised into this square (FR-147). */
const VIEWBOX = 100;

/** Padding inside the viewBox so stroke and glow never clip at the edge. */
const PADDING = 4;

/** Douglas-Peucker tolerance, in normalised units — crisp coastlines at compact file size. */
const SIMPLIFY_EPSILON = 0.22;

/** Islands smaller than this share of the biggest ring are dropped as specks. */
const MIN_RING_AREA_RATIO = 0.0012;

/**
 * Rings further apart than this (in degrees) are treated as separate landmasses.
 *
 * Natural Earth files overseas territories under the parent country, so France
 * arrives carrying French Guiana and the United States carrying Hawaii. Drawn
 * literally, France becomes a thumbnail of the Atlantic with two specks in it.
 * Grouping rings and keeping only the largest cluster gives the silhouette a
 * player would actually recognise. Alaska survives, because it genuinely does
 * sit within a few degrees of the lower 48.
 */
const CLUSTER_GAP_DEGREES = 6.5;

// --- TopoJSON decoding -----------------------------------------------------

/** Dequantise one arc into absolute [lon, lat] pairs. */
function decodeArc(arc, transform) {
  const [sx, sy] = transform.scale;
  const [tx, ty] = transform.translate;
  let x = 0;
  let y = 0;
  return arc.map(([dx, dy]) => {
    x += dx;
    y += dy;
    return [x * sx + tx, y * sy + ty];
  });
}

/** Stitch a ring's arc indices into one point list. Negative index means reversed. */
function ringPoints(ringIndices, arcs) {
  const points = [];
  for (const index of ringIndices) {
    const arc = index < 0 ? arcs[~index].slice().reverse() : arcs[index];
    // Consecutive arcs share an endpoint; drop the duplicate.
    points.push(...(points.length ? arc.slice(1) : arc));
  }
  return points;
}

/** Every ring of a geometry, exterior and holes alike, as point lists. */
function geometryRings(geometry, arcs) {
  if (geometry.type === 'Polygon') {
    return geometry.arcs.map((ring) => ringPoints(ring, arcs));
  }
  if (geometry.type === 'MultiPolygon') {
    return geometry.arcs.flatMap((polygon) => polygon.map((ring) => ringPoints(ring, arcs)));
  }
  return [];
}

// --- Geometry helpers ------------------------------------------------------

/** Shoelace area; sign indicates winding, so callers take the absolute value. */
function signedArea(points) {
  let total = 0;
  for (let i = 0, j = points.length - 1; i < points.length; j = i, i += 1) {
    total += points[j][0] * points[i][1] - points[i][0] * points[j][1];
  }
  return total / 2;
}

/**
 * True polygon centroid of one ring, in [lon, lat].
 *
 * Averaging the vertices instead would drag the result towards whichever coast
 * Natural Earth happened to draw in most detail — it put the centre of the
 * United States about eight degrees too far east, out in the Appalachians.
 */
function ringCentroid(ring) {
  const lons = ring.map(([lon]) => lon);
  const wraps = Math.max(...lons) - Math.min(...lons) > 180;
  const points = wraps ? ring.map(([lon, lat]) => [lon < 0 ? lon + 360 : lon, lat]) : ring;

  let twiceArea = 0;
  let cx = 0;
  let cy = 0;
  for (let i = 0, j = points.length - 1; i < points.length; j = i, i += 1) {
    const cross = points[j][0] * points[i][1] - points[i][0] * points[j][1];
    twiceArea += cross;
    cx += (points[j][0] + points[i][0]) * cross;
    cy += (points[j][1] + points[i][1]) * cross;
  }
  if (twiceArea === 0) return null;
  return [cx / (3 * twiceArea), cy / (3 * twiceArea)];
}

/**
 * Area-weighted centroid across every ring, combined on the unit sphere.
 *
 * The 3D step matters for countries whose landmasses straddle the antimeridian:
 * averaging longitudes directly would drop Fiji into the wrong hemisphere.
 */
function sphericalCentroid(rings) {
  let x = 0;
  let y = 0;
  let z = 0;
  let weight = 0;

  for (const ring of rings) {
    const area = Math.abs(signedArea(ring));
    const centre = area === 0 ? null : ringCentroid(ring);
    if (!centre) continue;
    const phi = (centre[1] * Math.PI) / 180;
    const lambda = (centre[0] * Math.PI) / 180;
    x += Math.cos(phi) * Math.cos(lambda) * area;
    y += Math.cos(phi) * Math.sin(lambda) * area;
    z += Math.sin(phi) * area;
    weight += area;
  }

  if (weight === 0) return null;
  const hyp = Math.hypot(x / weight, y / weight);
  return [
    Number(((Math.atan2(z / weight, hyp) * 180) / Math.PI).toFixed(4)),
    Number(((Math.atan2(y / weight, x / weight) * 180) / Math.PI).toFixed(4)),
  ];
}

/** Perpendicular distance from p to the segment ab. */
function pointSegmentDistance(p, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  if (dx === 0 && dy === 0) return Math.hypot(p[0] - a[0], p[1] - a[1]);
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
}

function simplify(points, epsilon) {
  // Preserve closed rings: simplify open chain + re-close so 3-vertex polygons survive.
  const closed =
    points.length > 2 &&
    points[0][0] === points[points.length - 1][0] &&
    points[0][1] === points[points.length - 1][1];
  const work = closed ? points.slice(0, -1) : points;
  if (work.length <= 4) return work;

  function rdp(pts) {
    if (pts.length < 3) return pts;
    let maxDistance = 0;
    let index = 0;
    for (let i = 1; i < pts.length - 1; i += 1) {
      const distance = pointSegmentDistance(pts[i], pts[0], pts[pts.length - 1]);
      if (distance > maxDistance) {
        maxDistance = distance;
        index = i;
      }
    }
    if (maxDistance <= epsilon) return [pts[0], pts[pts.length - 1]];
    return [...rdp(pts.slice(0, index + 1)).slice(0, -1), ...rdp(pts.slice(index))];
  }

  // Split closed ring at furthest vertex from start so RDP doesn't collapse start==end
  let farIdx = 1;
  let farDist = 0;
  for (let i = 1; i < work.length; i += 1) {
    const d = Math.hypot(work[i][0] - work[0][0], work[i][1] - work[0][1]);
    if (d > farDist) {
      farDist = d;
      farIdx = i;
    }
  }
  const half1 = rdp(work.slice(0, farIdx + 1));
  const half2 = rdp([...work.slice(farIdx), work[0]]);
  return [...half1.slice(0, -1), ...half2.slice(0, -1)];
}

function ringBbox(ring) {
  const xs = ring.map(([lon]) => lon);
  const ys = ring.map(([, lat]) => lat);
  return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
}

/** Shortest gap between two bounding boxes; zero when they overlap. */
function bboxGap(a, b) {
  const dx = Math.max(0, a.minX - b.maxX, b.minX - a.maxX);
  const dy = Math.max(0, a.minY - b.maxY, b.minY - a.maxY);
  return Math.hypot(dx, dy);
}

/** Group rings into landmasses by proximity and return the largest group. */
function mainCluster(rings) {
  if (rings.length < 2) return rings;
  const boxes = rings.map(ringBbox);
  const parent = rings.map((_, index) => index);
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));

  for (let i = 0; i < rings.length; i += 1) {
    for (let j = i + 1; j < rings.length; j += 1) {
      if (bboxGap(boxes[i], boxes[j]) < CLUSTER_GAP_DEGREES) {
        const a = find(i);
        const b = find(j);
        if (a !== b) parent[b] = a;
      }
    }
  }

  const groups = new Map();
  rings.forEach((ring, index) => {
    const key = find(index);
    const group = groups.get(key) ?? { rings: [], area: 0 };
    group.rings.push(ring);
    group.area += Math.abs(signedArea(ring));
    groups.set(key, group);
  });

  return [...groups.values()].reduce((best, group) => (group.area > best.area ? group : best)).rings;
}

// --- Conversion ------------------------------------------------------------

/**
 * Select the most recognisable island/landmass rings and compress vast empty
 * ocean gaps between archipelago islands so every country (from tiny island
 * nations and microstates to Russia) displays at the same large, clear visual
 * scale inside the 0 0 100 100 viewBox.
 */
function packProjectedRings(projected) {
  const withMeta = projected
    .map((ring) => {
      const area = Math.abs(signedArea(ring));
      const box = ringBbox(ring);
      const w = box.maxX - box.minX;
      const h = box.maxY - box.minY;
      return {
        ring,
        area,
        box: {
          ...box,
          w,
          h,
          cx: (box.minX + box.maxX) / 2,
          cy: (box.minY + box.maxY) / 2,
        },
        span: Math.max(w, h, 1e-6),
      };
    })
    .filter((x) => x.area > 0)
    .sort((a, b) => b.area - a.area);

  if (withMeta.length === 0) return [];
  const biggestArea = withMeta[0].area;
  const biggestSpan = withMeta[0].span;
  const totalRawArea = withMeta.reduce((sum, x) => sum + x.area, 0);

  let kept = withMeta.filter((x, idx) => idx === 0 || x.area / biggestArea >= MIN_RING_AREA_RATIO);

  // When the primary landmass accounts for >= 62% of the total area (e.g. Mauritius main island,
  // mainland Norway without Svalbard, mainland Equatorial Guinea, Palau's Babeldaob), drop distant
  // outer islands so empty ocean never shrinks the primary country shape.
  if (kept.length > 1 && kept[0].area / totalRawArea >= 0.62) {
    kept = kept.filter(
      (x, idx) => idx === 0 || bboxGap(kept[0].box, x.box) <= biggestSpan * 0.28,
    );
  }

  if (kept.length <= 1) return kept.map((x) => x.ring);

  const allMinX = Math.min(...kept.map((x) => x.box.minX));
  const allMaxX = Math.max(...kept.map((x) => x.box.maxX));
  const allMinY = Math.min(...kept.map((x) => x.box.minY));
  const allMaxY = Math.max(...kept.map((x) => x.box.maxY));
  const overallSpan = Math.max(allMaxX - allMinX, allMaxY - allMinY, 1e-6);
  const usable = VIEWBOX - PADDING * 2;
  const normScale = usable / overallSpan;
  const rawNormTotalArea = kept.reduce((sum, x) => sum + x.area * normScale * normScale, 0);
  const rawMaxRingDim = biggestSpan * normScale;

  // Only compress ocean gaps when scattered small islands would otherwise look tiny in the viewBox
  // (rawMaxRingDim < 18 or rawNormTotalArea < 400), preserving large archipelagos like Indonesia,
  // Japan, Philippines, and New Zealand in their authentic geographic proportions.
  if (rawMaxRingDim < 18 || rawNormTotalArea < 400) {
    const maxPackIslands = biggestSpan < 0.25 ? 2 : 4;
    kept = kept.filter(
      (x, idx) => idx === 0 || (x.area / biggestArea >= 0.18 && idx < maxPackIslands),
    );
    if (kept.length <= 1) return kept.map((x) => x.ring);

    const anchor = kept[0];
    const placedBoxes = [{ ...anchor.box }];
    const packedRings = [anchor.ring];
    const margin = biggestSpan * 0.1;

    for (let i = 1; i < kept.length; i += 1) {
      const item = kept[i];
      const dx = item.box.cx - anchor.box.cx;
      const dy = item.box.cy - anchor.box.cy;
      const dist = Math.hypot(dx, dy);
      if (dist < 1e-9) continue;
      const ux = dx / dist;
      const uy = dy / dist;

      let stepDist =
        (Math.max(anchor.box.w, anchor.box.h) + Math.max(item.box.w, item.box.h)) * 0.24;
      const stepInc = biggestSpan * 0.06;
      while (stepDist < dist) {
        const testCx = anchor.box.cx + ux * stepDist;
        const testCy = anchor.box.cy + uy * stepDist;
        const testBox = {
          minX: testCx - item.box.w / 2,
          maxX: testCx + item.box.w / 2,
          minY: testCy - item.box.h / 2,
          maxY: testCy + item.box.h / 2,
        };
        const collision = placedBoxes.some((pb) => bboxGap(pb, testBox) < margin);
        if (!collision) break;
        stepDist += stepInc;
      }
      const finalDist = Math.min(dist, stepDist);
      const shiftX = anchor.box.cx + ux * finalDist - item.box.cx;
      const shiftY = anchor.box.cy + uy * finalDist - item.box.cy;
      placedBoxes.push({
        minX: item.box.minX + shiftX,
        maxX: item.box.maxX + shiftX,
        minY: item.box.minY + shiftY,
        maxY: item.box.maxY + shiftY,
      });
      packedRings.push(item.ring.map(([x, y]) => [x + shiftX, y + shiftY]));
    }
    return packedRings;
  }

  return kept.map((x) => x.ring);
}

/**
 * Turn one country's rings into a normalised SVG path.
 *
 * Longitudes are unwrapped first: a country spanning the antimeridian would
 * otherwise be drawn as two halves pinned to opposite edges of the viewBox.
 */
function toPath(rings, centroidLat) {
  const unwrapped = rings.map((ring) => ring.map(([lon, lat]) => [lon, lat]));
  const allLon = unwrapped.flat().map(([lon]) => lon);
  if (Math.max(...allLon) - Math.min(...allLon) > 180) {
    for (const ring of unwrapped) {
      for (const point of ring) {
        if (point[0] < 0) point[0] += 360;
      }
    }
  }

  // Equirectangular, with longitude squeezed by latitude so shapes stay honest.
  const squeeze = Math.cos((centroidLat * Math.PI) / 180);
  const projected = unwrapped.map((ring) => ring.map(([lon, lat]) => [lon * squeeze, -lat]));
  const packed = packProjectedRings(projected);
  if (packed.length === 0) return '';

  const usable = VIEWBOX - PADDING * 2;

  // Pass 1: Rough scale into 0..100 so SIMPLIFY_EPSILON operates in viewBox units
  const rawXs = packed.flat().map(([x]) => x);
  const rawYs = packed.flat().map(([, y]) => y);
  const rawMinX = Math.min(...rawXs);
  const rawMaxX = Math.max(...rawXs);
  const rawMinY = Math.min(...rawYs);
  const rawMaxY = Math.max(...rawYs);
  const roughScale = usable / Math.max(rawMaxX - rawMinX, rawMaxY - rawMinY, 1e-9);

  const simplifiedRings = packed
    .map((ring) => {
      const scaled = ring.map(([x, y]) => [(x - rawMinX) * roughScale, (y - rawMinY) * roughScale]);
      return simplify(scaled, SIMPLIFY_EPSILON);
    })
    .filter((ring) => ring.length >= 3 && Math.abs(signedArea(ring)) > 0.05);

  const activeRings =
    simplifiedRings.length > 0
      ? simplifiedRings
      : packed
          .map((ring) => ring.map(([x, y]) => [(x - rawMinX) * roughScale, (y - rawMinY) * roughScale]))
          .filter((ring) => ring.length >= 3);

  if (activeRings.length === 0) return '';

  // Pass 2: Compute exact bounding box of the final simplified vertices so EVERY country
  // spans the full 92-unit usable frame (4..96) and is displayed at the exact same size!
  const xs = activeRings.flat().map(([x]) => x);
  const ys = activeRings.flat().map(([, y]) => y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const spanX = maxX - minX;
  const spanY = maxY - minY;
  const finalScale = usable / Math.max(spanX, spanY, 1e-9);
  const offsetX = PADDING + (usable - spanX * finalScale) / 2;
  const offsetY = PADDING + (usable - spanY * finalScale) / 2;

  const parts = activeRings.map((ring) => {
    const coords = ring.map(([x, y]) => {
      const nx = (x - minX) * finalScale + offsetX;
      const ny = (y - minY) * finalScale + offsetY;
      return `${nx.toFixed(1)},${ny.toFixed(1)}`;
    });
    return `M${coords.join('L')}Z`;
  });

  return parts.join('');
}

/**
 * Convert a country's main cluster rings into a world-space SVG path in
 * degrees (`x = lon`, `y = -lat`) and compute its geographic bounding box
 * (`[minLon, minLat, maxLon, maxLat]`). Used by Border Hop's Travle-style
 * interactive regional map so neighbouring countries share exact borders.
 */
function toWorldPath(rings) {
  const unwrapped = rings.map((ring) => ring.map(([lon, lat]) => [lon, lat]));
  const allLon = unwrapped.flat().map(([lon]) => lon);
  if (Math.max(...allLon) - Math.min(...allLon) > 180) {
    for (const ring of unwrapped) {
      for (const point of ring) {
        if (point[0] < 0) point[0] += 360;
      }
    }
  }

  const lons = unwrapped.flat().map(([lon]) => lon);
  const lats = unwrapped.flat().map(([, lat]) => lat);
  const minLon = Number(Math.min(...lons).toFixed(2));
  const maxLon = Number(Math.max(...lons).toFixed(2));
  const minLat = Number(Math.min(...lats).toFixed(2));
  const maxLat = Number(Math.max(...lats).toFixed(2));
  const span = Math.max(maxLon - minLon, maxLat - minLat, 0.1);
  const worldEpsilon = Math.min(0.14, Math.max(0.01, span * 0.0035));

  const areas = unwrapped.map((ring) => Math.abs(signedArea(ring)));
  const biggest = Math.max(...areas, 1e-9);

  const parts = [];
  unwrapped.forEach((ring, index) => {
    if (areas[index] / biggest < 0.008) return;
    const projected = ring.map(([lon, lat]) => [lon, -lat]);
    const reduced = simplify(projected, worldEpsilon);
    if (reduced.length < 3) return;
    const coords = reduced.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`);
    parts.push(`M${coords.join('L')}Z`);
  });

  return {
    worldPath: parts.join(''),
    bbox: [minLon, minLat, maxLon, maxLat],
  };
}

// --- Main ------------------------------------------------------------------

function loadTopo(path) {
  const topology = JSON.parse(readFileSync(path, 'utf8'));
  const decodedArcs = topology.arcs.map((arc) => decodeArc(arc, topology.transform));
  const byName = new Map(
    topology.objects.countries.geometries.map((geometry) => [geometry.properties.name, geometry]),
  );
  return { decodedArcs, byName };
}

const topo10 = loadTopo(TOPO_10M_PATH);
const topo50 = loadTopo(TOPO_50M_PATH);
const topo110 = loadTopo(TOPO_110M_PATH);

/**
 * Exact municipal border of Vatican City (OSM / official boundary coords [lon, lat]),
 * because 10m quantization collapses a 0.49 km² enclave to a single grid step.
 */
const OVERRIDE_RINGS = new Map([
  [
    'Vatican City',
    [
      [
        [12.4457, 41.9031],
        [12.4465, 41.9019],
        [12.4478, 41.9012],
        [12.4501, 41.9008],
        [12.4525, 41.9004],
        [12.4545, 41.9003],
        [12.4567, 41.9011],
        [12.4576, 41.9019],
        [12.4583, 41.9029],
        [12.4577, 41.9038],
        [12.4565, 41.9045],
        [12.4557, 41.9059],
        [12.4546, 41.9068],
        [12.4531, 41.9065],
        [12.4513, 41.9061],
        [12.4494, 41.9052],
        [12.4475, 41.9043],
        [12.4457, 41.9031],
      ],
    ],
  ],
]);

const { countries } = JSON.parse(readFileSync(COUNTRIES_PATH, 'utf8'));
const outlines = {};
const missing = [];

for (const country of countries) {
  const targetName = NAME_ALIASES.get(country.name) ?? country.name;

  let rawRings = OVERRIDE_RINGS.get(country.name) ?? null;
  if (!rawRings) {
    // Use 50m for large/medium countries, and 10m for smaller countries or when 50m is missing/coarse
    let source = topo50.byName.has(targetName) ? topo50 : topo10;
    let geometry = source.byName.get(targetName);
    if (!geometry) {
      source = topo10.byName.has(targetName) ? topo10 : topo110;
      geometry = source.byName.get(targetName);
    }
    if (!geometry) {
      missing.push(country.name);
      continue;
    }

    rawRings = geometryRings(geometry, source.decodedArcs);
    // If 50m has few vertices, upgrade to 10m for crisp authentic detail
    const totalVerts = rawRings.reduce((sum, r) => sum + r.length, 0);
    if (source === topo50 && totalVerts < 120 && topo10.byName.has(targetName)) {
      source = topo10;
      geometry = topo10.byName.get(targetName);
      rawRings = geometryRings(geometry, source.decodedArcs);
    }
  }

  const rings = mainCluster(rawRings);
  const centroid = sphericalCentroid(rings);
  if (!centroid || rings.length === 0) {
    missing.push(country.name);
    continue;
  }
  const d = toPath(rings, centroid[0]);
  if (!d) {
    missing.push(country.name);
    continue;
  }
  const { worldPath, bbox } = toWorldPath(rings);
  outlines[country.name] = { d, centroid, worldPath, bbox };
}

const output = {
  schemaVersion: 1,
  source: 'world-atlas@2.0.2 countries-50m & countries-10m, derived from Natural Earth',
  licence: 'Public domain — https://www.naturalearthdata.com/about/terms-of-use/',
  note: 'Generated by tools/build-outlines.js. Do not edit by hand. Outlines are normalised into a 0 0 100 100 viewBox so relative area gives nothing away (FR-147). Centroids are [lat, lon] and drive the distance hints (FR-151).',
  viewBox: `0 0 ${VIEWBOX} ${VIEWBOX}`,
  outlines,
};

writeFileSync(OUT_PATH, `${JSON.stringify(output)}\n`, 'utf8');

const bytes = Buffer.byteLength(JSON.stringify(output));
console.log(`Skrev ${Object.keys(outlines).length} omriss til ${OUT_PATH}`);
console.log(`Størrelse: ${(bytes / 1024).toFixed(1)} kB`);
if (missing.length) console.log(`Uten omriss (${missing.length}): ${missing.join(', ')}`);
