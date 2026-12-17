// Vẽ chữ tiếng Việt có dấu cho bảng tên địa điểm.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var U1 = `ộậệỘẬỆ`;
var W1 = (e) => {
  let t = U1.indexOf(e);
  return t >= 0 ? [`ôâêÔÂÊ`[t], `dotted`] : [e, /[Đđ]/.test(e) ? `barred` : ``];
};
var G1 = (e) =>
  [...e.normalize(`NFC`)]
    .map(W1)
    .map(([e, t]) => (t ? `<i class="${t}">${e}</i>` : e))
    .join(``);
