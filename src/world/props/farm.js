// Đồ vật đồng quê: cối xay gió bơm nước, khinh khí cầu, bù nhìn, đống rơm, giếng nước.
// Viết tay (không tách từ bundle). Dùng chung phạm vi với các file khác nên mọi tên
// ở cấp ngoài cùng đều bắt đầu bằng `farm` để không trùng với tên ngắn của trình rút gọn.
//
// Khai báo trong maps.js, mục props, ví dụ:
//   { type: `windpump`, x, z, rotation, clear: 2.4, treeGap: 5 }
//   { type: `balloon`, x, z, height, radius, speed, phase, colours: [a, b] }
//   { type: `scarecrow`, x, z, rotation }
//   { type: `haystack`, x, z, scale, clear: 2, treeGap: 4 }
//   { type: `well`, x, z, rotation, clear: 1.6, treeGap: 4 }
// clear: bán kính dọn cỏ và bụi quanh đồ vật. treeGap: bán kính không cho cây mọc ngẫu nhiên.

var farmColours = {
  wood: `#93694a`,
  darkWood: `#6e4b37`,
  trim: `#fff8ea`,
  red: `#e8705a`,
  blue: `#7398c0`,
  straw: `#e3bf72`,
  stone: `#c4b8a8`,
  water: `#4f86a0`,
  metal: `#6f6a6e`,
};

// Thanh tròn nối hai điểm [x, y, z].
function farmBeam([ax, ay, az], [bx, by, bz], radius, sides = 5) {
  let a = new Vector3(ax, ay, az),
    b = new Vector3(bx, by, bz),
    g = new CylinderGeometry(radius, radius, a.distanceTo(b), sides);
  return (
    g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), b.clone().sub(a).normalize())),
    Y(g.translate((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2))
  );
}
var farmLathe = (points, sides, from = 0, size = Math.PI * 2) =>
  Y(
    new LatheGeometry(
      points.map(([r, y]) => new Vector2(r, y)),
      sides,
      from,
      size,
    ),
  );

// Cối xay gió bơm nước: tháp khung gỗ, bánh cánh quay theo gió, đuôi lái, bể nước dưới chân.
function farmWindpump({ x, z, rotation = 0, height: tall = 8.5 }) {
  let frame = new $p({
      wood: J(farmColours.wood),
      dark: J(farmColours.darkWood),
      stone: J(farmColours.stone),
      water: J(farmColours.water),
    }),
    [base, top] = [1.35, 0.36],
    half = (y) => base + ((top - base) * y) / tall,
    corners = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ];
  for (let [sx, sz] of corners)
    frame.add(`wood`, farmBeam([sx * half(-0.5), -0.5, sz * half(-0.5)], [sx * top, tall, sz * top], 0.075));
  let levels = [0.35, 2.6, 4.7, 6.7];
  levels.forEach((y, i) => {
    for (let k = 0; k < 4; k++) {
      let [ax, az] = corners[k],
        [bx, bz] = corners[(k + 1) % 4],
        h = half(y);
      frame.add(`wood`, farmBeam([ax * h, y, az * h], [bx * h, y, bz * h], 0.045, 4));
      let next = levels[i + 1];
      if (next === undefined) continue;
      let [lo, hi] = k % 2 ? [y, next] : [next, y];
      frame.add(`dark`, farmBeam([ax * half(lo), lo, az * half(lo)], [bx * half(hi), hi, bz * half(hi)], 0.03, 4));
    }
  });
  frame.add(`wood`, X(top * 2 + 0.5, 0.1, top * 2 + 0.5, 0, tall, 0));
  // bể nước tròn bên cạnh và ống dẫn
  frame.add(`stone`, farmLathe([[1.05, -0.3], [1.1, 0.75], [0.95, 0.75], [0.9, -0.3]], 18).translate(2.3, 0, 0.6));
  frame.add(`water`, Y(new CircleGeometry(0.92, 18).rotateX(-Math.PI / 2).translate(2.3, 0.62, 0.6)));
  frame.add(`dark`, farmBeam([0, 0.55, 0], [1.6, 0.55, 0.45], 0.05, 6), farmBeam([1.6, 0.55, 0.45], [1.6, 0.95, 0.45], 0.05, 6));
  let group = frame.build();

  // đầu cối: quay theo hướng gió, mang bánh cánh và đuôi lái
  let head = new $p({
    box: J(farmColours.darkWood),
    vane: J(farmColours.blue, { side: 2 }),
  });
  head.add(
    `box`,
    X(0.32, 0.34, 0.95, 0, 0, 0.05),
    farmBeam([0, 0.05, -0.3], [0, 0.22, -2.3], 0.04),
    farmBeam([0, -0.08, -0.3], [0, -0.05, -2.3], 0.03),
  );
  head.add(
    `vane`,
    Zp(
      [
        [0, -0.5],
        [1.3, -0.65],
        [1.4, 0.7],
        [0, 0.55],
      ],
      -0.02,
      0.02,
    )
      .rotateY(Math.PI / 2)
      .translate(0, 0.12, -1.9),
  );
  let headMesh = head.build();
  headMesh.position.set(0, tall + 0.42, 0);

  let rotor = new $p({ white: J(farmColours.trim, { side: 2 }), red: J(farmColours.red, { side: 2 }), hub: J(farmColours.metal) }),
    blades = 18;
  for (let i = 0; i < blades; i++)
    rotor.add(
      i % 3 ? `white` : `red`,
      Y(
        new BoxGeometry(0.36, 1.35, 0.025)
          .rotateY(0.45)
          .translate(0, 1.12, 0)
          .rotateZ((i / blades) * Math.PI * 2),
      ),
    );
  rotor.add(
    `hub`,
    Z(0.16, 0.16, 0.3, 0, 0, 0, 10).rotateX(Math.PI / 2),
    Y(new TorusGeometry(0.48, 0.025, 4, 28)),
    Y(new TorusGeometry(1.75, 0.03, 4, 40)),
  );
  let rotorMesh = rotor.build();
  rotorMesh.position.set(0, 0, 0.62);
  headMesh.add(rotorMesh);

  // cần bơm chạy lên xuống giữa tháp
  let rod = new Mesh(Z(0.03, 0.03, tall - 0.2, 0, (tall - 0.2) / 2 + 0.2, 0, 6), J(farmColours.metal));
  rod.castShadow = !0;
  group.add(headMesh, rod);

  let ground = Lf(x, z),
    seed = x * 0.37 + z * 0.11;
  group.position.set(x, ground - 0.05, z);
  group.rotation.y = rotation;
  group.userData.solids = [{ x, z, r: 1.5 }];
  group.userData.update = (t) => {
    let gust = 0.75 + 0.25 * Math.sin(t * 0.21 + seed) + 0.12 * Math.sin(t * 0.83 + seed * 2),
      spin = t * 2.4 * gust;
    rotorMesh.rotation.z = -spin;
    headMesh.rotation.y = Math.sin(t * 0.07 + seed) * 0.35;
    rod.position.y = Math.sin(spin) * 0.12;
  };
  return group;
}

// Khinh khí cầu: trôi chậm một vòng lớn trên trời, nhấp nhô và có lửa đốt.
function farmBalloon({
  x,
  z,
  height = 34,
  radius = 30,
  speed = 0.012,
  phase = 0,
  scale = 1,
  colours: [first, second] = [farmColours.red, farmColours.trim],
}) {
  let skin = new $p({
      a: J(first),
      b: J(second),
      basket: Vp(`#a7744c`, `y`, 0.14, 0.2),
      rim: J(farmColours.darkWood),
      rope: J(`#e9d9b4`),
      burner: J(farmColours.metal),
    }),
    profile = [
      [0.55, 0],
      [1.4, 1.2],
      [2.6, 2.8],
      [3.3, 4.4],
      [3.5, 5.6],
      [3.3, 6.8],
      [2.7, 7.8],
      [1.7, 8.5],
      [0.6, 8.85],
      [0, 8.9],
    ],
    gores = 12;
  for (let i = 0; i < gores; i++)
    skin.add(i % 2 ? `a` : `b`, farmLathe(profile, 3, (i / gores) * Math.PI * 2, (Math.PI * 2) / gores));
  skin.add(`basket`, X(1.1, 0.85, 1.1, 0, -2.25, 0));
  skin.add(`rim`, X(1.2, 0.12, 1.2, 0, -1.8, 0), X(1.16, 0.08, 1.16, 0, -2.66, 0));
  for (let sx of [-1, 1])
    for (let sz of [-1, 1]) skin.add(`rope`, farmBeam([sx * 0.52, -1.78, sz * 0.52], [sx * 0.4, 0.05, sz * 0.4], 0.018, 4));
  skin.add(`burner`, Z(0.2, 0.24, 0.3, 0, -1.05, 0, 10));
  let balloon = skin.build({ receive: !1 }),
    flame = new Mesh(
      Y(new ConeGeometry(0.16, 0.6, 8).translate(0, 0.3, 0)),
      new MeshBasicMaterial({ color: `#ffb24d` }),
    );
  flame.position.y = -0.9;
  balloon.add(flame);
  balloon.scale.setScalar(scale);
  balloon.userData.update = (t) => {
    let a = t * speed + phase;
    balloon.position.set(
      x + Math.cos(a) * radius,
      height + Math.sin(t * 0.27 + phase * 3) * 1.6,
      z + Math.sin(a) * radius * 0.75,
    );
    balloon.rotation.set(Math.sin(t * 0.4 + phase) * 0.025, t * 0.04 + phase, Math.cos(t * 0.33 + phase) * 0.025);
    let burst = Math.max(0, Math.sin(t * 0.9 + phase * 5)) ** 6;
    flame.visible = burst > 0.05;
    flame.scale.set(0.7 + burst * 0.5, 0.4 + burst * 1.2, 0.7 + burst * 0.5);
  };
  balloon.userData.update(0);
  return balloon;
}

// Bù nhìn đội nón lá, khẽ đung đưa trong gió.
function farmScarecrow({ x, z, rotation = 0 }) {
  let body = new $p({
      post: J(farmColours.darkWood),
      shirt: J(`#d9644f`),
      patch: J(farmColours.blue),
      straw: Vp(farmColours.straw, `y`, 0.09, 0.14),
      head: J(`#e9d9b4`),
      eye: J(`#4a3a35`),
      hat: Vp(`#ead39a`, `y`, 0.07, 0.12),
    }),
    side = (s) => s * 0.78;
  body.add(`post`, Z(0.05, 0.06, 2.3, 0, 1, 0, 6), X(1.7, 0.07, 0.07, 0, 1.5, 0));
  body.add(`shirt`, X(0.56, 0.66, 0.28, 0, 1.35, 0), X(1.3, 0.22, 0.24, 0, 1.5, 0));
  body.add(`patch`, X(0.18, 0.16, 0.02, 0.12, 1.25, 0.145), X(0.16, 0.12, 0.02, -0.42, 1.5, 0.125));
  body.add(`straw`, Z(0.14, 0.32, 0.42, 0, 0.86, 0, 9));
  for (let s of [-1, 1]) body.add(`straw`, Y(new ConeGeometry(0.13, 0.26, 7).rotateZ((-s * Math.PI) / 2).translate(side(s), 1.5, 0)));
  body.add(`head`, Q(0.22, 0, 1.92, 0, 1, 1.05, 1, 12));
  for (let s of [-1, 1]) body.add(`eye`, Q(0.032, s * 0.08, 1.96, 0.2, 1, 1, 0.6, 6));
  body.add(`hat`, Y(new ConeGeometry(0.44, 0.3, 18).translate(0, 2.24, 0)));
  let mesh = body.build(),
    seed = x * 0.5 + z;
  mesh.position.set(x, Lf(x, z) - 0.1, z);
  mesh.rotation.y = rotation;
  mesh.userData.solids = [{ x, z, r: 0.3 }];
  mesh.userData.update = (t) => {
    mesh.rotation.z = Math.sin(t * 1.1 + seed) * 0.025;
    mesh.rotation.x = Math.sin(t * 0.7 + seed) * 0.015;
  };
  return mesh;
}

// Đống rơm kiểu làng quê: rơm vun tròn quanh một cây cột, đỉnh nhô cọc gỗ.
function farmHaystack({ x, z, scale = 1, rotation = 0 }) {
  let pile = new $p({
    straw: Vp(farmColours.straw, `y`, 0.18, 0.12),
    top: Vp(`#cda35d`, `y`, 0.14, 0.14),
    pole: J(farmColours.darkWood),
  });
  pile.add(
    `straw`,
    farmLathe(
      [
        [0, -0.3],
        [1.55, -0.3],
        [1.65, 0.4],
        [1.55, 1.2],
        [1.2, 1.95],
      ],
      18,
    ),
  );
  pile.add(
    `top`,
    farmLathe(
      [
        [1.2, 1.95],
        [0.6, 2.55],
        [0.12, 2.9],
        [0, 2.95],
      ],
      18,
    ),
  );
  pile.add(`pole`, Z(0.05, 0.07, 1.1, 0, 3.15, 0, 6));
  // vài nắm rơm rơi quanh chân
  for (let i = 0; i < 5; i++) {
    let a = i * 1.3 + 0.4;
    pile.add(`straw`, Q(0.32, Math.cos(a) * 1.75, -0.05, Math.sin(a) * 1.75, 1.2, 0.25, 0.8, 7).rotateY(a * 0.3));
  }
  let mesh = pile.build();
  mesh.scale.setScalar(scale);
  mesh.position.set(x, Lf(x, z) - 0.05, z);
  mesh.rotation.set(0.03, rotation, -0.02);
  mesh.userData.solids = [{ x, z, r: 1.6 * scale }];
  return mesh;
}

// Giếng nước: thành đá tròn, mái rạ nhỏ, trục quay và gầu.
function farmWell({ x, z, rotation = 0 }) {
  let well = new $p({
    stone: Vp(farmColours.stone, `y`, 0.24, 0.16),
    water: J(farmColours.water),
    wood: J(farmColours.wood),
    roof: Vp(`#e0bb74`, `x`, 0.16, 0.12),
    rope: J(`#e9d9b4`),
    bucket: J(farmColours.darkWood),
  });
  well.add(
    `stone`,
    farmLathe(
      [
        [0.72, -0.3],
        [1, -0.3],
        [1, 0.82],
        [0.94, 0.9],
        [0.78, 0.9],
        [0.72, 0.82],
        [0.72, -0.3],
      ],
      20,
    ),
  );
  well.add(`water`, Y(new CircleGeometry(0.72, 20).rotateX(-Math.PI / 2).translate(0, 0.3, 0)));
  for (let s of [-1, 1]) well.add(`wood`, X(0.14, 2.2, 0.14, s * 0.86, 1.1, 0));
  for (let s of [-1, 1]) well.add(`roof`, Y(new BoxGeometry(2.3, 0.08, 1.05).rotateX(s * 0.62).translate(0, 2.45, s * 0.42)));
  well.add(`wood`, X(2.3, 0.1, 0.1, 0, 2.74, 0));
  well.add(
    `wood`,
    Z(0.06, 0.06, 1.8, 0, 0, 0, 8).rotateZ(Math.PI / 2).translate(0, 1.75, 0),
    X(0.06, 0.32, 0.06, 1.0, 1.62, 0),
    X(0.06, 0.06, 0.2, 1.0, 1.48, 0.08),
  );
  well.add(`rope`, Z(0.015, 0.015, 0.55, 0, 1.47, 0, 4));
  well.add(`bucket`, Z(0.17, 0.13, 0.24, 0, 1.08, 0, 10), X(0.32, 0.02, 0.02, 0, 1.24, 0));
  let mesh = well.build();
  mesh.position.set(x, Lf(x, z) - 0.05, z);
  mesh.rotation.y = rotation;
  mesh.userData.solids = [{ x, z, r: 1.05 }];
  return mesh;
}
