// Quản lý mọi người trong thế giới: người chơi, bạn bè, lời nói, đổi tên, đổi áo.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var Q_ = class {
  shots = new H_();
  actor = null;
  pet = null;
  size = 0;
  leaving = !1;
  head = new Vector3();
  constructor(e, t) {
    ((this.peer = e), (this.label = t), t.set({ ...e, tint: e_[e.look].jacket[0] }));
  }
  wear(e) {
    (this.actor?.dye(e_[e]), this.actor?.archer?.colour(e_[e].jacket));
  }
};
function $_({ map: e, scene: t, camera: n, hero: r, music: i, ride: a, hides: o, on: s }) {
  let c = new Map(),
    l = w_(U_(`speech`)),
    u = l.person(),
    d = new Sphere(new Vector3(), 1.7),
    f = new Frustum(),
    p = new Matrix4(),
    m = new Vector3(),
    h = !1,
    g = 0,
    _ = 0,
    v = ``,
    y = j_(e, {
      enter: () => {
        ((v = ``), T());
      },
      lost: T,
      old() {
        sessionStorage.getItem(`renewed`) || (sessionStorage.setItem(`renewed`, `1`), location.reload());
      },
      async join(e) {
        if ((T(), e.mine)) return;
        let n = new Q_(e, l.person());
        (c.set(e, n), (v = ``));
        let r = [...c.values()].filter((e) => e.wantsPet).length < J_;
        n.wantsPet = r;
        let [i, a] = await Promise.all([Gh(`child`), r ? Gh(`corgi`) : null]);
        if (!n.leaving) {
          (Object.assign(n, { actor: i, pet: a }), n.wear(e.look));
          for (let e of [i, a]) e && (e.root.visible = !1);
          (t.add(i.root), a && t.add(a.root));
        }
      },
      leave(e) {
        T();
        let t = c.get(e);
        t && ((t.leaving = !0), t.label.remove(), (!t.actor || t.size < 0.01) && x(t));
      },
      change(e, t) {
        if (e.mine) return;
        let n = c.get(e);
        (n.label.set({ ...e, tint: e_[e.look].jacket[0] }), n.wear(e.look), t && n.shots.clear());
      },
      state: (e, t) => c.get(e)?.shots.push(t, performance.now()),
      shoot: (e, t) => c.has(e) && s.shoot(b(e, c.get(e).actor), t),
      stick: (e, t) => c.has(e) && s.stick(b(e, c.get(e).actor), t),
      land(e, t) {
        let n = c.get(e);
        if (!n?.placed || !s.land(n.actor, t)) return;
        let { names: r, shout: i } = r_.fishing;
        setTimeout(() => n.label.say(i(r[em[t.kind].id], t.size)), 1300);
      },
      say(e, t) {
        let r = c.get(e);
        r && (r.label.say(t), i.pop(1 / (1 + n.position.distanceTo(r.head) / 14)));
      },
    }),
    b = ({ id: e, look: t }, n) => ({ seat: e, look: t, actor: n }),
    x = (e) => {
      (c.delete(e.peer), e.actor && s.gone(e.actor));
      for (let t of [e.actor, e.pet]) t?.root.removeFromParent();
    },
    S = ({ look: e, name: t }) => {
      (r.dye(e_[e]),
        r.archer?.colour(e_[e].jacket),
        u.set({ name: ``, tint: e_[e].jacket[0] }),
        (U_(`meName`).textContent = t));
    },
    C = y_({
      card: U_(`nameCard`),
      onLook: (e) => S({ ...C.me, look: e }),
      onDone(e) {
        (S(e), w.allow(h), y.online ? y.dress(e) : h && y.join(e));
      },
    }),
    w = p_({
      form: U_(`chat`),
      button: U_(`chatBtn`),
      onSay(e) {
        (y.say(e), u.say(e), i.pop(0.8));
      },
    });
  U_(`me`).addEventListener(`click`, () => C.open());
  function T() {
    let e = y.peers.size;
    U_(`crowd`).textContent = y.online ? (e > 1 ? r_.crowd.many(e) : r_.crowd.alone) : r_.crowd.offline;
  }
  (w.allow(!1), a_(T));
  function E(e) {
    if (((g += e), (_ += e), !y.company)) return;
    let t = [...c.values()].some(
      (e) => !e.peer.away && (!e.actor || Math.hypot(e.actor.x - r.x, e.actor.z - r.z) < W_),
    );
    if (g < (t ? G_ : K_)) return;
    g = 0;
    let n = r.fishing?.phase,
      i =
        +!!r.aiming |
        (r.aboard ? 2 : 0) |
        ([`cast`, `wait`, `bite`].includes(n) ? 4 : 0) |
        (n === `bite` ? 8 : 0),
      [o, s, l] = r.aboard ? [r.berth[0], r.berth[1], r.yaw - a.heading] : [r.x, r.z, r.yaw],
      u = {
        time: Math.round(performance.now()),
        doing: i,
        x: o,
        z: s,
        yaw: l,
        speed: r.speed,
        up: (r.ground ?? 0) - Lf(r.x, r.z),
      },
      d = [u.x.toFixed(2), u.z.toFixed(2), u.yaw.toFixed(2), u.speed.toFixed(1), u.doing].join();
    (d === v && _ < q_) || ((v = d), (_ = 0), y.move(u));
  }
  function D(e, t, r) {
    let { actor: i, pet: c, shots: l } = e;
    if (!i) return;
    let u = !e.placed;
    if (!l.empty) {
      let n = l.sample(performance.now(), t * 1e3),
        { speed: o, up: d, doing: f } = n,
        p = !!(f & 2 && a),
        [m, h] = p ? a.world(n.x, n.z) : [n.x, n.z],
        g = n.yaw + (p ? a.heading : 0),
        _ = u || Math.hypot(m - i.x, h - i.z) > 4,
        v = !!(f & 1);
      (Object.assign(i, {
        x: m,
        z: h,
        yaw: g,
        speed: o,
        aiming: v,
        draw: v ? Math.min(1, i.draw + t / 0.7) : 0,
        tilt: v ? i.tilt : 0,
      }),
        Object.assign(i, { aboard: p, berth: p ? [n.x, n.z, a.heading] : null }),
        p && (i.trail = []),
        s.fish(i, { on: !!(f & 4), biting: !!(f & 8) }, t));
      let y = p ? a.floor : Lf(m, h) + d;
      ((i.ground === null || Math.abs(i.ground - y) > 0.7) && (i.ground = y),
        _ &&
          c &&
          Object.assign(c, { x: m - Math.sin(g) * 1.4, z: h - Math.cos(g) * 1.4, yaw: g, ground: i.ground }),
        (e.placed = !0),
        i.update(t, r, _));
    }
    if (!e.placed) return;
    if (((e.size = Bu(e.size, +!e.leaving, e.leaving ? 12 : 7, t)), e.leaving && e.size < 0.02)) return x(e);
    d.center.set(i.x, i.root.position.y + 0.8, i.z);
    let p = n.position.distanceTo(d.center),
      m = o(i),
      h = !m && (p < 14 || (p < 150 && f.intersectsSphere(d)));
    if (((i.root.visible = h), e.shady !== p < X_)) {
      e.shady = p < X_;
      for (let t of [i, c]) t?.root.traverse((t) => (t.castShadow = e.shady));
    }
    (i.root.scale.setScalar(i.size * e.size),
      c &&
        (a?.carry(c),
        a?.escort(c, i, t) || c.followLeader(i, t, (e, t, n) => !(a?.allows(e, t, n) ?? yp(e, t, n))),
        c.update(t, r, u),
        (c.root.visible = h || (!o(c) && n.position.distanceTo(c.root.position) < 14)),
        c.root.scale.setScalar(c.size * e.size)),
      e.leaving ||
        (e.label.hide(m), (e.head.copy(i.root.position).y += Y_ * e.size), e.label.follow(n, e.head)));
  }
  return {
    get walkers() {
      return [...c.values()]
        .filter((e) => e.placed && Math.hypot(e.actor.x - r.x, e.actor.z - r.z) < Z_)
        .flatMap((e) => [e.actor, e.pet].filter(Boolean));
    },
    get bodies() {
      return [
        b({ id: y.me, look: C.me.look }, r),
        ...[...c.values()].filter((e) => e.placed && !e.leaving).map((e) => b(e.peer, e.actor)),
      ];
    },
    shoot: y.shoot,
    stick: y.stick,
    land: y.land,
    mutter: (e) => (e ? u.say(e) : u.hush()),
    get everyone() {
      return [...c.values()].filter((e) => e.placed).map((e) => e.actor);
    },
    get people() {
      return [...c.values()]
        .filter((e) => e.placed && !e.leaving)
        .map(({ actor: { x: e, z: t, yaw: n }, peer: r }) => ({
          x: e,
          z: t,
          yaw: n,
          name: r.name,
          colour: e_[r.look].jacket[0],
          away: r.away,
        }));
    },
    get colour() {
      return e_[C.me.look].jacket[0];
    },
    clock: y.now,
    explore(e) {
      e !== h &&
        ((h = e),
        document.body.classList.toggle(`exploring`, e),
        e ? (C.known ? (S(C.me), w.allow(!0), y.join(C.me)) : C.open()) : (w.allow(!1), y.leave()));
    },
    update(e, t) {
      (h && E(e), p.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), f.setFromProjectionMatrix(p));
      for (let n of [...c.values()]) D(n, e, t);
      u.follow(n, m.copy(r.root.position).setY(r.root.position.y + Y_));
    },
  };
}
var e1 = [13, 36];
var t1 = 7;
var n1 = 120;
var r1 = 60;
var i1 = 25;
var a1 = 0.5;
var o1 = 90;
var s1 = 7;
var c1 = 0.09;
var l1 = 0.6;
