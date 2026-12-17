// Người chơi khác: bộ đệm vị trí và nội suy chuyển động.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var H_ = class {
  list = [];
  offset = 1 / 0;
  heard = 0;
  clock = 0;
  get empty() {
    return !this.list.length;
  }
  clear() {
    ((this.list = []), (this.offset = 1 / 0));
  }
  push(e, t) {
    (t - this.heard > z_ && this.clear(), (this.heard = t));
    let n = this.list.at(-1);
    if (!n) e.time += 65536;
    else {
      let t = (e.time - n.time) & 65535;
      if (t >= 32768) return;
      e.time = n.time + t;
    }
    let r = t - e.time;
    ((this.offset = r < this.offset || Math.abs(r - this.offset) > 2e3 ? r : U(this.offset, r, 0.02)),
      n &&
        e.time - n.time > (n.speed < 0.2 ? I_ : L_) &&
        this.list.push({ ...n, time: e.time - R_, speed: 0 }),
      this.list.push(e),
      this.list.length > 40 && this.list.shift());
  }
  sample(e, t) {
    let n = e - this.offset - M_ - (this.clock + t);
    this.clock += t + (Math.abs(n) > F_ ? n : n * P_);
    let r = this.clock;
    for (; this.list.length > 2 && this.list[1].time <= r;) this.list.shift();
    let [i, a] = this.list;
    if (!a || r <= i.time) return this.coast(i, r);
    if (r >= a.time) return this.coast(a, r);
    if (Math.hypot(a.x - i.x, a.z - i.z) > B_ || (i.doing ^ a.doing) & 2) return i;
    let o = (r - i.time) / Math.max(a.time - i.time, 1);
    return {
      x: U(i.x, a.x, o),
      z: U(i.z, a.z, o),
      yaw: V_(i.yaw, a.yaw, o),
      speed: U(i.speed, a.speed, o),
      up: U(i.up, a.up, o),
      doing: i.doing,
    };
  }
  coast(e, t) {
    let n = H(t - e.time, 0, N_) / 1e3;
    return {
      x: e.x + Math.sin(e.yaw) * e.speed * n,
      z: e.z + Math.cos(e.yaw) * e.speed * n,
      yaw: e.yaw,
      speed: t - e.time > N_ ? 0 : e.speed,
      up: e.up,
      doing: e.doing,
    };
  }
};
var U_ = (e) => document.getElementById(e);
var W_ = 60;
var G_ = 0.1;
var K_ = 0.5;
var q_ = 2;
var J_ = 3;
var Y_ = 1.42;
var X_ = 34;
var Z_ = 26;
