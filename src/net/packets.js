// Mã hoá, giải mã gói tin mạng (vị trí, tên, màu áo).
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var o_ = 256;
var s_ = 65535 / (o_ * 2);
function c_({ time: e, x: t, z: n, yaw: r, speed: i, up: a = 0, doing: o = 0 }) {
  let s = new DataView(new ArrayBuffer(11)),
    c = (e) => Math.min(65535, Math.max(0, Math.round((e + o_) * s_)));
  return (
    s.setUint8(0, 1),
    s.setUint16(1, e & 65535),
    s.setUint16(3, c(t)),
    s.setUint16(5, c(n)),
    s.setUint8(7, Math.round((r / (Math.PI * 2)) * 256) & 255),
    s.setUint8(8, Math.min(255, Math.round(i * 24))),
    s.setUint8(9, Math.min(255, Math.max(0, Math.round(a * 32)))),
    s.setUint8(10, o),
    new Uint8Array(s.buffer)
  );
}
var l_ = (e, t) => ({
  time: e.getUint16(t),
  x: e.getUint16(t + 2) / s_ - o_,
  z: e.getUint16(t + 4) / s_ - o_,
  yaw: (e.getUint8(t + 6) / 256) * Math.PI * 2,
  speed: e.getUint8(t + 7) / 24,
  up: e.getUint8(t + 8) / 32,
  doing: e.getUint8(t + 9),
});
var u_ = (e, t) =>
  [
    ...String(e ?? ``)
      .slice(0, t * 4)
      .normalize(`NFC`)
      .replace(/[\p{Cc}\p{Cf}\p{Co}\p{Cs}\p{Zl}\p{Zp}]/gu, (e) => (e === `‍` ? e : ` `))
      .replace(/\s+/g, ` `)
      .trim(),
  ]
    .slice(0, t)
    .join(``)
    .replace(/(\p{M}{2})\p{M}+/gu, `$1`)
    .trim();
var d_ = (e) => u_(e, 16);
var f_ = (e) => (Number.isInteger(e) && e >= 0 && e < 8 ? e : 0);
