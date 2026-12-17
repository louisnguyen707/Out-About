// Nút bắn cung và tâm ngắm.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var V1 = 150;
function H1({ button: e, sight: t, surface: n, onShoot: r }) {
  let i = {
      drawing: !1,
      power: 0,
      pitch: 0,
      usable: !1,
      mouse: !1,
      target: null,
      tilt: 0,
      seek: () => null,
      turn: () => {},
      begin(n = !1) {
        return i.drawing ||
          !i.usable ||
          performance.now() < o ||
          document.body.classList.contains(`chatting`) ||
          document.querySelector(`#nameCard.on`)
          ? !1
          : ((i.drawing = !0),
            (i.power = 0),
            (a = 0),
            (i.mouse = n),
            (i.target = null),
            t.classList.add(`on`),
            e.classList.add(`held`),
            document.body.classList.toggle(`aiming`, n),
            i.onBegin?.(n && s ? [(s[0] / innerWidth) * 2 - 1, 1 - (s[1] / innerHeight) * 2] : null),
            n && c(),
            !0);
      },
      end(n = !0) {
        i.drawing &&
          ((i.drawing = !1),
          t.classList.remove(`on`),
          e.classList.remove(`held`),
          document.body.classList.remove(`aiming`),
          document.pointerLockElement && document.exitPointerLock(),
          n && ((o = performance.now() + z1), r(Math.max(B1, i.power))));
      },
      update(e) {
        if (i.drawing) {
          if (!i.usable) return i.end(!1);
          ((a += e),
            (i.power = 1 - (1 - Math.min(1, a / R1)) ** 2),
            t.style.setProperty(`--power`, i.power.toFixed(3)));
        }
      },
    },
    a = 0,
    o = 0,
    s = null,
    c = () => {
      try {
        n.requestPointerLock?.()?.catch?.(() => {});
      } catch {}
    };
  (addEventListener(
    `pointermove`,
    (e) => {
      e.pointerType === `mouse` &&
        (i.drawing && i.mouse
          ? i.turn(...[e.movementX, e.movementY].map((e) => Math.max(-150, Math.min(V1, e))))
          : (s = [e.clientX, e.clientY]));
    },
    !0,
  ),
    addEventListener(`pointerdown`, (e) => e.pointerType === `mouse` && (s = [e.clientX, e.clientY]), !0),
    document.addEventListener(`pointerlockchange`, () => {
      document.pointerLockElement
        ? i.drawing || document.exitPointerLock()
        : i.drawing && i.mouse && i.end(!1);
    }));
  let l = null,
    u = [0, 0];
  (e.addEventListener(`pointerdown`, (t) => {
    !t.button &&
      l === null &&
      i.begin() &&
      (t.preventDefault(), (l = t.pointerId), (u = [t.clientX, t.clientY]), e.setPointerCapture(l));
  }),
    e.addEventListener(`pointermove`, (e) => {
      e.pointerId === l && (i.turn(e.clientX - u[0], e.clientY - u[1]), (u = [e.clientX, e.clientY]));
    }));
  for (let [t, n] of [
    [`pointerup`, !0],
    [`pointercancel`, !1],
    [`lostpointercapture`, !1],
  ])
    e.addEventListener(t, (e) => {
      e.pointerId === l && ((l = null), i.end(n));
    });
  e.addEventListener(`contextmenu`, (e) => e.preventDefault());
  let d = !1;
  return (
    addEventListener(`keydown`, (e) => {
      e.code !== `KeyF` ||
        e.repeat ||
        e.metaKey ||
        e.ctrlKey ||
        e.target.matches?.(`input`) ||
        (d = i.begin(!0));
    }),
    addEventListener(`keyup`, (e) => {
      e.code === `KeyF` && d && ((d = !1), i.end());
    }),
    addEventListener(`blur`, () => {
      ((d = !1), (l = null), i.end(!1));
    }),
    i
  );
}
