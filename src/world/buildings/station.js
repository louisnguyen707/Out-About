// Ga Đồng Cỏ: sân ga, mái che, ghế chờ.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var bv = {
  ...V0,
  stone: [`#cfc3b2`, `#8f8793`],
  stoneB: [`#bfb3a6`, `#857d8b`],
  edge: [`#fff6e4`, `#c9bcc4`],
  paveA: [`#e5d5ba`, `#a3949a`],
  paveB: [`#dccaae`, `#9b8c94`],
  paveC: [`#ecdfc8`, `#aa9ca1`],
  post: [`#fbf1e0`, `#c3b6c4`],
  trim: [`#7fb0a8`, `#547a83`],
  beam: [`#a5785a`, `#6d4f58`],
  tileA: [`#9fc0b2`, `#67868c`],
  tileB: [`#94b6a9`, `#5f7e86`],
  tileC: [`#abcabc`, `#708f93`],
  leaf: [`#86b862`, `#4c8262`],
};
var xv = { y: md + 2.5, back: -1.6, front: 0.55, x0: -3.4, x1: 3.6 };
function Sv(e, t) {
  for (let n = -dd; n < dd - 0.05;) {
    let r = Math.min(0.5 + t() * 0.4, dd - n);
    for (let i of [fd + 0.06, pd - 0.06])
      for (let [a, o] of [
        [0.02, 0.42],
        [0.46, 0.4],
      ])
        e.add(
          t() < 0.5 ? `stone` : `stoneB`,
          X(r - 0.025, o, 0.14, n + r / 2 + (a > 0.3 ? 0.12 : 0), a + o / 2 - 0.15, i),
        );
    n += r;
  }
  e.add(`stoneB`, X(dd * 2 - 0.1, md + 0.15, pd - fd - 0.2, 0, (md - 0.15) / 2 - 0.04, 0));
  let [n, r] = [5, 22],
    [i, a] = [(pd - fd - 0.3) / n, (dd * 2) / r];
  for (let o = 0; o < n; o++)
    for (let n = 0; n < r; n++)
      e.add(
        [`paveA`, `paveB`, `paveC`][Math.floor(t() * 3)],
        X(a - 0.015, 0.06, i - 0.015, -dd + (n + 0.5) * a, md - 0.03, fd + (o + 0.5) * i),
      );
  e.add(`edge`, X(dd * 2 + 0.04, 0.09, 0.3, 0, md - 0.045, pd - 0.13));
  for (let t of [-1, 1])
    for (let n = 0; n < 2; n++) {
      let r = (md * (2 - n)) / 3;
      e.add(n % 2 ? `stone` : `stoneB`, X(hd, r + 0.2, pd - fd, t * (dd + (n + 0.5) * hd), r / 2 - 0.1, 0));
    }
  e.add(
    `post`,
    X(dd * 2, 0.07, 0.09, 0, md + 0.92, fd + 0.05),
    X(dd * 2, 0.05, 0.05, 0, md + 0.2, fd + 0.05),
  );
  for (let t = 0; t <= 58; t++)
    e.add(
      `post`,
      X(
        t % 6 ? 0.04 : 0.085,
        t % 6 ? 0.76 : 1,
        t % 6 ? 0.04 : 0.085,
        -dd + (t / 58) * dd * 2,
        md + (t % 6 ? 0.55 : 0.5),
        fd + 0.05,
      ),
    );
}
function Cv(e, t) {
  let { y: n, back: r, front: i, x0: a, x1: o } = xv;
  for (let t of _d)
    (e.add(
      `post`,
      Z(0.07, 0.085, n - md, t, (n + md) / 2, fd + 0.35, 10),
      Z(0.12, 0.13, 0.12, t, md + 0.06, fd + 0.35, 10),
    ),
      e.add(`post`, Y(new BoxGeometry(0.07, 0.07, 1.25).rotateX(0.62).translate(t, n - 0.42, fd + 0.85))),
      e.add(
        `trim`,
        Y(new TorusGeometry(0.17, 0.02, 6, 18).rotateY(Math.PI / 2).translate(t, n - 0.52, fd + 0.62)),
      ));
  let s = 0.16,
    c = (e, t) => Y(e.rotateX(-0.16).translate((a + o) / 2, n + 0.12 + (t - r) * Math.tan(s), t)),
    l = i - r;
  e.add(`beam`, c(new BoxGeometry(o - a - 0.1, 0.06, l), (r + i) / 2));
  let [u, d] = [6, 24];
  for (let n = 0; n < u; n++)
    for (let i = 0; i < d; i++) {
      let s = new BoxGeometry((o - a) / d - 0.015, 0.05, l / u + 0.05).translate(
        -(o - a) / 2 + (i + 0.5) * ((o - a) / d),
        0.07,
        0,
      );
      e.add([`tileA`, `tileB`, `tileC`][Math.floor(t() * 3)], c(s, r + (n + 0.5) * (l / u)));
    }
  for (let t = 0; t < 34; t++) {
    let r = (o - a) / 34,
      c = a + (t + 0.5) * r,
      u = n + 0.12 + l * Math.tan(s);
    e.add(
      t % 2 ? `post` : `trim`,
      Zp(
        [
          [c - r / 2 + 0.005, u + 0.04],
          [c + r / 2 - 0.005, u + 0.04],
          [c + r / 2 - 0.005, u - 0.14],
          [c, u - 0.22],
          [c - r / 2 + 0.005, u - 0.14],
        ],
        i - 0.02,
        i + 0.02,
      ),
    );
  }
}
function wv(e) {
  for (let t of [`bench`, `bench2`]) {
    let [n, r, i, a, o] = gd[t],
      [s, c] = [(n + i) / 2, i - n];
    for (let t = 0; t < 3; t++)
      e.add(t % 2 ? `wood` : `woodPale`, X(c, 0.045, 0.13, s, md + o - 0.04, r + 0.12 + t * 0.155));
    for (let t = 0; t < 2; t++)
      e.add(
        `wood`,
        Y(
          new BoxGeometry(c, 0.12, 0.04)
            .rotateX(-0.2)
            .translate(s, md + o + 0.18 + t * 0.17, r + 0.02 - t * 0.03),
        ),
      );
    for (let t of [-1, 1])
      e.add(
        `trim`,
        X(0.06, o, 0.42, s + t * (c / 2 - 0.16), md + o / 2 - 0.05, (r + a) / 2),
        X(0.05, 0.5, 0.05, s + t * (c / 2 - 0.16), md + o + 0.2, r + 0),
      );
  }
  {
    let [t, n] = gd.trunks,
      r = (t, n, r, i, a, o, s) => {
        e.add(s, X(i, a, o, t, n + a / 2, r));
        for (let s of [-1, 1])
          e.add(`woodPale`, X(0.05, a + 0.012, o + 0.012, t + s * i * 0.28, n + a / 2, r));
        e.add(`copper`, X(0.09, 0.06, 0.02, t, n + a * 0.62, r + o / 2 + 0.01));
      };
    (r(t + 0.5, md, n + 0.3, 0.95, 0.42, 0.5, `wood`),
      r(t + 0.42, md + 0.42, n + 0.3, 0.62, 0.26, 0.4, `mint`),
      r(t + 0.95, md, n + 0.42, 0.3, 0.5, 0.36, `rose`),
      e.add(`butter`, U0(0.1, 0.5, t + 0.42, md + 0.78, n + 0.3, `x`, 12)));
  }
  for (let t of [`tub`, `tub2`]) {
    let [n, r, i, a] = gd[t],
      [o, s] = [(n + i) / 2, (r + a) / 2];
    (e.add(`wood`, Z(0.29, 0.24, 0.36, o, md + 0.18, s, 14)),
      e.add(`iron`, Z(0.293, 0.283, 0.04, o, md + 0.27, s, 14)));
    for (let t = 0; t < 15; t++) {
      let n = t * 2.4,
        r = 0.06 + (t % 4) * 0.065;
      e.add(
        [`leaf`, `rose`, `leaf`, `white`, `lilac`][t % 5],
        Q(0.09, o + Math.cos(n) * r, md + 0.44 + (0.26 - r) * 0.5, s + Math.sin(n) * r, 1, 0.9, 1, 7),
      );
    }
  }
  for (let t of [-1, 1]) {
    let n = t * (dd - 0.35);
    (e.add(
      `trim`,
      Z(0.035, 0.05, 2.3, n, md + 1.15, fd + 0.35, 9),
      Z(0.1, 0.12, 0.12, n, md + 0.06, fd + 0.35, 10),
    ),
      e.add(`light`, X(0.17, 0.22, 0.17, n, md + 2.42, fd + 0.35)),
      e.add(
        `trim`,
        Z(0.02, 0.17, 0.13, n, md + 2.6, fd + 0.35, 4),
        X(0.2, 0.03, 0.2, n, md + 2.3, fd + 0.35),
      ));
  }
}
function Tv(e) {
  let t = Fu(91),
    n = new Xp(bv, { material: qp() });
  (Sv(n, t), Cv(n, t), wv(n));
  let r = new Group().add(n.build({ receive: !0 }));
  (r.position.set(e.x, e.y, e.z), (r.rotation.y = e.rotation));
  let i = r_.boards.station.line,
    a = hv({ w: 2.3, h: 0.76 }, () => ({ title: r_.boards.station.title, line: i }));
  return (
    a.board.position.set(1.5, md + 1.75, fd + 0.5),
    r.add(a.board),
    (r.userData.update = (t, { train: n, hero: r }) => {
      if (!n || Math.hypot(r.x - e.x, r.z - e.z) > 45) return;
      let { station: o } = r_.boards,
        s = n.due > 0 ? o.due(n.due) : n.leaves > 0 ? o.here : o.line;
      s !== i && ((i = s), a.paint());
    }),
    r
  );
}
