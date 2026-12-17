// Điều khiển: bàn phím, chuột, cảm ứng; di chuyển người chơi và va chạm.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var yg = {
  KeyW: [0, 1],
  ArrowUp: [0, 1],
  KeyS: [0, -1],
  ArrowDown: [0, -1],
  KeyA: [-1, 0],
  ArrowLeft: [-1, 0],
  KeyD: [1, 0],
  ArrowRight: [1, 0],
};
var bg = 3.8;
var xg = 6;
var Sg = 1.3;
var Cg = 0.56;
var wg = 0.6;
var Tg = { speed: 3.3, seconds: 0.42 };
var Eg = 0.4;
var Dg = 32;
var Og = 4.4;
var kg = { dist: 10, pitch: 33 };
var Ag = [0, 0.3, 0.6, 0.9, 1.15, 1.35];
var jg = { dist: 3.9, sx: 0.31, sy: 0.7, fov: 40, lift: 0.3 };
var Mg = 55;
var Ng = 0.4;
var Pg = [
  [0.24, 0],
  [-0.24, 0],
  [0, 0.24],
  [0, -0.24],
];
function Fg({
  map: e,
  hero: t,
  companions: n,
  obstacles: r,
  blocks: i,
  canvas: a,
  stick: o,
  bow: s,
  fishing: c,
  ride: l,
  onMoveKey: u,
}) {
  let d = new Vector3(),
    f = new Vector3(),
    p = new Set(),
    m = document.getElementById(`ui`),
    h = !1;
  (addEventListener(`keydown`, (e) => {
    ((h = e.shiftKey && !e.target.matches?.(`input`)),
      !yg[e.code] || m.inert || e.target.matches?.(`input`) || (e.preventDefault(), u(), p.add(e.code)));
  }),
    addEventListener(`keyup`, (e) => {
      ((h = e.shiftKey), p.delete(e.code));
    }),
    addEventListener(`blur`, () => p.clear()));
  let g = e.view ?? { yaw: 0, pitch: 34, dist: 16 },
    _ = { ...g },
    v = { ...g },
    y = (e) => (_.dist = H(_.dist * e, 3.5, 30)),
    b = new Map(),
    x = () => {
      let [[e, t], [n, r]] = b.values();
      return Math.hypot(e - n, t - r) || 1;
    };
  s.turn = (e, t) => {
    if (s.drawing) {
      let n = s.mouse ? 0.11 : 0.16;
      ((_.yaw += e * n), (s.pitch = H(s.pitch + t * n * 0.88, -42, 46)));
    } else ((_.yaw += e * 0.29), (_.pitch = H(_.pitch + t * 0.23, -4, 69)));
  };
  let S = new PerspectiveCamera(),
    C = new Vector3(),
    w = (e) => {
      let [n, r] = [_.yaw, s.pitch],
        { aspect: i } = S,
        a = gg(jg.fov, i),
        o = a / 2,
        c = (Math.atan(Math.tan(o * MathUtils.DEG2RAD) * i) * 180) / Math.PI;
      d.copy(t.root.position).y += 0.7 + jg.lift;
      for (let t = 0; t < 24; t++) {
        if (
          (vg(S, d, { sx: _g(jg.sx, i), sy: jg.sy, fov: a, yaw: n, pitch: r, dist: jg.dist }),
          S.updateMatrixWorld(),
          C.copy(e).applyMatrix4(S.matrixWorldInverse),
          C.z > -0.5)
        )
          return;
        C.applyMatrix4(S.projectionMatrix);
        let { x: t, y: s } = C;
        if (Math.abs(t) + Math.abs(s) < 0.004) break;
        if (
          ((n += H(t, -1, 1) * c * 0.8),
          (r -= H(s, -1, 1) * o * 0.8),
          Math.abs(n - _.yaw) > Mg || r < -42 || r > 46)
        )
          return;
      }
      (Object.assign(_, { yaw: n }), (s.pitch = r));
    };
  s.onBegin = (e) => {
    if (((s.pitch = H(v.pitch * 0.12, -4, 7)), (E = Ng), !e)) return;
    let n = s.seek(e);
    Math.hypot(n.x - t.x, n.z - t.z) > 2.5 && w(n);
  };
  let T = 0,
    E = 0,
    D = 0,
    O = (e) => {
      ((T -= e),
        !s.target || T <= 0
          ? ((s.target = s.seek()), (D = s.target.distanceTo(f)), (T = 0.4))
          : s.along(D, s.target));
      let { x: n, y: r, z: i } = s.target,
        a = Math.hypot(n - t.x, i - t.z);
      return (
        (s.tilt = H(Math.atan2(r - t.root.position.y - 0.75, Math.max(a, 0.4)), -0.9, 0.9)),
        a > 0.5 ? Math.atan2(n - t.x, i - t.z) : t.yaw
      );
    };
  (a.addEventListener(`contextmenu`, (e) => e.preventDefault()),
    a.addEventListener(`pointerdown`, (e) => {
      (b.set(e.pointerId, [e.clientX, e.clientY]),
        a.setPointerCapture(e.pointerId),
        e.button === 2 && e.pointerType === `mouse` && s.begin(!0));
    }),
    a.addEventListener(`pointermove`, (e) => {
      let t = b.get(e.pointerId);
      if (!t) return;
      let n = [e.clientX, e.clientY];
      if (b.size > 1) {
        let t = x();
        (b.set(e.pointerId, n), y(t / x()));
      } else ((s.drawing && s.mouse) || s.turn(n[0] - t[0], n[1] - t[1]), b.set(e.pointerId, n));
    }));
  for (let e of [`pointerup`, `pointercancel`])
    a.addEventListener(e, (t) => {
      (b.delete(t.pointerId), t.pointerType === `mouse` && t.button === 2 && s.end(e === `pointerup`));
    });
  a.addEventListener(`wheel`, (e) => y(Math.exp(e.deltaY * 0.001)), { passive: !0 });
  let k = (e, n, a = t.ground ?? void 0, o = null) => {
      let s = l?.allows(e, n, a);
      if (s !== void 0) return !s;
      if (r.some((t) => (t.x - e) ** 2 + (t.z - n) ** 2 < (t.r + 0.25) ** 2)) return !0;
      let c = Bf(e, n);
      return c
        ? a < c.y - 0.5
          ? !c.open
          : !o && Pg.some(([t, r]) => !Bf(e + t, n + r) && (lp(e + t, n + r) || pp(e + t, n + r)))
        : !o && lp(e, n) && a > cp(e, n) + 0.3
          ? !0
          : pp(e, n) || vp(e, n, a) || i(e, n);
    },
    ee = 1,
    A = null,
    j = 0,
    te = (e, n) => {
      Bf(t.x, t.z)?.open &&
        lp(t.x + e * 0.9, t.z + n * 0.9) &&
        ((A = { dx: e, dz: n, left: Tg.seconds }), (j = 0));
    },
    ne = (e) => {
      if (A) {
        (Object.assign(t, {
          x: t.x + A.dx * Tg.speed * e,
          z: t.z + A.dz * Tg.speed * e,
          yaw: Math.atan2(A.dx, A.dz),
          speed: Tg.speed,
        }),
          (A.left -= e) < 0 && (A = null));
        return;
      }
      let n = o.x,
        r = o.y,
        i = Math.hypot(n, r),
        a = (n, r) => (t.yaw = Vu(t.yaw, n, r, e));
      s.drawing && a(O(e), 16);
      let l = i < 0.7 ? U(Sg, bg, i / 0.7) : U(bg, xg, (i - 0.7) / 0.3),
        u = c.active && !((i || p.size) && c.leave());
      !s.drawing && !u && (_.yaw += n * Dg * e);
      for (let e of p) ((n += yg[e][0]), (r += yg[e][1]));
      if (u || (!n && !r)) {
        t.speed = Bu(t.speed, 0, 12, e);
        return;
      }
      let d = Math.hypot(n, r),
        f = v.yaw * MathUtils.DEG2RAD,
        m = (n * Math.cos(f) + r * Math.sin(f)) / d,
        g = (n * Math.sin(f) - r * Math.cos(f)) / d,
        y = t.swimming ? Cg : U(1, wg, H(t.depth / t.draught, 0, 1));
      ((t.speed = Bu(t.speed, (s.drawing ? Sg : p.size ? (h ? xg : bg) : l) * y, t.swimming ? 3.5 : 8, e)),
        s.drawing || a(Math.atan2(m, g), t.swimming ? 5 : 11));
      let b = k(t.x, t.z);
      for (let n of Ag)
        for (let r of n ? [ee, -ee] : [0]) {
          let [i, a] = [Math.cos(n * r), Math.sin(n * r)],
            o = t.speed * e * i,
            [s, c] = [t.x + (m * i - g * a) * o, t.z + (g * i + m * a) * o];
          if (!b && k(s, c)) {
            if ((!n && t.speed > 4.3999999999999995 && te(m, g), A)) return;
          } else {
            (t.swimming && Bf(s, c) && (A = { dx: m, dz: g, left: 0.15 }),
              ([t.x, t.z] = [s, c]),
              r && (ee = r),
              (j = 0));
            return;
          }
        }
      ((t.speed = 0), !t.swimming && (j += e) > Eg && te(m, g));
    },
    re = new Vector3(),
    ie = !0,
    ae = 0,
    oe = null,
    se = 0;
  return {
    name: `explore`,
    view: _,
    logo: !1,
    enter(e = !1) {
      (Object.assign(_, g),
        Object.assign(v, g),
        (ie = !0),
        (A = null),
        (oe = e ? null : bp(t.x, t.z)),
        (se = 0));
    },
    update(e) {
      (ne(e),
        l?.settle(t),
        n.reduce(
          (t, n) => (
            l?.escort(n, t, e) ||
              n.followLeader(t, e, (e, t, r) => k(e, t, r, Bf(n.x, n.z)?.open ? n : null)),
            n
          ),
          t,
        ));
      let r = bp(t.x, t.z);
      ((se -= e), r && r !== oe && ((oe = r), (se = Og)));
    },
    frame(e, n, r) {
      ((ae = Bu(ae, +!!t.aiming, 9, r)),
        (E -= r),
        f.copy(e.position),
        S.aspect !== e.aspect && ((S.aspect = e.aspect), S.updateProjectionMatrix()));
      let i = qf(t.x, t.z),
        a = (i && !i.spec.open) || t.aboard,
        o = a
          ? { ..._, dist: Math.min(_.dist, kg.dist), pitch: Math.max(_.pitch, t.aboard ? 12 : kg.pitch) }
          : { ..._ },
        l = c.view;
      l && Object.assign(o, l.most ? { dist: Math.min(o.dist, l.most) } : l);
      for (let e of Object.keys(_)) v[e] = Bu(v[e], o[e], a || l || v.dist < _.dist - 0.1 ? 4 : 8, r);
      (t.aiming && (v.yaw = Bu(v.yaw, _.yaw, E > 0 ? 8 : 60, r)),
        ie && re.copy(n),
        (ie = !1),
        re.lerp(n, 1 - Math.exp(-(t.aboard ? 30 : 7 + 14 * ae) * r)));
      let u = (e, t) => U(e, t, ae);
      ((d.copy(re).y += jg.lift * ae),
        vg(e, d, {
          sx: u(0.5, _g(jg.sx, e.aspect)),
          sy: u(0.6, jg.sy),
          fov: gg(u(34, jg.fov), e.aspect),
          yaw: v.yaw,
          pitch: u(v.pitch, s.pitch),
          dist: u(v.dist, jg.dist),
        }));
    },
    get card() {
      return se > 0 ? oe : null;
    },
  };
}
