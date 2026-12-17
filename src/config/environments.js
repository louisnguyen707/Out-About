// Ánh sáng theo môi trường: mặt trời, bầu trời, sương cho từng cảnh (clear, morning, dusk…).
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var n = {
  sun: { direction: [-0.56, 0.72, -0.41], color: `#fff3d8`, intensity: 2.35 },
  ambient: { sky: `#dcecff`, ground: `#c9d3b0`, intensity: 2 },
  sky: {
    top: `#45a3dc`,
    middle: `#8bcfec`,
    haze: `#c9e7e8`,
    warm: `#c9e7e8`,
    glow: `#a09671`,
    clouds: `#ffffff`,
    cloudShade: `#bad5e9`,
    ridges: [`#a9d3e2`, `#9ccfcb`],
    disc: { direction: null, color: `#ffffff`, size: 0 },
    streaks: 0,
    stars: 0,
    shafts: 0,
  },
  fog: { near: 32, far: 290 },
  vista: { far: 900, mistLit: `#ffffff`, mistShade: `#cfe2ec` },
  tint: { sun: `#ffffff`, shade: `#ffffff` },
  wind: 1,
  rain: 0,
  fluff: 1,
  fauna: { birds: !0, butterflies: !0 },
};
var r = {
  clear: {},
  morning: {
    sun: { direction: [-0.6, 0.64, -0.36], color: `#ffe9c8`, intensity: 2.35 },
    ambient: { sky: `#e6e2ff`, ground: `#d8cdb8`, intensity: 2 },
    sky: {
      top: `#6eaee6`,
      middle: `#b4daf2`,
      haze: `#f9e0d2`,
      warm: `#ffdcc2`,
      glow: `#b08468`,
      clouds: `#fffaf2`,
      cloudShade: `#d6c6e4`,
      ridges: [`#c4bfe2`, `#b3cbd6`],
    },
    fog: { near: 40, far: 330, color: `#dbe6ea` },
    tint: { sun: `#fff4e4`, shade: `#f2ecff` },
  },
  sunset: {
    sun: { direction: [-0.8, 0.36, -0.47], color: `#ffc58a`, intensity: 2.5 },
    ambient: { sky: `#d9c6ea`, ground: `#c9a98f`, intensity: 1.7 },
    sky: {
      top: `#5f79b8`,
      middle: `#eeb7a0`,
      haze: `#f7cfa6`,
      warm: `#f7cfa6`,
      glow: `#ffb070`,
      clouds: `#ffd9c2`,
      cloudShade: `#d7b3c0`,
      ridges: [`#d9a9ac`, `#c79a98`],
    },
    fog: { near: 26, far: 250 },
    tint: { sun: `#ffd9b0`, shade: `#d8bde0` },
    wind: 0.7,
  },
  dusk: {
    sun: { direction: [-0.8, 0.3, -0.52], color: `#f7ac70`, intensity: 2.2 },
    ambient: { sky: `#8c9fd8`, ground: `#75708a`, intensity: 1.5 },
    sky: {
      top: `#1d3160`,
      middle: `#53699d`,
      haze: `#7886b0`,
      warm: `#f7ab68`,
      glow: `#2c1e18`,
      clouds: `#f3bd8e`,
      cloudShade: `#5d6d98`,
      ridges: [`#93a1c4`, `#8494ba`],
      disc: { direction: [-0.282, 0.078, -0.955], color: `#ffdca0`, size: 0.034 },
      streaks: 0.65,
      stars: 1,
      shafts: 0.62,
    },
    fog: { near: 70, far: 900, color: `#7a86ae` },
    vista: { far: 1700, mistLit: `#f0bd8c`, mistShade: `#5e70a0` },
    tint: { sun: `#f2b988`, shade: `#8393c4` },
    wind: 0.9,
    fauna: { butterflies: !1 },
  },
  rain: {
    sun: { color: `#dfe8ea`, intensity: 1.25 },
    ambient: { sky: `#c9d8e2`, ground: `#a9b8a6`, intensity: 1.9 },
    sky: {
      top: `#7f98a8`,
      middle: `#a6bac2`,
      haze: `#b9cacc`,
      warm: `#b9cacc`,
      glow: `#000000`,
      clouds: `#c3cfd6`,
      cloudShade: `#93a7b3`,
      ridges: [`#9db3ba`, `#8fa9a8`],
    },
    fog: { near: 18, far: 170 },
    vista: { far: 330, mistLit: `#c9d6d8`, mistShade: `#a3b6bf` },
    tint: { sun: `#b9c8c6`, shade: `#c3d0dc` },
    wind: 1.7,
    rain: 1,
    fluff: 0,
    fauna: { birds: !1, butterflies: !1 },
  },
};
var i = (e, t) => {
  let n = { ...e };
  for (let [r, a] of Object.entries(t))
    n[r] = a && typeof a == `object` && !Array.isArray(a) ? i(e[r], a) : a;
  return n;
};
var a = Object.fromEntries(Object.entries(r).map(([e, t]) => [e, i(n, t)]));
