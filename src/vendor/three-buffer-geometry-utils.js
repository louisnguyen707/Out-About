// three/examples BufferGeometryUtils: mergeGeometries, mergeVertices.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

function mergeGeometries(e, t = !1) {
  let n = e[0].index !== null,
    r = new Set(Object.keys(e[0].attributes)),
    i = new Set(Object.keys(e[0].morphAttributes)),
    a = {},
    o = {},
    s = e[0].morphTargetsRelative,
    c = new BufferGeometry(),
    l = 0;
  for (let u = 0; u < e.length; ++u) {
    let d = e[u],
      f = 0;
    if (n !== (d.index !== null))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
            u +
            `. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`,
        ),
        null
      );
    for (let e in d.attributes) {
      if (!r.has(e))
        return (
          console.error(
            `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
              u +
              `. All geometries must have compatible attributes; make sure "` +
              e +
              `" attribute exists among all geometries, or in none of them.`,
          ),
          null
        );
      (a[e] === void 0 && (a[e] = []), a[e].push(d.attributes[e]), f++);
    }
    if (f !== r.size)
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
            u +
            `. Make sure all geometries have the same number of attributes.`,
        ),
        null
      );
    if (s !== d.morphTargetsRelative)
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
            u +
            `. .morphTargetsRelative must be consistent throughout all geometries.`,
        ),
        null
      );
    for (let e in d.morphAttributes) {
      if (!i.has(e))
        return (
          console.error(
            `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
              u +
              `.  .morphAttributes must be consistent throughout all geometries.`,
          ),
          null
        );
      (o[e] === void 0 && (o[e] = []), o[e].push(d.morphAttributes[e]));
    }
    if (t) {
      let e;
      if (n) e = d.index.count;
      else if (d.attributes.position !== void 0) e = d.attributes.position.count;
      else
        return (
          console.error(
            `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
              u +
              `. The geometry must have either an index or a position attribute`,
          ),
          null
        );
      (c.addGroup(l, e, u), (l += e));
    }
  }
  if (n) {
    let t = 0,
      n = [];
    for (let r = 0; r < e.length; ++r) {
      let i = e[r].index;
      for (let e = 0; e < i.count; ++e) n.push(i.getX(e) + t);
      t += e[r].attributes.position.count;
    }
    c.setIndex(n);
  }
  for (let e in a) {
    let t = mergeAttributes(a[e]);
    if (!t)
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ` +
            e +
            ` attribute.`,
        ),
        null
      );
    c.setAttribute(e, t);
  }
  for (let e in o) {
    let t = o[e][0].length;
    if (t === 0) break;
    ((c.morphAttributes = c.morphAttributes || {}), (c.morphAttributes[e] = []));
    for (let n = 0; n < t; ++n) {
      let t = [];
      for (let r = 0; r < o[e].length; ++r) t.push(o[e][r][n]);
      let r = mergeAttributes(t);
      if (!r)
        return (
          console.error(
            `THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ` +
              e +
              ` morphAttribute.`,
          ),
          null
        );
      c.morphAttributes[e].push(r);
    }
  }
  return c;
}
function mergeAttributes(e) {
  let t,
    n,
    r,
    i = -1,
    a = 0;
  for (let o = 0; o < e.length; ++o) {
    let s = e[o];
    if ((t === void 0 && (t = s.array.constructor), t !== s.array.constructor))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`,
        ),
        null
      );
    if ((n === void 0 && (n = s.itemSize), n !== s.itemSize))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`,
        ),
        null
      );
    if ((r === void 0 && (r = s.normalized), r !== s.normalized))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`,
        ),
        null
      );
    if ((i === -1 && (i = s.gpuType), i !== s.gpuType))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`,
        ),
        null
      );
    a += s.count * n;
  }
  let o = new t(a),
    s = new BufferAttribute(o, n, r),
    c = 0;
  for (let t = 0; t < e.length; ++t) {
    let r = e[t];
    if (r.isInterleavedBufferAttribute) {
      let e = c / n;
      for (let t = 0, i = r.count; t < i; t++)
        for (let i = 0; i < n; i++) {
          let n = r.getComponent(t, i);
          s.setComponent(t + e, i, n);
        }
    } else o.set(r.array, c);
    c += r.count * n;
  }
  return (i !== void 0 && (s.gpuType = i), s);
}
function mergeVertices(e, t = 1e-4) {
  t = Math.max(t, 2 ** -52);
  let n = {},
    r = e.getIndex(),
    i = e.getAttribute(`position`),
    a = r ? r.count : i.count,
    o = 0,
    s = Object.keys(e.attributes),
    c = {},
    l = {},
    u = [],
    d = [`getX`, `getY`, `getZ`, `getW`],
    f = [`setX`, `setY`, `setZ`, `setW`];
  for (let t = 0, n = s.length; t < n; t++) {
    let n = s[t],
      r = e.attributes[n];
    c[n] = new r.constructor(new r.array.constructor(r.count * r.itemSize), r.itemSize, r.normalized);
    let i = e.morphAttributes[n];
    i &&
      (l[n] || (l[n] = []),
      i.forEach((e, t) => {
        let r = new e.array.constructor(e.count * e.itemSize);
        l[n][t] = new e.constructor(r, e.itemSize, e.normalized);
      }));
  }
  let p = t * 0.5,
    m = 10 ** Math.log10(1 / t),
    h = p * m;
  for (let t = 0; t < a; t++) {
    let i = r ? r.getX(t) : t,
      a = ``;
    for (let t = 0, n = s.length; t < n; t++) {
      let n = s[t],
        r = e.getAttribute(n),
        o = r.itemSize;
      for (let e = 0; e < o; e++) a += `${~~(r[d[e]](i) * m + h)},`;
    }
    if (a in n) u.push(n[a]);
    else {
      for (let t = 0, n = s.length; t < n; t++) {
        let n = s[t],
          r = e.getAttribute(n),
          a = e.morphAttributes[n],
          u = r.itemSize,
          p = c[n],
          m = l[n];
        for (let e = 0; e < u; e++) {
          let t = d[e],
            n = f[e];
          if ((p[n](o, r[t](i)), a)) for (let e = 0, r = a.length; e < r; e++) m[e][n](o, a[e][t](i));
        }
      }
      ((n[a] = o), u.push(o), o++);
    }
  }
  let g = e.clone();
  for (let t in e.attributes) {
    let e = c[t];
    if (
      (g.setAttribute(t, new e.constructor(e.array.slice(0, o * e.itemSize), e.itemSize, e.normalized)),
      t in l)
    )
      for (let e = 0; e < l[t].length; e++) {
        let n = l[t][e];
        g.morphAttributes[t][e] = new n.constructor(
          n.array.slice(0, o * n.itemSize),
          n.itemSize,
          n.normalized,
        );
      }
  }
  return (g.setIndex(u), g);
}
