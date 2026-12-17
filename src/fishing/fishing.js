// Câu cá: tìm chỗ câu, quăng cần, cá cắn, giật, ghi sổ các loài đã gặp.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var x1 = [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.6, -1.6, 2.1, -2.1, 2.6, -2.6, Math.PI];
var S1 = [2.4, 7.5];
var C1 = 1.5;
var w1 = 3.8;
var T1 = `rong-choi-fish`;
function E1(e, t, n) {
  for (let r of v1) {
    let [i, a] = [e + Math.sin(n) * r, t + Math.cos(n) * r],
      o = cp(i, a);
    if (o - Lf(i, a) > y1 && !Vf(i, a)) return new Vector3(i, o, a);
  }
  return null;
}
function D1({ x: e, z: t, yaw: n, ground: r }) {
  for (let i of x1) {
    let a = E1(e, t, n + i);
    if (a && Math.abs((r ?? 0) - a.y) < b1) return n + i;
  }
  return null;
}
function O1({ hero: e, camera: t, shoal: n, ripples: r, ui: i, on: a }) {
  let o = null,
    s = 0,
    c = null,
    l = {};
  try {
    l = JSON.parse(localStorage.getItem(T1)) ?? {};
  } catch {}
  let u = (e, t) => Object.assign(e.fishing, { phase: t, t: 0 }),
    d = (e, t) =>
      (e.fishing = { phase: `cast`, t: 0, spot: E1(e.x, e.z, t), yaw: t, dip: 0, kind: void 0, size: 0 }),
    f = (e) => {
      e.fishing &&
        (n?.free(e),
        e.fishing.phase === `show` ? (e.fishing = null) : e.fishing.phase !== `stow` && u(e, `stow`));
    };
  function p(e, t) {
    let n = e.fishing,
      i = n.t;
    n.t += t;
    let o = (e) => i < e && n.t >= e;
    if (n.phase === `cast`)
      (o(bm[0] - 0.08) && a.sound(`cast`, e.root.position),
        o(bm[1]) &&
          n.spot &&
          (a.sound(`plop`, n.spot), r.ring(n.spot, 0.55), r.ring(n.spot, 0.8, 0.16), r.splash(n.spot, 0.4)),
        n.t > bm[1] + 0.25 && u(e, `wait`));
    else if (n.phase === `bite`) Math.floor(i / 0.28) !== Math.floor(n.t / 0.28) && r.ring(n.spot, 0.6);
    else if (n.phase === `pull`) {
      if (
        (n.t < xm[0] &&
          Math.floor(i / 0.14) !== Math.floor(n.t / 0.14) &&
          (r.ring(n.spot, 0.7), r.splash(n.spot, 0.35)),
        o(xm[0]))
      ) {
        (a.sound(`splash`, n.spot), r.splash(n.spot, 1.2));
        for (let [e, t] of [
          [0.9, 0],
          [1.3, 0.12],
          [1.6, 0.28],
        ])
          r.ring(n.spot, e, t);
      }
      n.t > xm[1] + 0.05 && u(e, `show`);
    } else if ((n.phase === `show` && n.t > w1) || (n.phase === `stow` && n.t > 0.32)) {
      e.fishing = null;
      return;
    }
    ((n.dip = Bu(n.dip, n.phase === `bite` || n.phase === `pull` ? 1 : n.nod > 0 ? 0.5 : 0, 22, t)),
      (n.nod = (n.nod ?? 0) - t));
  }
  let m = (t) => {
      let r = U(...S1, Math.random()) * (t ? 0.7 : 1);
      ((c = { at: r, nibbles: [r - 0.75, r - 1.7].filter((e) => e > 0.9 && Math.random() < 0.6) }),
        e.fishing.spot && n?.call(e, e.fishing.spot, r + (e.fishing.phase === `cast` ? bm[1] + 0.25 : 0)));
    },
    h = (t) => {
      (d(e, t), m(!Object.keys(l).length), i.caught(null));
    };
  function g() {
    let t = nm();
    (Object.assign(e.fishing, t), u(e, `pull`), n?.take(e), a.say(null), a.catch(t));
  }
  function _({ kind: t, size: n }) {
    let { id: r } = em[t],
      [o, s] = [!(r in l), n > (l[r] ?? 0)];
    l[r] = Math.max(n, l[r] ?? 0);
    try {
      localStorage.setItem(T1, JSON.stringify(l));
    } catch {}
    (a.sound(`catch`, e.root.position),
      i.caught({
        id: r,
        size: n,
        fresh: o,
        best: s && !o && n > 0,
        met: em.filter((e) => e.size && e.id in l).length,
      }));
  }
  i.onPress = () => {
    let t = e.fishing?.phase;
    !t || t === `stow`
      ? o !== null && h(o)
      : t === `bite`
        ? g()
        : t === `wait`
          ? f(e)
          : t === `show` && h(e.fishing.yaw);
  };
  function v(o) {
    let s = e.fishing;
    s.phase === `wait`
      ? s.t >= c.at
        ? (u(e, `bite`), a.sound(`bite`, s.spot), r.splash(s.spot, 0.7), a.say(`❗`))
        : c.nibbles.length &&
          s.t >= c.nibbles.at(-1) &&
          (c.nibbles.pop(), (s.nod = 0.16), n?.nibble(e), r.ring(s.spot, 0.4), a.sound(`dip`, s.spot))
      : s.phase === `bite` && s.t > C1 && (n?.free(e), a.say(null), a.say(i.words.missed), u(e, `wait`), m());
    let l = s.phase;
    (p(e, o),
      l === `pull` && e.fishing?.phase === `show` && _(s),
      l === `show` && !e.fishing && i.caught(null));
    let d = (s.phase === `pull` && s.t > xm[0] + 0.15) || s.phase === `show`;
    e.yaw = Vu(e.yaw, d ? Math.atan2(t.position.x - e.x, t.position.z - e.z) : s.yaw, d ? 9 : 13, o);
  }
  return {
    get active() {
      return !!e.fishing && e.fishing.phase !== `stow`;
    },
    get view() {
      let t = e.fishing;
      return !t || t.phase === `stow`
        ? null
        : t.phase === `show` || (t.phase === `pull` && t.t > xm[0] + 0.1)
          ? { dist: 4.4, pitch: 9 }
          : { most: 8.5 };
    },
    leave() {
      let t = e.fishing;
      return t
        ? t.phase === `pull` || (t.phase === `cast` && t.t < bm[1])
          ? !1
          : (t.phase === `show` && i.caught(null), f(e), !0)
        : !0;
    },
    update(t, r) {
      (!r && e.fishing && (n?.free(e), (e.fishing = null), i.caught(null)),
        e.fishing && v(t),
        (s -= t),
        s < 0 && ((s = 0.15), (o = r && !e.fishing ? D1(e) : null)));
      let a = e.fishing?.phase;
      i.offer(
        r
          ? a === `bite`
            ? `pull`
            : a === `wait`
              ? `reel`
              : a === `show` && e.fishing.t > 0.8
                ? `again`
                : !a && o !== null
                  ? `cast`
                  : null
          : null,
      );
    },
    follow(e, { on: t, biting: n }, i) {
      let a = e.fishing;
      if (
        (t
          ? e.resting || (a && a.phase !== `stow` && a.phase !== `show`) || d(e, e.yaw)
          : ((e.resting = !1),
            a && [`cast`, `wait`, `bite`].includes(a.phase)
              ? f(e)
              : a?.phase === `show` && e.speed > 0.6 && (e.fishing = null)),
        !e.fishing)
      )
        return;
      e.fishing.phase === `cast` &&
        e.fishing.t < bm[0] &&
        (e.fishing.spot = E1(e.x, e.z, e.yaw) ?? e.fishing.spot);
      let { phase: o } = e.fishing;
      if (
        (o === `wait` && n
          ? (u(e, `bite`), e.fishing.spot && r.splash(e.fishing.spot, 0.6))
          : o === `bite` && !n && u(e, `wait`),
        !e.fishing.spot && o !== `cast`)
      )
        return void (e.fishing = null);
      p(e, i);
    },
    told(e, { kind: t, size: n }) {
      if (!em[t]) return !1;
      if (!e.fishing?.spot) {
        let t = E1(e.x, e.z, e.yaw);
        if (!t) return !0;
        e.fishing = { spot: t, yaw: e.yaw, dip: 1 };
      }
      return (Object.assign(e.fishing, { kind: t, size: n }), u(e, `pull`), (e.resting = !0), !0);
    },
    gone(e) {
      (n?.free(e), (e.fishing = null), e.angler?.remove());
    },
  };
}
