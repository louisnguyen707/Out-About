# Rong Chơi (Out & About)

## Chạy

```sh
npm install        # lần đầu: esbuild, prettier, acorn
npm run build      # src/ -> assets/index.js, cập nhật FILES trong index.html
npm run serve      # rồi mở http://localhost:8000/
```

`npm run build -- --dev` build bản không nén, dễ đọc lỗi trong DevTools.

Tham số địa chỉ: `?map=cliff` (Vách Mây Chiều), `?lang=vi|en`, `?quality=high|medium|phone`.

## Mã nguồn `src/`

`src/` được tách tự động từ bundle đã build. Mọi tên của three.js (`Vector3`, `Mesh`, `MathUtils`,
`LinearFilter`…) đã được đổi lại đúng tên gốc trong mã nguồn three r172, cả trong `vendor/` lẫn trong code game.
Các tên khác của game (hàm, hằng số, biến cục bộ) vẫn là tên ngắn do trình rút gọn đặt. Tên file và dòng mô tả
đầu mỗi file cho biết phần đó làm gì.

**Lưu ý quan trọng:** các file không `import` lẫn nhau. Chúng dùng chung một phạm vi và được ghép nối tiếp
theo thứ tự trong `src/order.json`, giống hệt bundle gốc. Biến khai báo ở file trước dùng được ở file sau,
và đổi thứ tự trong `order.json` có thể làm game hỏng.

| Thư mục | Nội dung |
|---|---|
| `vendor/` | three.js r172 và hai phần từ `three/examples` (BufferGeometryUtils, Reflector) |
| `config/` | ánh sáng theo môi trường, mức chất lượng đồ hoạ |
| `world/` | bản đồ, địa hình, nước, cỏ, hoa, cây, bầu trời, toà nhà (`buildings/`), đồ vật (`props/`), cảnh Vách Mây (`cliff/`) |
| `characters/` | model, dáng đi, tay, nhân vật và thú cưng |
| `fishing/`, `bow/`, `train/`, `swimming.js` | các hoạt động: câu cá, bắn cung, đi tàu, bơi |
| `ui/` | giao diện: HUD, bản đồ, chat, thẻ tên, cần điều khiển cảm ứng |
| `net/` | chơi nhiều người: kết nối, gói tin, người chơi khác |
| `audio/` | nhạc nền và hiệu ứng âm thanh |
| `render/`, `controls/` | kết xuất, vật liệu, camera, điều khiển |
| `text/index.js` | toàn bộ chữ tiếng Việt và tiếng Anh |
| `game.js`, `main.js` | lắp ráp game và điểm vào |

Bản build gốc trước khi tách nằm trong `backup/`.
# Out-About
