// Ô nhắn tin.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

function p_({ form: e, button: t, onSay: n }) {
  let r = e.querySelector(`input`);
  r.maxLength = 120;
  let i = !1,
    a = () => {
      i && (document.body.classList.add(`chatting`), e.classList.add(`on`), r.focus());
    },
    o = () => {
      (document.body.classList.remove(`chatting`), e.classList.remove(`on`), (r.value = ``), r.blur());
    };
  return (
    e.addEventListener(`submit`, (e) => {
      e.preventDefault();
      let t = r.value.trim();
      (t && n(t), o());
    }),
    r.addEventListener(`keydown`, (e) => e.key === `Escape` && o()),
    r.addEventListener(`blur`, () => !r.value.trim() && o()),
    addEventListener(`keydown`, (e) => {
      e.key !== `Enter` ||
        e.repeat ||
        e.isComposing ||
        !i ||
        e.target !== document.body ||
        (e.preventDefault(), a());
    }),
    t.addEventListener(`click`, a),
    {
      allow(e) {
        ((i = e), (t.hidden = !e), e || o());
      },
    }
  );
}
