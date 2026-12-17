// Danh sách các loại đồ vật và đặt chúng vào thế giới.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var j4 = {
  walkway: E4,
  basketBoat: D4,
  pavilion: O4,
  lotus: V2,
  reeds: k4,
  shoal: k2,
  tackle: w2,
  board: T2,
  ducks: A4,
  milestone: H2,
  flagstones: U2,
  kites: P2,
  railway: w4,
  bench: W2,
  longBench: G2,
  fence: K2,
  rocks: q2,
  tent: S2,
  campfire: C2,
  windpump: farmWindpump,
  balloon: farmBalloon,
  scarecrow: farmScarecrow,
  haystack: farmHaystack,
  well: farmWell,
};
function M4(e) {
  let t = new Group();
  t.name = `props`;
  let n = [],
    r = [],
    i = [],
    a = null,
    o = null;
  for (let { type: s, ...c } of e.props) {
    let e = j4[s](c);
    (t.add(e),
      e.userData.update && n.push(e),
      (s === `kites` || s === `balloon`) && r.push(e),
      e.userData.solids && i.push(...e.userData.solids),
      (a ??= e.userData.train),
      (o ??= e.userData.shoal));
  }
  return {
    group: t,
    train: a,
    shoal: o,
    solids: i,
    airborne: r,
    update: (e, t, r) => n.forEach((n) => n.userData.update(e, t, r)),
  };
}
