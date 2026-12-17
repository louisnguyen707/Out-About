// Cần điều khiển ảo trên màn hình cảm ứng.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var T0 = 0.14;
function E0(e) {
  let t = e.querySelector(`.base`),
    n = e.querySelector(`.knob`),
    r = { x: 0, y: 0 },
    i = null,
    a = [0, 0],
    o = () => {
      ((i = null),
        (r.x = r.y = 0),
        e.classList.remove(`held`, `fast`),
        (t.style.translate = n.style.translate = ``));
    },
    s = (t) => {
      let [i, o] = [t.clientX - a[0], t.clientY - a[1]],
        s = Math.hypot(i, o) || 1,
        c = Math.min(1, s / w0),
        l = c < T0 ? 0 : (c - T0) / 0.86;
      ((r.x = (i / s) * l),
        (r.y = (-o / s) * l),
        (n.style.translate = `${(i / s) * c * w0}px ${(o / s) * c * w0}px`),
        e.classList.toggle(`fast`, c >= 1));
    };
  (e.addEventListener(`pointerdown`, (n) => {
    if (i !== null) return;
    ((i = n.pointerId), e.setPointerCapture(i));
    let [r, o] = [t.offsetWidth / 2, e.getBoundingClientRect()],
      c = [o.left + t.offsetLeft + r, o.top + t.offsetTop + r],
      l = r + 8;
    ((a = [Math.max(l, n.clientX), Math.min(innerHeight - l, n.clientY)]),
      (t.style.translate = `${a[0] - c[0]}px ${a[1] - c[1]}px`),
      e.classList.add(`held`),
      s(n));
  }),
    e.addEventListener(`pointermove`, (e) => e.pointerId === i && s(e)));
  for (let t of [`pointerup`, `pointercancel`, `lostpointercapture`])
    e.addEventListener(t, (e) => e.pointerId === i && o());
  return (addEventListener(`blur`, o), r);
}
var D0 = 90;
