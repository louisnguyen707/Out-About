// Bản đồ nhỏ và bản đồ lớn.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var K1 = 84;
var q1 = 50;
var J1 = `rgba(58, 44, 72, .55)`;
function Y1({ small: e, big: t, photo: n, map: r }) {
  let { chart: i, areas: a } = r,
    [o, s] = [e, t].map((e) => e.querySelector(`canvas`)),
    c = t.querySelector(`.names`);
  (Object.assign(n.style, { width: `${(i.size / i.width) * 100}%`, height: `${(i.size / i.depth) * 100}%` }),
    t.querySelector(`.ground`).append(n),
    t.querySelector(`.sheet`).style.setProperty(`--shape`, i.width / i.depth));
  let l = !1,
    u = 0,
    d = (n) => {
      ((l = n),
        t.classList.toggle(`on`, n),
        (t.inert = !n),
        e.setAttribute(`aria-expanded`, String(n)),
        (u = 0));
    };
  ((t.inert = !0),
    e.addEventListener(`click`, () => {
      (e.blur(), d(!l));
    }),
    t.addEventListener(`click`, () => d(!1)),
    addEventListener(`keydown`, (e) => {
      !e.repeat &&
        e.target === document.body &&
        document.body.classList.contains(`exploring`) &&
        (e.code === `KeyM` ? d(!l) : e.key === `Escape` && l && d(!1));
    }),
    a_(() => {
      (e.setAttribute(`aria-label`, r_.chart.open),
        t.querySelector(`button`).setAttribute(`aria-label`, r_.chart.close));
      let n = (e, t, n) => `${((e - t) / n + 0.5) * 100}%`;
      c.innerHTML = a
        .filter((e) => e.at)
        .map(
          ({ id: e, at: [t, r] }) =>
            `<span style="left:${n(t, i.x, i.width)};top:${n(r, i.z, i.depth)}">${G1(r_.places[e][0])}</span>`,
        )
        .join(``);
    }));
  let f = (e) => {
      let [t, n] = [e.clientWidth, e.clientHeight],
        r = Math.min(devicePixelRatio, 2),
        [i, a] = [t, n].map((e) => Math.round(e * r));
      (e.width !== i || e.height !== a) && Object.assign(e, { width: i, height: a });
      let o = e.getContext(`2d`);
      return (o.setTransform(r, 0, 0, r, 0, 0), o.clearRect(0, 0, t, n), [o, t, n]);
    },
    p = (e, t, n, r, i) => {
      (e.beginPath(),
        e.arc(t, n, r, 0, Math.PI * 2),
        (e.fillStyle = i),
        (e.strokeStyle = `#fff`),
        (e.lineWidth = r * 0.5),
        (e.shadowColor = J1),
        (e.shadowBlur = r * 0.9),
        e.stroke(),
        (e.shadowBlur = 0),
        e.fill());
    },
    m = (e, t, n, r, { yaw: i, colour: a }) => {
      let o = (performance.now() / 1600) % 1;
      (e.beginPath(),
        e.arc(t, n, r * (1.4 + o * 2.6), 0, Math.PI * 2),
        (e.fillStyle = `rgba(255, 244, 190, ${0.6 * (1 - o)})`),
        e.fill(),
        e.save(),
        e.translate(t, n),
        e.rotate(Math.PI - i),
        e.beginPath(),
        e.moveTo(0, -r * 2.15),
        e.lineTo(r * 0.95, -r * 0.75),
        e.lineTo(-r * 0.95, -r * 0.75),
        e.closePath(),
        (e.fillStyle = e.strokeStyle = `#fff`),
        (e.lineJoin = `round`),
        (e.lineWidth = r * 0.5),
        (e.shadowColor = J1),
        (e.shadowBlur = r),
        e.stroke(),
        e.fill(),
        e.restore(),
        p(e, t, n, r * 1.12, a));
    };
  function h(e, t) {
    let [r, a] = f(o);
    if (!a) return;
    let [s, c] = [a / 2, a / K1],
      l = (e, t) => s - (e - t + i.size / 2) * c;
    ((r.imageSmoothingQuality = `high`), r.drawImage(n, l(e.x, i.x), l(e.z, i.z), i.size * c, i.size * c));
    let u = Math.max(4.4, a * 0.036),
      d = s - u * 2.1;
    for (let n of t) {
      let [t, i] = [(n.x - e.x) * c, (n.z - e.z) * c],
        a = Math.hypot(t, i);
      (a > d && ([t, i] = [(t / a) * d, (i / a) * d]),
        (r.globalAlpha = n.away ? 0.55 : 1),
        p(r, s + t, s + i, a > d ? u * 0.78 : u, n.colour));
    }
    ((r.globalAlpha = 1), m(r, s, s, u, e));
  }
  function g(e, t) {
    let [n, r, a] = f(s);
    if (!r) return;
    let o = (e, t, n, r) => Math.min(r - 12, Math.max(12, ((e - t) / n + 0.5) * r)),
      c = Math.max(a, 460) / 100,
      l = c * 1.05;
    n.lineJoin = `round`;
    for (let s of [...t, { ...e, mine: !0 }]) {
      let [e, t] = [o(s.x, i.x, i.width, r), o(s.z, i.z, i.depth, a)];
      ((n.globalAlpha = s.away ? 0.55 : 1), s.mine ? m(n, e, t, l, s) : p(n, e, t, l, s.colour));
      let u = s.mine ? r_.chart.you : s.name;
      ((n.font = `800 ${Math.max(12, c * 1.9)}px 'Nunito', sans-serif`),
        (n.textAlign = `center`),
        (n.textBaseline = `middle`),
        (n.lineWidth = c * 0.62),
        (n.strokeStyle = `rgba(58, 44, 72, .72)`),
        (n.fillStyle = `#fff`));
      let d = n.measureText(u).width / 2 + 4,
        f = [Math.min(r - d, Math.max(d, e)), t + (t > a * 0.93 ? -1 : 1) * (l * 2.9 + c * 0.6)];
      (n.strokeText(u, ...f), n.fillText(u, ...f));
    }
    n.globalAlpha = 1;
  }
  return {
    update(e, t, n) {
      e - u < q1 || ((u = e), h(t, n), l && g(t, n));
    },
    close: () => l && d(!1),
  };
}
function X1(e) {
  let t = Object.assign(document.createElement(`canvas`), { id: `still`, width: 0 });
  e.after(t);
  let n = t.getContext(`2d`);
  return () => {
    (t.getAnimations().forEach((e) => e.cancel()),
      (t.width = e.width),
      (t.height = e.height),
      n.drawImage(e, 0, 0),
      (t.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1200, easing: `ease-in-out` }).onfinish = () =>
        (t.width = 0)));
  };
}
