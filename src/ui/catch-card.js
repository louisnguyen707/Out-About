// Thẻ khoe cá vừa câu được.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

function Z1({ button: e, card: t }) {
  let n = null,
    r = null,
    i = e.querySelector(`b`),
    a = () => n && (i.innerHTML = n === `pull` ? G1(r_.fishing.pull) : r_.fishing[n]),
    o = () => {
      if (!r) return;
      let { id: e, size: n, fresh: i, best: a, met: o } = r,
        { names: s, lines: c, met: l, fresh: u, best: d, size: f } = r_.fishing,
        p = [n ? f(n) : null, i ? u : a ? d : null].filter(Boolean);
      t.innerHTML = `<b>${G1(s[e])}</b>${p.length ? `<span>${p.join(` · `)}</span>` : ``}<em>${c[e] ?? l(o, tm)}</em>`;
    };
  a_(() => {
    (a(), o());
  });
  let s = {
      onPress: () => {},
      get words() {
        return r_.fishing;
      },
      offer(t) {
        t !== n && ((n = t), e.classList.toggle(`on`, !!t), e.classList.toggle(`now`, t === `pull`), a());
      },
      caught(e) {
        ((r = e), t.classList.toggle(`on`, !!e), document.body.classList.toggle(`admiring`, !!e), o());
      },
    },
    c = () => n && s.onPress();
  return (
    e.addEventListener(`pointerdown`, (e) => {
      e.button || (e.preventDefault(), c());
    }),
    e.addEventListener(`click`, (e) => e.detail === 0 && c()),
    addEventListener(`keydown`, (e) => {
      !(e.code === `KeyE` || (e.code === `Space` && n === `pull`)) ||
        e.repeat ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.target.matches?.(`input`) ||
        (e.preventDefault(), c());
    }),
    s
  );
}
