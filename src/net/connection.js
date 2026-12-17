// Kết nối nhiều người chơi: WebSocket, kết nối lại, gửi, nhận.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var A_ = 25e3;
function j_(e, t) {
  let n = new Map(),
    r = null,
    i = `off`,
    a = { name: ``, look: 0 },
    o = 0,
    s = 0,
    c = !1,
    l = 0,
    u = 0,
    d = 0,
    f = [],
    p = (e, t) => f.push(setTimeout(t, e)),
    m = () => {
      (f.forEach(clearTimeout), (f = []));
    },
    h = (e) => i === `online` && r.send(JSON.stringify(e));
  function g() {
    (m(), (i = `opening`));
    let t = new URL(`/room`, location.href);
    ((t.protocol = t.protocol.replace(`http`, `ws`)),
      (t.search = new URLSearchParams({ map: e, ...(s ? { r: s } : {}) })));
    let n = (r = new WebSocket(t));
    ((n.binaryType = `arraybuffer`),
      (n.onopen = () => n.send(JSON.stringify({ t: `hello`, v: 4, ...a }))),
      (n.onmessage = ({ data: e }) => n === r && (typeof e == `string` ? S(e) : C(new DataView(e)))),
      (n.onclose = ({ code: e }) => n === r && _(e === 4009)),
      p(k_, () => i === `opening` && n.close()));
  }
  function _(e) {
    m();
    let a = i === `online`;
    ((i = `off`), (r = null), (o = 0));
    for (let e of n.values()) t.leave(e);
    (n.clear(),
      a && performance.now() - u > O_ && (l = 0),
      t.lost(),
      !c || l >= T_.length || p((e ? E_ : T_[l++]) * 1e3 * (1 + (Math.random() * 2 - 1) * D_), g));
  }
  let v = () => {
    i === `online` && (r.send(`ping`), p(A_, v));
  };
  function y(e) {
    let r = i !== `online`;
    ((i = `online`), (o = e.id), (s = e.room), (d = e.now - Date.now()));
    let a = new Set(e.peers.map((e) => e.id));
    for (let e of [...n.values()]) a.has(e.id) || x(e.id);
    for (let t of e.peers) b(t, !r);
    r && ((u = performance.now()), p(A_, v), t.enter(n.get(o)));
  }
  function b(e, r) {
    let i = n.get(e.id);
    i && i.name !== e.name && x(e.id);
    let a = n.get(e.id);
    if (a) {
      (Object.assign(a, e), t.change(a, r));
      return;
    }
    let s = { away: !1, ...e, mine: e.id === o };
    (n.set(e.id, s), t.join(s));
  }
  function x(e) {
    let r = n.get(e);
    r && (n.delete(e), t.leave(r));
  }
  function S(e) {
    if (e === `pong`) return;
    let r = JSON.parse(e),
      i = n.get(r.id);
    if (r.t === `welcome`) y(r);
    else if (r.t === `join`) b(r);
    else if (r.t === `leave`) x(r.id);
    else if (r.t === `old`) ((c = !1), t.old());
    else if (i)
      r.t === `say`
        ? t.say(i, r.text)
        : [`shoot`, `stick`, `land`].includes(r.t)
          ? t[r.t](i, r)
          : r.t === `away`
            ? t.change(Object.assign(i, { away: r.on }))
            : r.t === `dress` && t.change(Object.assign(i, { name: r.name, look: r.look }));
    else return;
  }
  function C(e) {
    if (e.getUint8(0) === 2)
      for (let r = 1; r + 1 + 10 <= e.byteLength; r += 11) {
        let i = n.get(e.getUint8(r));
        i && !i.mine && t.state(i, l_(e, r + 1));
      }
  }
  return {
    peers: n,
    get me() {
      return o;
    },
    get online() {
      return i === `online`;
    },
    get company() {
      return i === `online` && n.size > 1;
    },
    now: () => Date.now() + d,
    join(e) {
      ((a = { name: e.name, look: e.look }), c || ((c = !0), (l = 0), g()));
    },
    leave() {
      ((c = !1), m());
      let e = r;
      (i !== `off` && _(!1), e?.close());
    },
    dress(e) {
      ((a = { name: e.name, look: e.look }), h({ t: `dress`, ...a }));
    },
    say: (e) => h({ t: `say`, text: e }),
    shoot: (e) => h({ t: `shoot`, ...e }),
    stick: (e) => h({ t: `stick`, ...e }),
    land: (e) => h({ t: `land`, ...e }),
    move: (e) => i === `online` && r.bufferedAmount < 4096 && r.send(c_(e)),
  };
}
var M_ = 190;
var N_ = 220;
var P_ = 0.06;
var F_ = 250;
var I_ = 150;
var L_ = 650;
var R_ = 100;
var z_ = 5e3;
var B_ = 4;
var V_ = (e, t, n) => e + Math.atan2(Math.sin(t - e), Math.cos(t - e)) * n;
