// Màu tóc, da và màu áo cho người chơi.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var Qg = {
  brown: [`#a36a48`, `#5f3d40`],
  black: [`#5b4a50`, `#352b3d`],
  fair: [`#dcae70`, `#94694f`],
  auburn: [`#bd6a45`, `#743f41`],
  ash: [`#9c8a82`, `#5f5362`],
};
var $g = (e, t, n, r) => ({ jacket: e, jacketDeep: t, lock: Qg[n], sneaker: r });
var e_ = [
  $g([`#f9c55f`, `#c98350`], [`#e8a94b`, `#b06f4a`], `brown`, [`#f4987f`, `#b8616c`]),
  $g([`#f29a86`, `#b35f73`], [`#dd7f70`, `#984f66`], `black`, [`#fbe3b0`, `#c39a84`]),
  $g([`#8fd0b4`, `#54918f`], [`#72b79c`, `#447a80`], `fair`, [`#f4b07f`, `#b8706a`]),
  $g([`#8dbce6`, `#5379b3`], [`#6fa2d4`, `#44669f`], `auburn`, [`#fbe08f`, `#c4935e`]),
  $g([`#bcaae4`, `#7a69ad`], [`#a08bd2`, `#665799`], `black`, [`#a5dccb`, `#629896`]),
  $g([`#fbefd8`, `#bda9a9`], [`#e6d3b3`, `#a48e93`], `auburn`, [`#8dbce6`, `#5379b3`]),
  $g([`#a9c873`, `#64854f`], [`#8fb05b`, `#536f4b`], `ash`, [`#f4987f`, `#b8616c`]),
  $g([`#f6b9c6`, `#b9758f`], [`#e49bb0`, `#a0627f`], `fair`, [`#c9b8ee`, `#8573b5`]),
];
