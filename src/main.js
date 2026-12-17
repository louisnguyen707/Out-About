// Điểm vào: đọc tham số địa chỉ (quality, env, t), khởi động game và màn hình tiêu đề.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var V3 = new URLSearchParams(location.search);
var H3 = (e, t, n) => (Object.hasOwn(e, t) ? t : n);
var U3 = await B3({
  step: (e, t) => globalThis.splash?.step(e, t),
  canvas: document.getElementById(`scene`),
  quality: o[H3(o, V3.get(`quality`), h_ ? `phone` : g_.on ? `medium` : `high`)],
  environment: H3(a, V3.get(`env`), K.environment),
});
var W3 = V3.has(`t`);
(W3 ? U3.seek(Number(V3.get(`t`)), !0) : (U3.film.paused = !0),
  await U3.warmUp(),
  U3.start(async () => {
    if (W3) return globalThis.splash?.done();
    (await globalThis.splash?.title(U3.explorer), (U3.film.paused = !1));
  }));
