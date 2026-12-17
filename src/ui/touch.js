// Nhận biết đang chơi bằng cảm ứng hay chuột, phím.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var m_ = matchMedia(`(pointer: coarse)`).matches;
var h_ = m_ && Math.min(screen.width, screen.height) < 600;
var g_ = { on: m_ };
var __ = (e) => {
  ((g_.on = e), document.body.classList.toggle(`touch`, e));
};
(__(m_),
  addEventListener(
    `pointerdown`,
    (e) => (e.pointerType === `touch`) !== g_.on && __(e.pointerType === `touch`),
    !0,
  ));
