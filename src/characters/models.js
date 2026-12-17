// Model nhân vật (child, corgi, reader, mushroom, mochi): tải file .bin, giải nén, màu mắt, tóc.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var gh = {
  model: `/assets/child.bin`,
  size: 1.18,
  draught: 0.5,
  rig: mh(
    {
      hip: 0.251,
      thigh: 0.0904,
      shin: 0.0869,
      sole: [
        [-0.078, -0.0725],
        [0.15, -0.07],
      ],
      seat: 0.075,
    },
    { cadence: 1.26, waddle: 0.065, bounce: 0.055, arms: [1.1, 1.1], elbows: [1, 1], splay: 0.03 },
    hh,
  ),
  hands: !0,
  brush: { inner: 0.12, outer: 0.85, force: 0.72 },
  petals: { every: 0.2, amount: 1 },
};
function _h(e) {
  let [t, n, r, i] = [0, 0, 0, 0];
  return ({ dt: a, t: o, move: s, vy: c, w: l, w2: u, speed: d }) => {
    ((t = Bu(t, H(-c * 0.2, -0.09, 0.2), 14, a)),
      e.Pack.rotation.set(0.02 + t, 0, u * 0.05),
      (e.Pack.position.y = e.Pack.userData.rest.y + t * 0.1),
      (i += a * (2.2 + d * 4.5 + Math.sin(o * 0.7) * 1.4)),
      (e.Pinwheel.rotation.z = i),
      e.Tail.rotation.set(0, Math.sin(o * (8 + 5 * s)) * (0.5 + 0.2 * s), 0));
    let f = Math.min(a, 0.033);
    ((r += (-c * 26 - n * 150 - r * 9) * f), (n = H(n + r * f, -0.5, 0.5)));
    let p = Math.max(0, Math.sin(o * 0.9) - 0.93) * 5 * Math.sin(o * 38);
    (e.EarL.rotation.set(-0.16 * s + n * 0.5, 0, -n * 0.7 - 0.05 * s + p * (1 - s)),
      e.EarR.rotation.set(-0.16 * s + n * 0.5, 0, n * 0.7 + 0.05 * s - l * 0.03));
  };
}
var vh = {
  model: `/assets/corgi.bin`,
  size: 1.12,
  draught: 0.47,
  rig: mh(
    {
      hip: 0.197,
      thigh: 0.0711,
      shin: 0.0754,
      sole: [
        [-0.05, -0.049],
        [0.1, -0.047],
      ],
      seat: 0.07,
    },
    { cadence: 1.5, waddle: 0.11, bounce: 0.05, arms: [1.1, 1.1], elbows: [0.7, 0.7], splay: -0.05 },
    _h,
  ),
  brush: { inner: 0.08, outer: 0.65, force: 0.6 },
  petals: { every: 0.3, amount: 0.7 },
  follow: { behind: 1.5, side: -0.85, rest: 1.1, eager: 2.6, top: 7 },
};
var yh = async (e) => (await globalThis.splash?.files.get(e)) ?? (await fetch(e)).arrayBuffer();
var bh = 8192;
function xh(e, t, n, r, i, a, o = !0) {
  let s = new Float32Array(n * r);
  for (let c = 0; c < r; c++) {
    let l = 0;
    for (let u = 0; u < n; u++)
      ((l += i ? e[t + u] | (e[t + n + u] << 8) : e[t + u]),
        (l = o ? (i ? (l << 16) >> 16 : (l << 24) >> 24) : l & 255),
        (s[u * r + c] = l / a));
    t += i ? n * 2 : n;
  }
  return s;
}
function Sh(e, t, n) {
  let r = new Uint16Array(n),
    i = 0;
  for (let a = 0; a < n; a++) {
    let o = e[t + a] | (e[t + n + a] << 8);
    ((r[a] = i - o), o || i++);
  }
  return r;
}
var Ch = {
  lid: [`#f6c3a8`, `#cf8f86`],
  iris: [`#b87242`, `#8a5038`],
  teeth: [`#fffdf6`, `#d9d0e0`],
  lock: [`#a36a48`, `#5f3d40`],
  jacket: [`#f9c55f`, `#c98350`],
  jacketDeep: [`#e8a94b`, `#b06f4a`],
  tee: [`#fffaf0`, `#c9c2dc`],
  navy: [`#6584b4`, `#45558c`],
  denim: [`#97b8de`, `#5f7db4`],
  denimLight: [`#c3d8ee`, `#86a0cb`],
  sneaker: [`#f4987f`, `#b8616c`],
  rubber: [`#fff8ea`, `#c9bccc`],
  stalk: [`#fff2dc`, `#d8b9b4`],
  gill: [`#fbe3c4`, `#c79a92`],
  cap: [`#f6957c`, `#b65f7c`],
  spot: [`#fffaf0`, `#d9c3d2`],
  bead: [`#33262c`, `#271d27`],
  glint: [`#ffffff`, `#f4f0ff`],
  blush: [`#f9ab98`, `#d98590`],
  mouth: [`#b25a50`, `#8c4450`],
  moss: [`#93b97c`, `#587f74`],
  mossLight: [`#bcd69c`, `#7c9f86`],
  rope: [`#e2c596`, `#a98476`],
  knit: [`#f8ca5c`, `#c98c56`],
  leather: [`#a56e48`, `#6b4642`],
  boot: [`#9a6546`, `#613f42`],
  sole: [`#f0dfc0`, `#b49a97`],
  wicker: [`#e2b26e`, `#a3754f`],
  wickerDark: [`#bd8a56`, `#7d5746`],
  bread: [`#ecae66`, `#b5744f`],
  crumb: [`#fbe4b2`, `#cfa181`],
  sprout: [`#93c966`, `#4f9163`],
  brass: [`#e8bc66`, `#a77a52`],
  glow: [`#fff0b4`, `#ffd98a`],
  fur: [`#f3a35c`, `#b86a50`],
  cream: [`#fff9ec`, `#cdbfd0`],
  inner: [`#f8bdb0`, `#c98590`],
  nose: [`#41302f`, `#322430`],
  tongue: [`#f99a9a`, `#cf6b80`],
  canvas: [`#8aa674`, `#55776b`],
  canvasDeep: [`#6d8b5f`, `#44665f`],
  roll: [`#f8ead0`, `#c4aba6`],
  stripe: [`#ee9f88`, `#b76d78`],
  tin: [`#c9d9e2`, `#7f96ac`],
  bandana: [`#7cc0cb`, `#4a839f`],
  pin: [`#fbb0c0`, `#cf7f9f`],
  pinB: [`#9bd0e4`, `#6295bd`],
  mochi: [`#fffaf6`, `#cfc6dc`],
  cushion: [`#978da4`, `#625a7a`],
  band: [`#f6a892`, `#bf7080`],
  skin: [`#ffe2ca`, `#e3a692`],
  hair: [`#86563f`, `#54373a`],
  hoodie: [`#aad8c0`, `#6ba09e`],
  hoodieDeep: [`#8dc2a9`, `#588c8e`],
  trousers: [`#9aa1d4`, `#6a6cab`],
  shoe: [`#f9b699`, `#c57d80`],
  beanie: [`#f0b4c2`, `#bd7c9c`],
  pom: [`#fff8f0`, `#cdc0d4`],
  wood: [`#b28159`, `#74514c`],
  woodTop: [`#efd2a0`, `#b5937f`],
  paper: [`#fffcf2`, `#d2c8d8`],
  cover: [`#f49a86`, `#b8606f`],
  wire: [`#84604c`, `#5c444a`],
};
var wh = new Set([`glow`]);
var Th = new Map();
async function Eh(e) {
  let t = new Response(await yh(e)).body.pipeThrough(new DecompressionStream(`gzip`)),
    n = new Uint8Array(await new Response(t).arrayBuffer()),
    r = 4 + new DataView(n.buffer).getUint32(0, !0),
    { joints: i, meshes: a } = JSON.parse(new TextDecoder().decode(n.subarray(4, r))),
    o = i.map(([e, , ...t]) => {
      let n = new Object3D();
      return ((n.name = e), n.position.set(...t), n);
    }),
    s = new Group();
  i.forEach(([, e], t) => (o[e] ?? s).add(o[t]));
  let c = r;
  for (let { joint: e, indices: t, spans: r } of a) {
    let i = r.reduce((e, [, t]) => e + t, 0),
      a = new BufferGeometry(),
      s = (e, t, r, o, s) => {
        (a.setAttribute(e, new BufferAttribute(xh(n, c, i, t, r, o, s), t)), (c += i * t * (r ? 2 : 1)));
      };
    (s(`position`, 3, !0, bh),
      s(`normal`, 3, !1, 127),
      s(`aOpen`, 1, !1, 255, !1),
      a.setIndex(new BufferAttribute(Sh(n, c, t), 1)),
      (c += t * 2));
    for (let e of [`aLit`, `aShade`]) a.setAttribute(e, new BufferAttribute(new Float32Array(i * 3), 3));
    (a.setAttribute(
      `aGlow`,
      new BufferAttribute(Float32Array.from(r.flatMap(([e, t]) => Array(t).fill(+!!wh.has(e)))), 1),
    ),
      Dh(a, r, Ch));
    let l = new Mesh(a, Gp);
    ((l.castShadow = !0), (l.frustumCulled = !1), (l.userData.spans = r), o[e].add(l));
  }
  return s;
}
function Dh(e, t, n) {
  let [r, i] = [e.getAttribute(`aLit`), e.getAttribute(`aShade`)],
    a = 0;
  for (let [e, o] of t) {
    if (n[e]) {
      let [t, s] = n[e].map((e) => new Color(e).toArray());
      for (let e = a; e < a + o; e++) (r.array.set(t, e * 3), i.array.set(s, e * 3));
    }
    a += o;
  }
  r.needsUpdate = i.needsUpdate = !0;
}
async function Oh(e) {
  Th.has(e) || Th.set(e, Eh(e));
  let t = (await Th.get(e)).clone(!0),
    n = {},
    r = [];
  t.traverse((e) => {
    e.isMesh ? r.push(e) : e.name && ((n[e.name] = e).userData.rest = e.position.clone());
  });
  let i = new Group();
  return (
    i.add(t),
    {
      root: i,
      joints: n,
      dye: (e) => {
        for (let t of r) {
          let { spans: n, own: r } = t.userData;
          if (n.some(([t]) => e[t])) {
            if (!r) {
              let e = new BufferGeometry().setIndex(t.geometry.index);
              for (let [n, r] of Object.entries(t.geometry.attributes))
                e.setAttribute(n, /^a(Lit|Shade)$/.test(n) ? r.clone() : r);
              ((t.geometry = e), (t.userData.own = !0));
            }
            Dh(t.geometry, n, e);
          }
        }
      },
    }
  );
}
function kh(e) {
  let [t, n, r, i, a] = [0, 0, 0, 0, 0];
  return ({ dt: o, t: s, move: c, vy: l, w: u, w2: d, tilt: f, speed: p, turn: m }) => {
    ((t = Bu(t, H(-l * 0.16, -0.07, 0.16), 16, o)),
      (e.Pack.rotation.x = 0.02 + t),
      (e.Pack.position.y = e.Pack.userData.rest.y + t * 0.08));
    let h = Math.min(o, 0.033);
    ((r += (-l * 9 - n * 190 - r * 11) * h),
      (n = H(n + r * h, -0.12, 0.12)),
      e.Hat.scale.set(1 - n * 0.45, 1 + n, 1 - n * 0.45),
      e.Hat.rotation.set(-n * 0.3 - 0.02 * c, 0, -d * 0.05 + Math.sin(s * 0.8) * 0.012),
      e.Sprout.rotation.set(
        -0.25 * c + n * 3 + Math.sin(s * 2.3) * 0.07,
        0,
        Math.sin(s * 1.7) * 0.1 - d * 0.2,
      ),
      (a += (-i * 60 - a * 2.6 + u * 9 + m * 0.8) * h),
      (i = H(i + a * h, -0.5, 0.5)),
      e.Lamp.rotation.set(
        -e.ArmR.rotation.x - e.ElbowR.rotation.x - f + i,
        0,
        -e.ArmR.rotation.z + Math.sin(s * 1.3) * 0.05 * (1 - c),
      ));
    for (let [n, r] of [
      [1, `RibbonL`],
      [-1, `RibbonR`],
    ]) {
      let i = Math.min(1, p / 3);
      e[r].rotation.set(
        -0.12 - 0.42 * i + t * 1.5 + Math.sin(s * (4 + 5 * c) + n) * (0.08 + 0.1 * c),
        0.16 * n + Math.sin(s * 3.1 + n * 2) * 0.14 - u * 0.2,
        Math.sin(s * 3.7 + n) * 0.08,
      );
    }
  };
}
var Ah = {
  model: `/assets/mushroom.bin`,
  size: 1.16,
  rig: mh(
    {
      hip: 0.255,
      thigh: 0.0885,
      shin: 0.099,
      sole: [
        [-0.075, -0.066],
        [0.135, -0.063],
      ],
      seat: 0.085,
    },
    { cadence: 1.32, waddle: 0.075, bounce: 0.045, arms: [1, 0.45], elbows: [0.85, 0.3], splay: 0.02 },
    kh,
  ),
  brush: { inner: 0.12, outer: 0.85, force: 0.72 },
  petals: { every: 0.2, amount: 1 },
};
var jh = {
  mochi: {
    model: `/assets/mochi.bin`,
    size: 0.75,
    turns: !0,
    rig(e) {
      let t = [ph(e.EyesBig), ph(e.EyesSmall, 1.3)],
        n = (Math.PI * 2 * 84) / 60 / 2;
      return (r, i, a) => {
        t.forEach((e) => e(r));
        let o = (e, t, r, o) => {
          let s = Math.sin(i * n + t),
            c = Math.max(0, Math.sin(i * 7.5 + t)) * a,
            l = r * s * (1 - 0.5 * a) + c * 0.1 - 0.05 * a * (1 - c);
          (e.scale.set(1 - l * 0.55, 1 + l, 1 - l * 0.55),
            (e.position.y = c * o),
            (e.rotation.z = Math.sin(i * n * 0.5 + t) * 0.055));
        };
        (o(e.Big, 0, 0.035, 0.07),
          o(e.Small, 0.6, 0.06, 0.16),
          e.Sprout.rotation.set(Math.sin(i * 2.1) * 0.12, 0, Math.sin(i * n + 0.2) * 0.25),
          e.Player.scale.setScalar(1 + 0.012 * Math.sin(i * n * 2)));
      };
    },
  },
  // Nấm đứng yên: thở nhẹ, ngó quanh, nón và mầm đung đưa; ai lại gần thì ngẩng lên vẫy tay.
  mushroom: {
    model: `/assets/mushroom.bin`,
    size: Ah.size,
    turns: !0,
    rig(e) {
      let t = ph(e.Eyes);
      return (n, r, i) => {
        t(n);
        let a = Math.sin(r * 1.6),
          o = Math.sin(r * 9) * 0.35;
        (e.Torso.rotation.set(0.015 * a - 0.05 * i, 0, Math.sin(r * 0.45) * 0.02),
          e.Head.rotation.set(
            Math.sin(r * 0.9) * 0.03 - 0.14 * i,
            Math.sin(r * 0.33) * 0.14 * (1 - i),
            Math.sin(r * 0.6) * 0.04 + Math.sin(r * 2.2) * 0.08 * i,
          ),
          e.Hat.rotation.set(Math.sin(r * 1.6 + 0.4) * 0.03, 0, Math.sin(r * 1.1) * 0.03),
          e.Sprout.rotation.set(Math.sin(r * 2.3) * 0.12, 0, Math.sin(r * 1.7) * 0.18),
          e.RibbonL.rotation.set(-0.12 + Math.sin(r * 2.1) * 0.08, 0, Math.sin(r * 1.3) * 0.06),
          e.RibbonR.rotation.set(-0.12 + Math.sin(r * 2.1 + 1) * 0.08, 0, Math.sin(r * 1.3 + 1) * 0.06),
          e.ArmL.rotation.set(0, 0, 0.12 + U(0, 2.5 + o * 0.3, i)),
          e.ElbowL.rotation.set(0, 0, U(0, 0.5 + o, i)),
          e.ArmR.rotation.set(-0.25 + a * 0.02, 0, -0.1),
          e.ElbowR.rotation.set(-0.6, 0, 0),
          e.Lamp.rotation.set(0.85 + Math.sin(r * 1.3) * 0.08, 0, 0.1 + Math.sin(r * 0.9) * 0.05));
      };
    },
  },
  reader: {
    model: `/assets/reader.bin`,
    size: 0.85,
    rig(e) {
      let t = ph(e.Eyes),
        n = 7.5,
        r = new Vector3(0, Math.cos(0.62), -Math.sin(0.62));
      return (i, a, o) => {
        t(i);
        let s = Math.sin(a * 1.5);
        (e.Body.scale.set(1 + 0.006 * s, 1 + 0.008 * s, 1 + 0.01 * s),
          (e.Body.rotation.z = Math.sin(a * 0.5) * 0.012));
        let c = (a * 0.45) % 1,
          l = (c < 0.85 ? c / 0.85 : 1 - (c - 0.85) / 0.15) - 0.5;
        e.Head.rotation.set(
          0.2 * (1 - o) - 0.06 * o + Math.sin(a * 5) * 0.05 * o,
          l * -0.14 * (1 - o),
          Math.sin(a * 0.37) * 0.05,
        );
        let u = zu(0, 0.9, a % n);
        (e.Page.quaternion.setFromAxisAngle(r, U(Math.PI - 0.34, 0.34, u)),
          (e.ArmR.rotation.x = -0.05 * Math.sin(Math.min(1, (a % n) / 0.9) * Math.PI)),
          (e.FootL.rotation.x = -0.16 * Math.max(0, Math.sin(a * 3.2))));
      };
    },
  },
};
