// Uniform dùng chung, các đoạn shader, và vật liệu kiểu toon (clay, enamel, masonry…).
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var Tp = (e) => ({ value: new Color(e) });
var Ep = (e, t, n) => ({ value: new Color().setRGB(e, t, n) });
var Dp = { index: 0 };
var q = {
  uTime: { value: 0 },
  uHeightTex: { value: Xf },
  uMaskTex: { value: np },
  uPixel: { value: 2 / 1080 },
  uFarCenter: { value: new Vector3() },
  uWake: { value: null },
  uLifted: { value: new Vector4() },
  uLift: { value: 0 },
  uBathers: { value: Array.from({ length: 6 }, () => new Vector3()) },
  uSunDir: { value: new Vector3(0, 1, 0) },
  uSunTint: Tp(`#ffffff`),
  uShadeTint: Tp(`#ffffff`),
  uDiscDir: { value: new Vector3(0, 0, -1) },
  uHazeCool: Tp(`#c9e7e8`),
  uHazeWarm: Tp(`#c9e7e8`),
  uHazeFar: { value: 700 },
  uMistLit: Tp(`#ffffff`),
  uMistShade: Tp(`#d5e6ee`),
  uWindDir: { value: new Vector2(1, 0.45).normalize() },
  uWindPower: { value: 1 },
  uShadowMap: { value: null },
  uShadowMatrix: { value: new Matrix4() },
  uShadowTexel: { value: 1 / 4096 },
  uGrassBaseA: Tp(`#33885a`),
  uGrassBaseB: Tp(`#55a24c`),
  uGrassTipA: Tp(`#86c25a`),
  uGrassTipB: Tp(`#cfe072`),
  uDirtA: Tp(`#cbbc84`),
  uDirtB: Tp(`#b5aa70`),
  uSandA: Tp(`#ecdfb4`),
  uSandB: Tp(`#d9c796`),
  uGrassShadow: Ep(0.15, 0.42, 0.84),
  uSoftShadow: Ep(0.3, 0.45, 0.62),
};
var Op = `
float gHash(vec2 p){
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float gNoise(vec2 p){
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(gHash(i), gHash(i + vec2(1.0, 0.0)), f.x),
             mix(gHash(i + vec2(0.0, 1.0)), gHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
`;
var kp = `
uniform float uGone;
float sieve(vec2 p){
  vec2 a = mod(floor(p), 2.0), b = mod(floor(p * 0.5), 2.0);
  return (a.x * 2.0 + a.y * 3.0 - 4.0 * a.x * a.y) * 0.25 + (b.x * 2.0 + b.y * 3.0 - 4.0 * b.x * b.y) * 0.0625 + 0.03125;
}
`;
var Ap = `
uniform sampler2D uHeightTex, uMaskTex;
float groundHeight(vec2 wp){ return texture2D(uHeightTex, (wp + ${(Sf + 0.5).toFixed(1)}) / ${(bf + 1).toFixed(1)}).r; }
vec4 groundMask(vec2 wp){ return texture2D(uMaskTex, wp / ${bf.toFixed(1)} + 0.5); }
`;
var jp = `
uniform vec2 uWindDir;
uniform float uWindPower;
float gustAt(vec2 wp){ return gNoise(wp * 0.06 - uTime * uWindDir * 0.55); }
`;
var Mp = `
uniform sampler2D uWake;
vec2 wakeAt(vec2 wp){ return texture2D(uWake, wp / ${(40).toFixed(1)}).xy; }
`;
var Np = `
vec2 bendArc(float h, float t, float bend){   // returns (along, up)
  return h * vec2(1.0 - cos(bend * t), sin(bend * t)) / bend;
}
`;
var Pp = `
float cutout(float a, vec2 texel){
  vec2 dx = dFdx(texel), dy = dFdy(texel);
  a *= 1.0 + 0.25 * max(0.0, 0.5 * log2(max(dot(dx, dx), dot(dy, dy))));
  return clamp((a - 0.5) / max(fwidth(a), 1e-4) + 0.5, 0.0, 1.0);
}
`;
var Fp = `
uniform float uPixel;
float pixelAt(vec3 world){ return distance(world, cameraPosition) * uPixel / projectionMatrix[1][1]; }
`;
var Ip = `
uniform vec3 uGrassBaseA, uGrassBaseB, uGrassTipA, uGrassTipB;
void grassColours(vec2 wp, float patchN, float patchN2, float vary, out vec3 base, out vec3 tip){
  base = mix(uGrassBaseA, uGrassBaseB, patchN);
  tip = mix(uGrassTipA, uGrassTipB, clamp(patchN * 0.65 + patchN2 * 0.35 + vary, 0.0, 1.0));
  vec2 w = wp + (vec2(gNoise(wp * 0.22), gNoise(wp * 0.22 + 31.0)) - 0.5) * 5.0;
  float cool = smoothstep(0.50, 0.66, gNoise(w * 0.085 + 21.0));
  float warm = smoothstep(0.47, 0.64, gNoise(w * 0.10 + 5.0)) * (1.0 - cool);
  base = mix(base, vec3(0.030, 0.225, 0.130), cool * 0.6);
  tip  = mix(tip,  vec3(0.135, 0.440, 0.190), cool * 0.62);
  base = mix(base, vec3(0.250, 0.480, 0.095), warm * 0.7);
  tip  = mix(tip,  vec3(0.720, 0.800, 0.235), warm * 0.75);
}
`;
var Lp = `
uniform sampler2D uShadowMap;
uniform mat4 uShadowMatrix;
uniform float uShadowTexel;
uniform vec3 uSunTint, uShadeTint;
float sunTexel(vec2 uv, float z){ return step(z, unpackRGBAToDepth(texture2D(uShadowMap, uv))); }
float sunBilinear(vec2 uv, float z){
  vec2 p = uv / uShadowTexel - 0.5;
  vec2 f = fract(p);
  vec2 b = (floor(p) + 0.5) * uShadowTexel;
  vec2 e = vec2(uShadowTexel, 0.0);
  return mix(mix(sunTexel(b, z), sunTexel(b + e.xy, z), f.x), mix(sunTexel(b + e.yx, z), sunTexel(b + e.xx, z), f.x), f.y);
}
bool sunCoord(vec3 world, vec3 normal, out vec3 c){
  c = (uShadowMatrix * vec4(world + normal * 0.05, 1.0)).xyz;
  c.z -= 0.0006;
  return all(greaterThan(c.xy, vec2(0.001))) && all(lessThan(c.xy, vec2(0.999))) && c.z < 1.0;
}
/** 1 in the sun, 0 in shadow. Cheap: for plants, once per vertex. */
float sunlight(vec3 world){
  vec3 c;
  return sunCoord(world, vec3(0.0, 1.0, 0.0), c) ? sunBilinear(c.xy, c.z) : 1.0;
}
/** The same with a softer edge: for surfaces, per pixel. */
float sunlightSoft(vec3 world, vec3 normal){
  vec3 c;
  if (!sunCoord(world, normal, c)) return 1.0;
  vec2 o = vec2(uShadowTexel * 0.9);
  return 0.25 * (sunBilinear(c.xy + o, c.z) + sunBilinear(c.xy - o, c.z)
               + sunBilinear(c.xy + vec2(o.x, -o.y), c.z) + sunBilinear(c.xy + vec2(-o.x, o.y), c.z));
}
/** Paint: one colour in the sun, another in the shade, both tinted by the day. */
vec3 paint(vec3 lit, vec3 shade, float sun){ return mix(shade * uShadeTint, lit * uSunTint, sun); }
`;
function Rp({
  name: e,
  uniforms: t = {},
  vertexHead: n = ``,
  vertex: r,
  fragmentHead: i = ``,
  fragment: a,
  ...o
}) {
  return new ShaderMaterial({
    name: e,
    fog: !0,
    ...o,
    uniforms: { ...UniformsUtils.clone(UniformsLib.fog), ...q, ...t },
    vertexShader: `
      #include <common>
      #include <packing>
      #include <fog_pars_vertex>
      uniform float uTime;
      ${Op}
      ${Lp}
      ${n}
      void main(){
        vec3 world;
        ${r}
        vec4 mvPosition = viewMatrix * vec4(world, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `
      #include <common>
      #include <packing>
      #include <fog_pars_fragment>
      uniform float uTime;
      ${Op}
      ${Lp}
      ${i}
      void main(){
        vec4 color;
        ${a}
        gl_FragColor = color;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  });
}
var zp = new DataTexture(
  new Uint8Array(16).map((e, t) => (t < 8 ? 0 : t < 12 ? 140 : 255)),
  16,
  1,
  RedFormat,
);
((zp.minFilter = zp.magFilter = NearestFilter), (zp.needsUpdate = !0));
var Bp = new Map();
function J(e, t = {}) {
  let n = e + JSON.stringify(t);
  return (Bp.has(n) || Bp.set(n, new MeshToonMaterial({ color: e, gradientMap: zp, ...t })), Bp.get(n));
}
function Vp(e, t, n, r, i = 0) {
  let a = [`lined`, e, t, n, r, i].join();
  if (Bp.has(a)) return Bp.get(a);
  let o = new MeshToonMaterial({ color: e, gradientMap: zp }),
    s = n.toFixed(3);
  return (
    (o.onBeforeCompile = (e) => {
      ((e.vertexShader = e.vertexShader
        .replace(
          `#include <common>`,
          `#include <common>
varying vec3 vLP;`,
        )
        .replace(
          `#include <begin_vertex>`,
          `#include <begin_vertex>
vLP = position;`,
        )),
        (e.fragmentShader = e.fragmentShader
          .replace(
            `#include <common>`,
            `#include <common>
varying vec3 vLP;`,
          )
          .replace(
            `#include <color_fragment>`,
            `#include <color_fragment>
      float ln = fract(vLP.${t} / ${s});
      float lw = fwidth(vLP.${t} / ${s});
      diffuseColor.rgb *= 1.0 - ${r.toFixed(2)} * smoothstep(0.16 + lw, 0.16, ln) * (1.0 - smoothstep(0.25, 0.7, lw));
      ${
        i
          ? `float rn = vLP.y / ${i.toFixed(3)};
      float rw = fwidth(rn);
      float tile = fract(sin(dot(vec2(floor(rn), floor(vLP.${t} / ${s})), vec2(12.9898, 78.233))) * 43758.5453);
      diffuseColor.rgb *= 1.0 - (0.16 * smoothstep(0.2 + rw, 0.2, fract(rn)) + (tile - 0.5) * 0.14) * (1.0 - smoothstep(0.25, 0.7, rw));`
          : ``
      }`,
          )));
    }),
    (o.customProgramCacheKey = () => `lined-${t}-${n}-${r}-${i}`),
    Bp.set(a, o),
    o
  );
}
var Hp = (e) => new MeshToonMaterial({ map: e, gradientMap: zp });
function Up(e, t) {
  let n = e.clone(),
    r = `${e.customProgramCacheKey()}-vanishing`;
  return (
    (n.onBeforeCompile = (n, r) => {
      (e.onBeforeCompile(n, r),
        (n.uniforms.uGone = t),
        (n.fragmentShader = `${kp}
${n.fragmentShader.replace(
  `void main() {`,
  `void main() {
  if (sieve(gl_FragCoord.xy) < uGone) discard;`,
)}`));
    }),
    (n.customProgramCacheKey = () => r),
    n
  );
}
var Wp = (e, { edge: [t, n], sheen: [r, i], rim: a, grime: o = 0, gone: s = null }) =>
  Rp({
    name: e,
    uniforms: s ? { uGone: s } : {},
    side: 2,
    vertexHead: `
    attribute vec3 aLit, aShade;
    attribute float aGlow, aOpen;
    varying vec3 vLocal, vWorld, vNrm, vLit, vShade;
    varying float vGlow, vOpen;`,
    vertex: `
    world = vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
    vNrm = mat3(modelMatrix) * normal;
    vLocal = position; vLit = aLit; vShade = aShade; vGlow = aGlow; vOpen = aOpen;`,
    fragmentHead: `
    varying vec3 vLocal, vWorld, vNrm, vLit, vShade;
    varying float vGlow, vOpen;
    uniform vec3 uSunDir;
    ${s ? kp : ``}`,
    fragment: `
    ${s ? `if (sieve(gl_FragCoord.xy) < uGone) discard;` : ``}
    vec3 n = normalize(vNrm) * (gl_FrontFacing ? 1.0 : -1.0);
    vec3 eye = normalize(cameraPosition - vWorld);
    // the edge of the shade wanders a little, like a loaded brush
    float brush = gNoise(vLocal.xy * 24.0 + vLocal.z * 17.0) - 0.5;
    float sun = smoothstep(${t.toFixed(2)}, ${n.toFixed(2)}, dot(n, uSunDir) + brush * 0.1) * sunlightSoft(vWorld, n);
    // folds and corners get less of the sky
    float open = smoothstep(0.1, 0.95, vOpen);
    float soot = ${o.toFixed(2)} * (0.55 * smoothstep(1.5, 0.2, vLocal.y) + 0.45 * smoothstep(0.35, 0.8, gNoise(vLocal.zy * vec2(1.3, 3.1) + vLocal.x)));
    vec3 lit = vLit * (1.0 - soot) * (1.0 + brush * 0.035) * mix(vec3(0.83, 0.74, 0.76), vec3(1.0), open);
    vec3 dim = vShade * (1.0 - soot * 0.7) * mix(vec3(0.66, 0.6, 0.7), vec3(1.0), open);
    // clay keeps more of its own colour in the shade than rock or grass
    vec3 own = mix(vec3(dot(uShadeTint, vec3(0.333))), vec3(1.0), 0.12) / max(uShadeTint, vec3(0.05));
    vec3 warm = mix(vec3(1.0), 1.0 / max(uSunTint, vec3(0.05)), 0.42);   // white stays whiter than the clouds behind it
    vec3 c = paint(lit * warm, dim * mix(vec3(1.0), own, 0.62) * (1.0 + max(n.y, 0.0) * 0.16), sun);   // and a little sky
    c += vec3(0.02, 0.05, 0.015) * max(-n.y, 0.0) * open;                        // green bounce off the grass
    c += lit * uSunTint * pow(max(dot(n, normalize(eye + uSunDir)), 0.0), ${r.toFixed(1)}) * ${i.toFixed(2)} * sun;
    float rim = pow(1.0 - max(dot(n, eye), 0.0), 3.0);
    c = mix(c, min(lit * uSunTint * 1.12 + 0.04, vec3(1.0)), rim * (0.14 + 0.3 * sun) * open * ${a.toFixed(2)});
    color = vec4(mix(c, vLit * 1.25, vGlow), 1.0);`,
  });
var Gp = Wp(`clay`, { edge: [-0.16, 0.52], sheen: [18, 0.1], rim: 1 });
var Kp = Wp(`enamel`, { edge: [-0.02, 0.24], sheen: [34, 0.34], rim: 0.35, grime: 0.3 });
var qp = (e) => Wp(`masonry`, { edge: [0.02, 0.2], sheen: [20, 0.05], rim: 0.25, gone: e });
