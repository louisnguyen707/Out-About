// Bong bóng lời nói và bảng tên trên đầu nhân vật.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var x_ = 45;
var S_ = /^(?:\p{Extended_Pictographic}(?:️|‍|\p{Emoji_Modifier}|\p{Extended_Pictographic})*\s*){1,4}$/u;
var C_ = (e, t) => {
  let n = document.createElement(`div`);
  return ((n.className = e), t.append(n), n);
};
function w_(e) {
  let t = new Vector3();
  function n({ name: n = ``, tint: r = `#f9c55f` } = {}) {
    let i = C_(`person`, e),
      a = C_(`bubbles`, i),
      o = C_(`tag`, i);
    (i.style.setProperty(`--tint`, r), (o.textContent = n));
    let s = !0,
      c = !1,
      l = (e) => {
        e.gone ||
          ((e.gone = !0),
          clearTimeout(e.timer),
          (e.animate(
            [
              { opacity: 1, transform: `scale(1)` },
              { opacity: 0, transform: `translateY(-.7em) scale(.82)` },
            ],
            { duration: 260, easing: `ease-in`, fill: `forwards` },
          ).onfinish = () => e.remove()));
      };
    return {
      set({ name: e, tint: t, away: n }) {
        ((o.textContent = e), i.style.setProperty(`--tint`, t), i.classList.toggle(`away`, !!n));
      },
      say(e) {
        [...a.children]
          .filter((e) => !e.gone)
          .slice(0, -1)
          .forEach(l);
        let t = C_(`bubble`, a);
        ((t.textContent = e),
          t.classList.toggle(`big`, S_.test(e)),
          t.animate(
            [
              { transform: `scale(0) rotate(-9deg)`, easing: `cubic-bezier(.2,.7,.4,1)` },
              { transform: `scale(1.2,1.12) rotate(3deg)`, offset: 0.34, easing: `ease-in-out` },
              { transform: `scale(.92,1.04) rotate(-1.6deg)`, offset: 0.56, easing: `ease-in-out` },
              { transform: `scale(1.05,.98) rotate(.7deg)`, offset: 0.77, easing: `ease-in-out` },
              { transform: `scale(1) rotate(0deg)` },
            ],
            { duration: 620 },
          ),
          (t.timer = setTimeout(() => l(t), b_(e))));
      },
      hush: () => [...a.children].forEach(l),
      hide: (e) => (c = e),
      follow(e, n) {
        t.copy(n).applyMatrix4(e.matrixWorldInverse);
        let r = -t.z,
          a = !c && r > 0.5 && r < x_;
        if ((a !== s && (i.style.display = (s = a) ? `` : `none`), !a)) return;
        t.applyMatrix4(e.projectionMatrix);
        let o = Math.min(1.15, Math.max(0.62, 13 / r));
        ((i.style.transform = `translate(${((t.x * 0.5 + 0.5) * innerWidth).toFixed(1)}px, ${((0.5 - t.y * 0.5) * innerHeight).toFixed(1)}px) scale(${o.toFixed(3)})`),
          (i.style.zIndex = Math.round(2e3 - r * 20)),
          i.style.setProperty(`--dim`, Math.min(1, (x_ - r) / 10).toFixed(2)));
      },
      remove() {
        for (let e of a.children) clearTimeout(e.timer);
        i.remove();
      },
    };
  }
  return { person: n };
}
var T_ = [1.5, 6, 30, 180];
var E_ = 900;
var D_ = 0.35;
var O_ = 6e4;
var k_ = 12e3;
