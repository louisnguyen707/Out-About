// Biển tên và bảng chỉ đường (chữ vẽ bằng canvas).
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var fv = { w: 1.3, h: 0.78, y: 1.22 };
var pv = {
  post: [`#a5785a`, `#6d4f58`],
  frame: [`#7fb0a8`, `#547a83`],
  brass: [`#ffd277`, `#b5874f`],
  rope: [`#e6cfa4`, `#a88f7c`],
};
function mv({ w: e, h: t }, n) {
  let r = Object.assign(document.createElement(`canvas`), {
      width: Math.round(400 * e),
      height: Math.round(400 * t),
    }),
    i = new CanvasTexture(r);
  ((i.colorSpace = SRGBColorSpace), (i.anisotropy = 8));
  let a = (e, t, n, r, i) => {
      e.fillStyle = i;
      for (let i = 0; i < 6; i++) {
        let a = (i / 6) * Math.PI * 2;
        (e.beginPath(), e.arc(t + Math.cos(a) * r, n + Math.sin(a) * r, r * 0.66, 0, Math.PI * 2), e.fill());
      }
      ((e.fillStyle = `#f6b93f`), e.beginPath(), e.arc(t, n, r * 0.62, 0, Math.PI * 2), e.fill());
    },
    o = () => {
      let e = r.getContext(`2d`),
        { width: t, height: o } = r;
      ((e.fillStyle = `#fff6e2`),
        e.fillRect(0, 0, t, o),
        (e.strokeStyle = `#e9d6ae`),
        (e.lineWidth = 5),
        e.beginPath(),
        e.roundRect(20, 20, t - 40, o - 40, 26),
        e.stroke());
      let { title: s, line: c } = n();
      ((e.textAlign = `center`), (e.textBaseline = `middle`));
      let l = (n, r, i, a, o) => {
        e.font = a(i);
        let s = e.measureText(n).width / (t - 84);
        if (
          (s > 1 && (e.font = a(i / s)),
          (e.fillStyle = o),
          e.fillText(n, t / 2, r),
          !e.font.includes(`Cherry`))
        )
          return;
        let c = parseFloat(e.font.match(/([\d.]+)px/)[1]),
          l = t / 2 - e.measureText(n).width / 2;
        [...n].forEach((t, i) => {
          t === `Đ` &&
            (e.beginPath(),
            e.roundRect(
              l + e.measureText(n.slice(0, i)).width + 0.015 * c,
              r - 0.02 * c,
              0.43 * c,
              0.1 * c,
              0.05 * c,
            ),
            e.fill());
        });
      };
      (l(s, o * 0.41, o * 0.36, (e) => `400 ${e}px 'Cherry Bomb One', 'Nunito', sans-serif`, `#5b4a68`),
        l(c, o * 0.725, o * 0.135, (e) => `800 ${e}px 'Nunito', sans-serif`, `#8a6f62`),
        a(e, 54, 54, 12, `#f7a9bf`),
        a(e, t - 54, 54, 12, `#c6aff2`),
        a(e, 54, o - 54, 10, `#c6aff2`),
        a(e, t - 54, o - 54, 10, `#f7a9bf`),
        (i.needsUpdate = !0));
    };
  return (
    a_(() => {
      (o(), document.fonts?.load(`112px 'Cherry Bomb One'`, n().title).then(o, () => {}));
    }),
    { material: Hp(i), paint: o }
  );
}
function hv({ w: e, h: t }, n) {
  let { material: r, paint: i } = mv({ w: e, h: t }, n);
  return { board: new Group().add(gv(e, t), ..._v(e, t, r)), paint: i };
}
var gv = (e, t, n = () => {}) => {
  let r = new Xp(pv);
  return (
    r.add(
      `frame`,
      X(e + 0.12, 0.07, 0.085, 0, t / 2, 0),
      X(e + 0.12, 0.07, 0.085, 0, -t / 2, 0),
      X(0.07, t, 0.085, -e / 2 - 0.025, 0, 0),
      X(0.07, t, 0.085, e / 2 + 0.025, 0, 0),
    ),
    n(r),
    r.build()
  );
};
var _v = (e, t, n) =>
  [0, 1].map((r) => {
    let i = new Mesh(new PlaneGeometry(e, t).translate(0, 0, 0.025).rotateY(r * Math.PI), n);
    return ((i.castShadow = !r), (i.receiveShadow = !0), i);
  });
var vv = null;
function yv(e, t, n, r) {
  vv ??= mv(fv, () => r_.boards.house).material;
  let i = new Group();
  (i.position.set(e, t, n), (i.rotation.y = r));
  let { w: a, h: o, y: s } = fv,
    c = -a / 2 - 0.16,
    l = s + o / 2 + 0.2,
    u = new Xp(pv);
  (u.add(
    `post`,
    Z(0.055, 0.07, l + 0.45, c, (l + 0.2) / 2, 0, 9),
    X(a + 0.5, 0.075, 0.09, c + (a + 0.5) / 2 - 0.1, l, 0),
  ),
    u.add(
      `post`,
      Y(new BoxGeometry(0.42, 0.055, 0.06).rotateZ(Math.PI / 4).translate(c + 0.17, l - 0.17, 0)),
    ),
    u.add(`brass`, Y(new SphereGeometry(0.085, 12, 9).translate(c, l + 0.26, 0))),
    i.add(u.build()));
  let d = new Group();
  d.position.y = l;
  let f = s - l,
    p = new Group().add(
      gv(a, o, (e) =>
        [-1, 1].forEach((t) => e.add(`rope`, Z(0.013, 0.013, 0.2, t * a * 0.36, o / 2 + 0.09, 0, 6))),
      ),
      ..._v(a, o, vv),
    );
  return (
    (p.position.y = f),
    d.add(p),
    i.add(d),
    (i.userData.update = (t) => (d.rotation.x = Math.sin(t * 1.3 + e) * 0.045 + Math.sin(t * 0.47) * 0.03)),
    i
  );
}
