// Giao diện trên màn hình: logo, tên địa điểm, lời thoại, các nút, chữ trên trang.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var Q1 = (e, t, n) => `<ellipse cx="${e}" rx="${t}" ry="${n}"/>`;
var $1 = (e, t, n, r = 0) =>
  Array.from({ length: e }, (i, a) => ({ at: `rotate(${r + (a * 360) / e})`, shape: t, fill: n }));
var e0 = `<path d="M0 12 C-17 -2 -14 -28 0 -44 C14 -28 17 -2 0 12Z"/>`;
var t0 = [0, 90, 180, 270]
  .map((e) => `<ellipse cx="8.5" rx="8.5" ry="7.5" transform="rotate(${e + 45})"/>`)
  .join(``);
var n0 = {
  daisy: { parts: $1(11, Q1(27, 18, 8.6), `#ffffff`), heart: [13, `#ffcf3f`] },
  butter: { parts: $1(5, Q1(22, 20, 17), `#ffd93b`), heart: [10, `#f59a23`] },
  cream: { parts: $1(5, Q1(22, 20, 16), `#fff6d6`), heart: [9, `#ffc64d`] },
  poppy: { parts: $1(4, Q1(20, 25, 24), `#f7a592`), heart: [9, `#8a5a52`] },
  blue: { parts: $1(5, Q1(22, 20, 17), `#86a8ff`), heart: [9, `#fff3b0`] },
  violet: { parts: $1(6, Q1(24, 20, 13), `#c6adff`), heart: [8, `#fff0a8`] },
  pink: { parts: $1(8, Q1(26, 19, 10.5), `#ffb3d7`), heart: [10, `#ffd84a`] },
  sunflower: {
    parts: [...$1(13, Q1(31, 16, 7.6), `#f7b531`, 14), ...$1(13, Q1(29, 16, 7.6), `#ffd350`)],
    heart: [19, `#8a5b36`],
  },
  hydrangea: {
    parts: [
      [0, 0],
      ...Array.from({ length: 7 }, (e, t) => [
        Math.cos((t / 7) * 6.283) * 25,
        Math.sin((t / 7) * 6.283) * 25,
      ]),
    ].map(([e, t], n) => ({
      at: `translate(${e.toFixed(1)} ${t.toFixed(1)}) rotate(${n * 23})`,
      shape: `${t0}<circle r="3" fill="#fffbe0"/>`,
      fill: [`#b9b4ff`, `#8fa6ff`, `#c9b0ff`, `#a3b8ff`][n % 4],
    })),
  },
  lotus: {
    parts: [
      [-74, `#ff9cc4`],
      [74, `#ff9cc4`],
      [-48, `#ffb4d3`],
      [48, `#ffb4d3`],
      [-23, `#ffcbe1`],
      [23, `#ffcbe1`],
      [0, `#ffe3ef`],
    ].map(([e, t]) => ({ at: `translate(0 18) rotate(${e})`, shape: e0, fill: t })),
  },
};
var r0 = (e) => n0[e].parts[0].fill;
function i0(e) {
  let { parts: t, heart: n } = n0[e],
    r = (e) =>
      t
        .map((t) => `<g transform="${t.at}"><g class="part ${e}" fill="${t.fill}">${t.shape}</g></g>`)
        .join(``);
  return `<svg class="blossom" viewBox="-50 -50 100 100">${r(`edge`)}${r(``)}${n ? `<g class="part heart"><circle r="${n[0]}" fill="${n[1]}"/></g>` : ``}</svg>`;
}
var a0 = `M0 0 C7 -13 24 -14 34 -2 C24 9 8 10 0 0Z`;
var o0 = [
  [0, 0.75, -24, 0],
  [1.2, -0.17, 7, 0.42],
  [0.93, 0.04, -3, 0.64],
  [1.04, -0.015, 1.5, 0.82],
  [1, 0, 0, 1],
];
var s0 = 58;
var c0 = matchMedia(`(prefers-reduced-motion: reduce)`);
var l0 = (e, t, n = ``) => {
  let r = document.createElement(e);
  return ((r.className = t), (r.innerHTML = n), r);
};
var u0 = (e, t) => e + Math.random() * (t - e);
var d0 = (e) => ({ tilt: [-5, 3, -2, 5, -3, 2, 4][e % 7], lift: [0.02, -0.04, 0.03, -0.02, 0.04][e % 5] });
var f0 = ({ tilt: e, lift: t }, n = 1, r = 0, i = 0) =>
  `translateY(${(t + r).toFixed(3)}em) rotate(${e + i}deg) scale(${n})`;
function p0(e, t) {
  let n = l0(`div`, t),
    r = 0;
  for (let t of e.normalize(`NFC`)) {
    let [e, i] = W1(t),
      a = l0(`span`, t === ` ` ? `gap` : `letter ${i}`);
    ((a.textContent = t === ` ` ? `\xA0` : e), t !== ` ` && (a.style.transform = f0(d0(r++))), n.append(a));
  }
  return n;
}
function m0(e, t) {
  let n = e * 100 + 70,
    r = n / 2,
    i = `M0 40 C${n * 0.1} 12 ${n * 0.17} 66 ${n * 0.27} 42 S${n * 0.41} 14 ${r - 34} 36 q18 14 22 -3 q1 -13 -11 -10`,
    a = l0(
      `div`,
      `vine`,
      `<svg viewBox="0 0 ${n} 80" style="width:${n / 100}em">${[1, -1].map((e) => `<g transform="translate(${r} 0) scale(${e} 1)"><path class="stem edge" d="${i}" pathLength="1"/><path class="stem" d="${i}" pathLength="1"/><g class="leaves"></g></g>`).join(``)}</svg>`,
    );
  for (let [e, t] of a.querySelectorAll(`.leaves`).entries()) {
    let n = t.previousElementSibling,
      r = n.getTotalLength();
    t.innerHTML = [0.16, 0.27, 0.39, 0.52, 0.65, 0.77]
      .map((t, i) => {
        let a = n.getPointAtLength(r * t),
          o = n.getPointAtLength(r * t + 2),
          s = (Math.atan2(o.y - a.y, o.x - a.x) * 180) / Math.PI,
          c = 0.62 + ((i * 7 + e * 3) % 5) * 0.07;
        return `<g transform="translate(${a.x} ${a.y}) rotate(${s + ((i + e) % 2 ? 48 : -48)}) scale(${c})"><path class="leaf" data-at="${t}" d="${a0}"/></g>`;
      })
      .join(``);
  }
  for (let [e, n, i, o] of [
    [0, 40, 0.92, 0],
    [0.5, 46, 0.46, 1],
    [-0.5, 46, 0.46, 2],
    [0.25, 26, 0.34, 2],
    [-0.25, 26, 0.34, 1],
    [0.8, 24, 0.56, 0],
    [-0.8, 24, 0.56, 0],
  ]) {
    let s = l0(`div`, `flower`, i0(t[o % t.length]));
    ((s.dataset.at = Math.abs(e)),
      (s.dataset.kind = t[o % t.length]),
      (s.style.cssText = `left:${(r + e * r) / 100}em;top:${n / 100}em;width:${i}em;height:${i}em`),
      a.append(s));
  }
  return a;
}
function h0(e, t, n, { from: r, distance: i, life: a, spread: o = 0 }) {
  for (let s = 0; s < t; s++) {
    let [t, c] = r(s),
      l = l0(`i`, `petal`),
      u = u0(0.1, 0.2),
      d = u0(0, o),
      [f, p] = [u0(...i), u0(-0.9, 0.5)],
      m = u0(260, 720) * (Math.random() < 0.5 ? -1 : 1);
    ((l.style.cssText = `left:${t}em;top:${c}em;width:${u}em;height:${u * 0.72}em;background:${n[s % n.length]}`),
      e.append(l));
    let h = (e, t, n) => ({
      transform: `translate(${f * e}em, ${p * e + t}em) rotate(${m * e}deg) rotateX(${m * 1.4 * e}deg)`,
      opacity: n,
      offset: e,
    });
    l.animate([h(0, 0, 0), h(0.12, -0.06, 1), h(0.45, -0.28, 1), h(0.8, 0.12, 0.9), h(1, 0.3, 0)], {
      duration: u0(...a),
      delay: d,
      easing: `cubic-bezier(.3,.1,.6,1)`,
      fill: `both`,
    }).onfinish = () => l.remove();
  }
}
function g0(e, t) {
  let n = e.offsetWidth / parseFloat(getComputedStyle(e).fontSize);
  h0(e, 16, t, {
    from: () => [u0(-3.5, n * 0.35), u0(0.1, 1.9)],
    distance: [n * 0.6, n + 3],
    life: [1300, 2300],
    spread: 700,
  });
  for (let t of e.querySelectorAll(`.row`))
    t.querySelectorAll(`.letter`).forEach((e, t) => {
      let n = d0(t),
        r = 160 + t * s0;
      (e.animate(
        o0.map(([e, t, r, i]) => ({
          transform: f0(n, e, t, r),
          opacity: +!!i,
          offset: i,
          easing: `cubic-bezier(.35,.1,.4,1)`,
        })),
        { duration: 820, delay: r, fill: `backwards` },
      ),
        e.animate(
          [
            { transform: f0(n) },
            { transform: f0(n, 1, -0.045, 2.5) },
            { transform: f0(n) },
            { transform: f0(n, 1, 0.02, -1.5) },
            { transform: f0(n) },
          ],
          { duration: 2600, delay: r + 820, iterations: 1 / 0, easing: `ease-in-out` },
        ));
    });
  for (let t of e.querySelectorAll(`.stem`))
    t.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
      duration: 1050,
      delay: 420,
      easing: `cubic-bezier(.4,0,.2,1)`,
      fill: `backwards`,
    });
  let r = (e) => [
    { transform: `scale(0) rotate(${e}deg)` },
    { transform: `scale(1.22) rotate(0deg)`, offset: 0.6 },
    { transform: `scale(1) rotate(0deg)` },
  ];
  for (let t of e.querySelectorAll(`.leaf`))
    t.animate(r(-50), {
      duration: 460,
      delay: 520 + t.dataset.at * 820,
      easing: `ease-out`,
      fill: `backwards`,
    });
  for (let t of e.querySelectorAll(`.flower`)) {
    let e = 520 + t.dataset.at * 760;
    if (
      (t.animate([{ rotate: `-70deg` }, { rotate: `0deg` }], {
        duration: 1100,
        delay: e,
        easing: `cubic-bezier(.2,.8,.3,1)`,
        fill: `backwards`,
      }),
      t.animate(
        [{ rotate: `0deg` }, { rotate: `9deg` }, { rotate: `0deg` }, { rotate: `-7deg` }, { rotate: `0deg` }],
        { duration: 3400, delay: e + 1100, iterations: 1 / 0, easing: `ease-in-out` },
      ),
      t.dataset.at > 0)
    )
      t.animate([{ scale: 0 }, { scale: 1.2, offset: 0.6 }, { scale: 1 }], {
        duration: 520,
        delay: e,
        easing: `ease-out`,
        fill: `backwards`,
      });
    else
      for (let n of [`.part.edge`, `.part:not(.edge):not(.heart)`, `.heart`])
        t.querySelectorAll(n).forEach((t, i) =>
          t.animate(r(0), {
            duration: 480,
            delay: e + i * 36 + (n === `.heart` ? 240 : 0),
            easing: `ease-out`,
            fill: `backwards`,
          }),
        );
  }
  e.querySelector(`.sub`).animate([{ opacity: 0 }, {}], {
    duration: 700,
    delay: 950,
    easing: `ease-out`,
    fill: `backwards`,
  });
}
async function _0(e) {
  let t = [],
    n = (e, n, r) =>
      t.push(e.animate(n, { easing: `cubic-bezier(.5,0,.8,.5)`, fill: `forwards`, ...r }).finished);
  for (let t of e.querySelectorAll(`.row`))
    t.querySelectorAll(`.letter`).forEach((e, t) =>
      n(
        e,
        [
          {
            transform: `translate(${1.1 + (t % 3) * 0.3}em, ${-0.5 - (t % 4) * 0.16}em) rotate(${28 + (t % 5) * 9}deg) scale(.5)`,
            opacity: 0,
          },
        ],
        { duration: 560, delay: t * 26 },
      ),
    );
  for (let t of e.querySelectorAll(`.flower`)) {
    let { left: e, top: r } = t.style,
      [i, a] = [parseFloat(e), parseFloat(r)];
    (h0(t.parentElement, 6, [r0(t.dataset.kind)], {
      from: () => [i + u0(-0.15, 0.15), a + u0(-0.15, 0.15)],
      distance: [1.2, 3.4],
      life: [750, 1300],
      spread: 200,
    }),
      n(t, [{ scale: 0, opacity: 0 }], { duration: 260, delay: u0(0, 180) }));
  }
  for (let t of e.querySelectorAll(`.vine > svg, .sub`))
    n(t, [{ opacity: 0, transform: `translateX(.5em)` }], { duration: 420 });
  (await Promise.all(t), await new Promise((e) => setTimeout(e, 900)));
}
function v0(e) {
  let t = null,
    n = async () => {
      let e = t;
      ((t = null),
        e &&
          (c0.matches
            ? await e.animate([{ opacity: 0 }], { duration: 300, fill: `forwards` }).finished
            : await _0(e),
          e.remove()));
    },
    r = ({ id: n, bloom: r }) => {
      let [i, a] = r_.places[n],
        o = l0(`div`, `place`);
      o.style.setProperty(`--shade`, r.shade);
      let s = l0(`p`, `spoken`);
      s.textContent = `${i}. ${a}`;
      let c = l0(`div`, `name`);
      c.append(p0(i, `row shade`), p0(i, `row`));
      let l = l0(`div`, `sub`);
      ((l.textContent = a), o.append(s, c, l));
      for (let e of [c, l]) e.ariaHidden = `true`;
      e.append(o);
      let u = m0(c.offsetWidth / parseFloat(getComputedStyle(o).fontSize), r.flowers);
      ((u.ariaHidden = `true`),
        c.after(u),
        (t = o),
        c0.matches
          ? o.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 })
          : g0(o, r.flowers.map(r0)));
    };
  return (e) => {
    (n(), e && r(e));
  };
}
var y0 = (e) => document.getElementById(e);
var b0 = 12;
var x0 = (e, [t, n = t]) => {
  let r = y0(e);
  ((r.querySelector(`span`).textContent = t), (r.dataset.short = n), r.setAttribute(`aria-label`, t));
};
function S0({ page: e, logo: t, tagline: n }) {
  for (let t of document.querySelectorAll(`[data-text]`)) t.textContent = e[t.dataset.text];
  for (let t of document.querySelectorAll(`[data-words]`))
    for (let n of t.dataset.words.split(` `)) {
      let [r, i] = n.split(`:`);
      t.setAttribute(r, e[i]);
    }
  (y0(`logo`)
    .querySelectorAll(`.logo-title > span`)
    .forEach((e, n) => (e.innerHTML = G1(t[n]))),
    (y0(`logo`).querySelector(`.logo-sub`).textContent = n));
}
function C0({ music: e, onToggleMode: t }) {
  let n = v0(y0(`place`)),
    r = { card: null },
    i = (e, t) => r[e] !== t && ((r[e] = t), !0),
    a = (e, t) =>
      y0(e).addEventListener(`click`, (e) => {
        (e.currentTarget.blur(), t());
      }),
    o = !1,
    s = () => {
      (x0(`musicBtn`, e.on ? r_.buttons.musicOff : r_.buttons.musicOn),
        y0(`musicBtn`).classList.toggle(`off`, !e.on),
        y0(`musicBtn`).classList.toggle(`ask`, !e.on && !o));
    };
  a(`modeBtn`, t);
  let c = Object.keys(df),
    l = c[(c.indexOf(pf) + 1) % c.length];
  (a(`mapBtn`, () => {
    globalThis.splash?.again(r_.going(r_.maps[l]));
    let e = new URLSearchParams(location.search);
    for (let t of [`t`, `env`]) e.delete(t);
    (e.set(`map`, l), setTimeout(() => location.assign(`?${e}`), 450));
  }),
    a(`musicBtn`, () => {
      ((o = e.on), e.on ? e.stop() : e.play(), s());
    }));
  let u = [`pointerdown`, `pointerup`, `keydown`],
    d = (t) => {
      if (t.type !== `pointerdown` || t.pointerType === `mouse`) {
        for (let e of u) removeEventListener(e, d, !0);
        y0(`musicBtn`).contains(t.target) || (e.play(), s());
      }
    };
  for (let e of u) addEventListener(e, d, !0);
  let f = () => x0(`modeBtn`, r.mode === `explore` ? r_.buttons.watch : r_.buttons.play);
  a_(() => {
    (S0(r_),
      x0(`mapBtn`, r_.buttons.goTo(r_.maps[l])),
      x0(`chatBtn`, r_.buttons.chat),
      x0(`bowBtn`, r_.buttons.bow),
      s(),
      f());
  });
  let p = 0,
    m = (e) => {
      clearTimeout(p);
      let { keys: t, touch: n, water: r, waterTouch: i } = r_.hints;
      ((y0(`hint`).innerHTML = [g_.on ? n : t, yf.length && (g_.on ? i : r)].filter(Boolean).join(`<br>`)),
        y0(`hint`).classList.toggle(`on`, e),
        e && g_.on && (p = setTimeout(() => y0(`hint`).classList.remove(`on`), b0 * 1e3)));
    };
  return {
    update({ name: e, logo: t, card: r }) {
      (i(`mode`, e) && (f(), m(e === `explore`), e === `explore` && globalThis.splash?.leave()),
        i(`logo`, t) && y0(`logo`).classList.toggle(`on`, t),
        i(`card`, r ?? null) && n(r));
    },
  };
}
var w0 = 44;
