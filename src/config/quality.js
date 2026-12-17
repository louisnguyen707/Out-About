// Mức chất lượng đồ hoạ (high, medium, phone): độ phân giải, bóng đổ, mật độ cỏ.
// (Tách tự động từ bundle đã build. Tên của three.js như Vector3, Mesh là tên gốc; các tên ngắn khác do trình rút gọn đặt.)

var o = {
  high: {
    pixelRatio: 1.5,
    shadowMap: 4096,
    nearGrass: 78,
    farGrass: 9.2,
    sprigs: 1.9,
    reflection: 1024,
    chart: 1536,
  },
  medium: {
    pixelRatio: 1.15,
    shadowMap: 3072,
    nearGrass: 56,
    farGrass: 8,
    sprigs: 1.5,
    reflection: 768,
    chart: 1280,
  },
  phone: {
    pixelRatio: 1.7,
    shadowMap: 2048,
    nearGrass: 40,
    farGrass: 6.5,
    sprigs: 1.1,
    reflection: 512,
    chart: 1024,
  },
  low: {
    pixelRatio: 0.9,
    shadowMap: 2048,
    nearGrass: 34,
    farGrass: 6.5,
    sprigs: 1,
    reflection: 512,
    chart: 1024,
  },
};
