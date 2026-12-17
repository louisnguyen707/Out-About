// Khởi động AudioContext khi người chơi chạm lần đầu, tạm dừng khi ẩn tab.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var rg = 0.85;
function ig() {
  let e = null,
    t,
    n,
    r = 0,
    i = 0,
    a = 0,
    o = !1,
    s = () => {
      if (o && e.state === `running`) {
        for (i < e.currentTime && (i = e.currentTime + 0.1); i < e.currentTime + 1.2;)
          (t.bar(r++, i), (i += Jh));
        n.play(a);
      }
    },
    c = (n, r) => {
      let i = t.out.gain;
      (i.cancelScheduledValues(e.currentTime), i.setTargetAtTime(n, e.currentTime, r));
    };
  return (
    document.addEventListener(`visibilitychange`, () => {
      e && o && (document.hidden ? e.suspend() : e.resume());
    }),
    {
      get on() {
        return o;
      },
      async play() {
        ((o = !0),
          e ||
            ((e = new AudioContext()),
            (t = tg(e)),
            (t.out.gain.value = 0),
            (n = ng(e, t)),
            (i = e.currentTime + 0.25),
            setInterval(s, 250)),
          await e.resume(),
          c(rg, 0.6),
          s());
      },
      stop() {
        ((o = !1), c(0, 0.18), setTimeout(() => !o && e.suspend(), 900));
      },
      setLake(e) {
        a = e;
      },
      chuff: (e) => o && e > 0.02 && n?.chuff(e),
      whistle: (e) => o && e > 0.02 && n?.whistle(e),
      sound: (e, t) => o && t > 0.02 && n?.sound(e, t),
      pop: (e) => o && e > 0.02 && n?.pop(e),
    }
  );
}
