// Chụp ảnh thế giới từ trên cao để làm bản đồ.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var O0 = 1e6;
function k0({
  renderer: e,
  scene: t,
  lighting: n,
  hide: r,
  lanes: i,
  square: { x: a, z: o, size: s },
  pixels: c,
}) {
  let l = new OrthographicCamera(-s / 2, s / 2, s / 2, -s / 2, 1, 290);
  (l.position.set(a, D0, o), l.up.set(0, 0, -1), l.lookAt(a, 0, o), l.layers.enable(1));
  let u = new WebGLRenderTarget(c, c, { samples: 4 });
  u.texture.colorSpace = SRGBColorSpace;
  let { fog: d } = t,
    f = { near: d.near, far: d.far, pixel: q.uPixel.value, centre: q.uFarCenter.value.clone() };
  (Object.assign(d, { near: O0, far: O0 * 2 }), (q.uPixel.value = 0), q.uFarCenter.value.set(O0, 0, O0));
  let p = r.filter((e) => e?.visible);
  for (let e of p) e.visible = !1;
  let m = n.wide(a, o, s / 2);
  (e.setRenderTarget(u), e.render(t, l), n.link(), e.render(t, l));
  let h = new Uint8Array(c * c * 4);
  (e.readRenderTargetPixels(u, 0, 0, c, c, h), e.setRenderTarget(null), u.dispose(), m());
  for (let e of p) e.visible = !0;
  (Object.assign(d, { near: f.near, far: f.far }),
    (q.uPixel.value = f.pixel),
    q.uFarCenter.value.copy(f.centre));
  let g = document.createElement(`canvas`);
  g.width = g.height = c;
  let _ = g.getContext(`2d`),
    v = _.createImageData(c, c),
    y = c * 4;
  for (let e = 0; e < c; e++) v.data.set(h.subarray((c - 1 - e) * y, (c - e) * y), e * y);
  for (let e = 3; e < h.length; e += 4) v.data[e] = 255;
  _.putImageData(v, 0, 0);
  let b = c / s;
  _.lineCap = _.lineJoin = `round`;
  for (let [e, t] of [
    [2.1, `rgba(120, 92, 70, .28)`],
    [1.35, `rgba(255, 246, 222, .82)`],
  ])
    for (let { width: n, points: r } of i) {
      _.beginPath();
      for (let [e, t] of r) _.lineTo((e - a + s / 2) * b, (t - o + s / 2) * b);
      ((_.lineWidth = n * e * b), (_.strokeStyle = t), _.stroke());
    }
  return g;
}
