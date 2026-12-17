// Thẻ hỏi tên và chọn màu áo.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var v_ = `rong-choi`;
function y_({ card: e, onLook: t, onDone: n }) {
  let [r] = e.getElementsByTagName(`input`),
    i = e.querySelector(`.jackets`);
  r.maxLength = 16;
  let a = { name: ``, look: 0 },
    o = !1;
  try {
    let e = JSON.parse(localStorage.getItem(v_));
    ((a = { name: d_(e.name), look: f_(e.look) }), (o = !!a.name));
  } catch {}
  let s = e_.map(({ jacket: [e] }, t) => {
    let n = document.createElement(`button`);
    return (
      (n.type = `button`),
      n.style.setProperty(`--colour`, e),
      n.addEventListener(`click`, () => c(t)),
      i.append(n),
      n
    );
  });
  a_(() => s.forEach((e, t) => e.setAttribute(`aria-label`, r_.jacket(t + 1))));
  let c = (e) => {
      ((a = { ...a, look: e }), s.forEach((t, n) => t.setAttribute(`aria-pressed`, String(n === e))), t(e));
    },
    l = () => {
      ((a.name = d_(r.value) || r.placeholder), (o = !0));
      try {
        localStorage.setItem(v_, JSON.stringify(a));
      } catch {}
      (e.classList.remove(`on`), (e.inert = !0), document.activeElement?.blur(), n(a));
    };
  return (
    (e.inert = !0),
    e.addEventListener(`submit`, (e) => {
      (e.preventDefault(), l());
    }),
    e.addEventListener(`keydown`, (e) => {
      e.key === `Escape` ? l() : e.repeat && e.target === r && e.key.length === 1 && e.preventDefault();
    }),
    {
      get me() {
        return a;
      },
      get known() {
        return o;
      },
      open() {
        (c(o ? a.look : Math.floor(Math.random() * e_.length)),
          (r.placeholder = r_.names[Math.floor(Math.random() * r_.names.length)]),
          (r.value = a.name),
          (e.inert = !1),
          e.classList.add(`on`),
          g_.on || (r.focus(), r.select()));
      },
    }
  );
}
var b_ = (e) => Math.min(9, Math.max(3.6, 2.6 + [...e].length * 0.075)) * 1e3;
