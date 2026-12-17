// Lắp ráp game: tạo thế giới, nhân vật, giao diện, mạng và chạy vòng lặp.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

async function B3({ canvas: e, quality: t, environment: n, step: r }) {
  let i = fg(e, t, K.far),
    { scene: o, camera: s, renderer: c, post: l } = i,
    u = e2(o, t.shadowMap);
  await r(0.15, `trees`);
  let d = new m2(),
    f = Ny(d);
  y2(d, K);
  let p = M4(K);
  await r(0.4, `grass`);
  let m = Ky(K),
    h = [
      Zy({
        name: `grass`,
        density: t.nearGrass,
        fade: [18.7, 25.5],
        cell: 6.4,
        bladeW: 0.047,
        bladeH: 0.44,
        tuft: 0.46,
        levels: 5,
        seed: 1,
      }),
      q4({ density: t.sprigs, fade: [19.8, 25.5], cell: 12.8 }),
    ],
    g = Zy({
      name: `farGrass`,
      density: t.farGrass,
      fade: [46, 62.7],
      cell: 14,
      bladeW: 0.12,
      bladeH: 0.46,
      tuft: 0.95,
      levels: 3,
      seed: 2,
    });
  await r(0.6, `kites`);
  let _ = z4(),
    v = P4(),
    y = P0(K),
    b = n2(m.all),
    x = I3();
  for (let e of [y.group, b.mesh, v.mesh]) e.traverse((e) => e.layers.set(1));
  let S = d.build();
  o.add(
    f.group,
    p.group,
    S,
    ...h.map((e) => e.group),
    g.group,
    m.group,
    X4(),
    _.group,
    y.group,
    b.mesh,
    v.mesh,
  );
  for (let e of yf) o.add(z3(e, e === K.lake ? t.reflection : t.reflection / 2));
  (K.land && o.add(s3(K.land)),
    K.clouds && o.add(h3(K.giants), N3(K.giants)),
    K.stream && o.add(y3(K.stream)));
  let [C, ...w] = await Promise.all([K.hero, ...K.companions].map(Gh)),
    T = [C, ...w],
    E = await Promise.all((K.residents ?? []).map(Kh));
  o.add(...T.map((e) => e.root), ...E.map((e) => e.root));
  let D = ig(),
    O = Zg({ map: K, hero: C, companions: w }),
    k = null,
    ee = () => pe.bodies[0],
    A = H1({
      button: document.getElementById(`bowBtn`),
      sight: document.getElementById(`sight`),
      surface: e,
      onShoot: (e) => k.shoot(ee(), A.seek(), e),
    });
  ((A.along = (e, t) => k.along([0, 0], e, t)),
    (A.seek = (e) => k.mark(C, e ?? [0, 0], e ? 0.5 : s.position.distanceTo(C.root.position) * 0.85)));
  let j = p.train ? F1(p.train) : null,
    te = (e) => 1 / (1 + s.position.distanceTo(e) / 12),
    ne = L4(o),
    re = L1({ ripples: ne, sound: (e, t) => D.sound(e, te(t)) }),
    ie = O1({
      hero: C,
      camera: s,
      shoal: p.shoal,
      ripples: ne,
      ui: Z1({ button: document.getElementById(`fishBtn`), card: document.getElementById(`catch`) }),
      on: { sound: (e, t) => D.sound(e, te(t)), catch: (e) => pe.land(e), say: (e) => pe.mutter(e) },
    }),
    ae = Fg({
      map: K,
      hero: C,
      companions: w,
      bow: A,
      fishing: ie,
      ride: j,
      blocks: (e, t) => p.train?.blocks(e, t) ?? !1,
      obstacles: [...d.stems, ...p.solids, ...E.map(({ x: e, z: t, size: n }) => ({ x: e, z: t, r: n }))],
      canvas: e,
      stick: E0(document.getElementById(`stick`)),
      onMoveKey: () => oe === O && ue(ae),
    }),
    oe = O,
    se = X1(e),
    ce = null,
    le = !1,
    ue = (e, ...t) => {
      for (let e of T) Object.assign(e, { seated: !1, aboard: !1 });
      ((oe = e), (le ||= oe === ae), oe.enter(...t));
    },
    de = () => {
      (O.enter(), O.update(0));
      for (let e of T) Object.assign(e, { speed: 0, seated: !1 });
      for (let e = 0; e < 12; e++) {
        let [e, t] = [Math.random() * Math.PI * 2, 0.5 + Math.random() * 2.5],
          [n, r] = [C.x + Math.cos(e) * t, C.z + Math.sin(e) * t];
        if (yp(n, r) && !lp(n, r)) {
          for (let e of w) Object.assign(e, { x: e.x + n - C.x, z: e.z + r - C.z });
          Object.assign(C, { x: n, z: r });
          break;
        }
      }
      ue(ae, !0);
    },
    fe = C0({ music: D, onToggleMode: () => (ce = oe === O ? de : () => ue(O)) }),
    pe = $_({
      map: pf,
      scene: o,
      camera: s,
      hero: C,
      music: D,
      ride: j,
      hides: f.hides,
      on: {
        shoot: (e, t) => k.seen(e, t),
        stick: (e, t) => k.told(e, t),
        gone: (e) => (k.gone(e), ie.gone(e)),
        fish: ie.follow,
        land: ie.told,
      },
    }),
    // NPC nói chuyện khi người chơi lại gần (characters/talk.js)
    talk = residentTalk({
      residents: E,
      specs: K.residents ?? [],
      hero: C,
      camera: s,
      music: D,
      speech: w_(document.getElementById(`speech`)),
    }),
    me = S.children.filter((e) => e.name === `trunks`),
    he = p.group.children.filter((e) => !p.airborne.includes(e));
  ((k = _1({
    scene: o,
    camera: s,
    solid: [f.group, ...he, ...me, ...o.children.filter((e) => e.name === `cliff`)],
    people: () => pe.bodies,
    send: pe,
    onSound: (e, t) => D.sound(e, te(t)),
  })),
    p.train && (p.train.clock = pe.clock));
  let ge = null,
    _e = new Vector3(),
    ve = new Vector3(),
    ye = new Vector3(),
    M = 0,
    be = 0,
    xe = !0,
    Se = {
      stage: i,
      scene: o,
      map: K,
      actors: T,
      film: O,
      explore: ae,
      music: D,
      foliage: d,
      company: pe,
      archery: k,
      fishing: ie,
      train: p.train,
      get mode() {
        return oe;
      },
      play: ue,
      setEnvironment(e) {
        let t = a[e];
        for (let e of [u, y, v]) e.apply(t);
        (_.apply(t.sky), (M = t.sky.shafts));
      },
      seek(e, t = O.paused) {
        (oe !== O && ue(O), (O.time = e), (O.paused = t), (xe = !0));
      },
      frame(e) {
        (Dp.index++, (be += e), (q.uTime.value = be));
        let { train: t } = p;
        (t && oe === O && t.cue(O.time), p.update(be, [...T, ...pe.everyone], s.position));
        for (let e of T) j?.carry(e);
        (j?.update(C, e),
          (A.usable = oe === ae && !ie.active && !C.swimming),
          A.update(e),
          Object.assign(C, { aiming: A.drawing, draw: A.power, tilt: A.tilt }),
          ie.update(e, oe === ae && !A.drawing && !C.aboard && C.depth < 0.3 && C.fall === null),
          oe.update(e));
        for (let t of T) t.update(e, be, xe);
        for (let t of E) t.update(e, be, C);
        ((xe = !1), pe.explore(oe === ae));
        let n = [...T, ...pe.walkers];
        (x.update(c, e, n),
          b.update(e, be, n),
          re.update(e, n),
          ne.update(e),
          (_e.copy(C.root.position).y += 0.7),
          oe.frame(s, _e, e),
          (s.position.y = Math.max(
            s.position.y,
            Math.max(Lf(s.position.x, s.position.z), cp(s.position.x, s.position.z), Cf) + 0.5,
          )),
          s.updateMatrixWorld(),
          pe.update(e, be),
          talk.update(e, oe === ae),
          k.update(e),
          s.getWorldDirection(ve));
        let r = Math.hypot(ve.x, ve.z) || 1,
          a = s.position.distanceTo(_e),
          m = (e) => [s.position.x + (ve.x / r) * e, s.position.z + (ve.z / r) * e],
          v = m(Math.min(18, a * Math.max(r, 0.45)));
        for (let e of h) e.update(v, s.position);
        let S = m(40);
        if (
          (g.update(S, s.position),
          q.uFarCenter.value.set(S[0], 0, S[1]),
          u.update(...m(26)),
          d.shade(...m(16)),
          t)
        ) {
          let e = Math.max(0, 1 - s.position.distanceTo(t.position) / 90) ** 1.5;
          (t.chuffed && D.chuff(e), t.calling && D.whistle(0.25 + e));
        }
        (f.update(be, { hero: C, camera: s, train: t, walkers: [...T, ...pe.walkers] }), _.update(e, s));
        let { height: w } = i.stats;
        (y.update(e, be, _e, w / 2 / Math.tan((s.fov * Math.PI) / 360)),
          D.setLake(1 - zu(0, 26, dp(C.x, C.z))));
        let ee = zu(0.35, 0.8, -ve.y),
          te = l.uniforms;
        ((te.focus.value = a),
          (te.range.value = oe.lens?.range ?? U(K.crisp ? 150 : 62, 14, ee)),
          (te.maxBlur.value = ((oe.lens?.blur ?? U(3.2, 8, ee)) * w) / 1080),
          (te.tilt.value = ee * 0.9),
          ye.copy(s.position).addScaledVector(q.uDiscDir.value, 1e3).project(s));
        let me = ve.dot(q.uDiscDir.value),
          [he, Se] = [ye.x * 0.5 + 0.5, ye.y * 0.5 + 0.5],
          N = (e) => zu(-0.04, 0.24, Math.min(e, 1 - e));
        (l.setSun(he, Se, M * zu(0.35, 0.75, me) * N(he) * N(Se)),
          fe.update(oe),
          oe === ae
            ? ge?.update(performance.now(), { x: C.x, z: C.z, yaw: C.yaw, colour: pe.colour }, pe.people)
            : ge?.close(),
          l.render(o, s),
          u.link(),
          oe === O && O.done && (ce ??= le ? de : () => ue(O)),
          ce && (se(), ce(), (ce = null), (xe = !0)));
      },
      async warmUp() {
        (await r(0.78, `colours`),
          c.setRenderTarget(l.scene),
          await c.compileAsync(o, s),
          c.setRenderTarget(null),
          await r(0.88, `chart`));
        let e = [
            _.group,
            y.group,
            b.mesh,
            v.mesh,
            g.group,
            ...h.map((e) => e.group),
            ...[...T, ...E].map((e) => e.root),
            ...p.airborne,
            ...(p.train?.cars ?? []),
            o.getObjectByName(`giants`),
          ],
          n = k0({
            renderer: c,
            scene: o,
            lighting: u,
            hide: e,
            square: K.chart,
            lanes: Df,
            pixels: t.chart,
          });
        ((ge = Y1({
          small: document.getElementById(`chart`),
          big: document.getElementById(`bigChart`),
          photo: n,
          map: K,
        })),
          await r(0.94, `door`));
      },
      explorer: () => (ce = de),
      start(e) {
        let t = null;
        c.setAnimationLoop((n) => {
          let r = H((n - (t ?? n)) / 1e3, 0, 0.05);
          (i.draw(() => Se.frame(r)), (t = n), Dp.index >= 3 && (e?.(), (e = null)));
        });
      },
    };
  return (Se.setEnvironment(n), Se);
}
