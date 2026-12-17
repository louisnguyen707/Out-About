// Shader dùng chung cho cảnh Vách Mây: sương, mặt phẳng đá.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var Z4 = {
  uSunDir: q.uSunDir,
  uDiscDir: q.uDiscDir,
  uHazeCool: q.uHazeCool,
  uHazeWarm: q.uHazeWarm,
  uHazeFar: q.uHazeFar,
  uMistLit: q.uMistLit,
  uMistShade: q.uMistShade,
};
var Q4 = K.clouds?.level ?? -1e3;
var $4 = `
uniform vec3 uSunDir, uDiscDir, uHazeCool, uHazeWarm, uMistLit, uMistShade;
uniform float uHazeFar;

/** 0..1: how nearly a direction points at the setting sun. */
float westward(vec3 dir){ return max(dot(normalize(dir.xz + 1e-5), normalize(uDiscDir.xz)), 0.0); }

/** The colour of far air when looking along dir: warmer towards the sun. */
vec3 hazeTowards(vec3 dir){
  float w = westward(dir);
  return mix(uHazeCool, uHazeWarm, w * w * w * w);
}

/** Put distance, and the mist that lies on the clouds, over a colour. */
vec3 throughAir(vec3 c, vec3 w){
  vec3 view = w - cameraPosition;
  float dist = length(view);
  view /= dist;
  float high = max(w.y, cameraPosition.y) - ${Q4.toFixed(1)};
  float air = (1.0 - exp(-max(dist - 40.0, 0.0) / uHazeFar)) * mix(1.0, 0.58, smoothstep(0.0, 700.0, high));
  // thick near the cloud tops, so nothing meets them in a hard line
  float n = gNoise(w.xz * 0.02 + uTime * 0.05) * 0.6 + gNoise(vec2(w.x + w.z, w.y * 2.0) * 0.045 + uTime * 0.04) * 0.4;
  float reach = 14.0 + 46.0 * smoothstep(80.0, 500.0, dist);
  float veil = smoothstep(reach * (0.7 + n), 0.0, w.y - ${Q4.toFixed(1)} - 8.0);
  c = mix(c, mix(uMistShade, uMistLit, 0.35 + 0.4 * n), veil * 0.92);
  return mix(c, hazeTowards(view), air);
}
`;
var e3 = `
/** The flat normal of the triangle being drawn, on the same side as n. */
vec3 planeOf(vec3 w, vec3 n){
  vec3 f = normalize(cross(dFdx(w), dFdy(w)));
  return dot(f, n) < 0.0 ? -f : f;
}

/**
 * Rock that splits along level beds and upright planes. Light and shade come
 * from the planes of the mesh; the painting only adds quiet detail to them.
 *
 * @param face   metres along the rock face, metres up it
 * @param size   scale of its detail, in metres
 * @param hollow 0..1, how deep in a recess
 * @param sun    0..1, light reaching this spot
 */
vec3 rock(vec3 w, vec3 n, vec2 face, float size, float hollow, float sun){
  vec2 q = face / size;
  vec3 plane = normalize(mix(n, planeOf(w, n), 0.72));
  float light = smoothstep(-0.02, 0.34, dot(plane, uSunDir)) * sun * (1.0 - hollow * 0.35);

  // beds: level layers of uneven thickness, each a slightly different stone;
  // the shadow line between two shows only here and there
  float y = q.y * 0.34 + (gNoise(vec2(q.x * 0.16, 3.0)) - 0.5) * 0.7;
  y += sin(y * 2.3) * 0.28 + sin(y * 0.9 + 1.7) * 0.4;
  float bed = floor(y);
  float seen = 1.0 - smoothstep(0.10, 0.45, fwidth(y));   // too fine to draw from afar
  float broken = smoothstep(0.50, 0.72, gNoise(vec2(q.x * 0.42 + bed * 5.7, bed * 3.1)));
  float seam = (1.0 - smoothstep(0.0, 0.05, min(fract(y), 1.0 - fract(y)))) * seen * broken;
  float streak = gNoise(vec2(q.x * 1.9, q.y * 0.07)) * 0.6 + gNoise(vec2(q.x * 5.5, q.y * 0.16)) * 0.4;   // weather runs straight down
  float grain = gNoise(q * vec2(6.0, 10.0));
  float tone = clamp(0.5 + (gHash(vec2(bed, 9.0)) - 0.5) * 0.24 * seen + (streak - 0.5) * 0.62 + (grain - 0.5) * 0.14 * seen, 0.0, 1.0);

  vec3 lit = mix(vec3(0.56, 0.43, 0.33), vec3(0.78, 0.64, 0.50), tone);
  vec3 shade = mix(vec3(0.078, 0.098, 0.178), vec3(0.158, 0.186, 0.292), tone);
  float dark = seam * 0.22 + hollow * 0.26;
  lit *= 1.0 - dark;
  shade *= 1.0 - dark * 0.8;

  // grass and moss on whatever lies flat
  float green = smoothstep(0.58, 0.82, n.y + (grain - 0.5) * 0.25);
  lit = mix(lit, mix(vec3(0.17, 0.22, 0.07), vec3(0.33, 0.36, 0.12), streak), green);
  shade = mix(shade, mix(vec3(0.022, 0.062, 0.070), vec3(0.050, 0.110, 0.105), streak), green);
  return paint(lit, shade, light);
}
`;
