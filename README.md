# Rong Chơi (Out & About)

Một thế giới 3D nhỏ để dạo chơi cùng bạn bè ngay trên trình duyệt: thả diều trên đồi, đi tàu hơi nước,
câu cá, bơi ở đầm sen, bắn cung và ngắm hoàng hôn trên biển mây. Game viết bằng JavaScript thuần trên
three.js r172, không dùng framework, có cả tiếng Việt và tiếng Anh.

## Chạy thử

Cần Node.js 18 trở lên và Python 3.

```sh
npm install        # lần đầu: cài esbuild, prettier, acorn
npm run build      # ghép src/ thành assets/index.js và cập nhật FILES trong index.html
npm run serve      # rồi mở http://localhost:8000/
```

`npm run build -- --dev` tạo bản không nén, dễ đọc lỗi trong DevTools.

`npm run serve` chỉ phục vụ file tĩnh. Phần chơi nhiều người kết nối WebSocket tới `/room`, mà máy chủ
này không có trong repo. Vì vậy khi chạy ở máy mình, game vẫn chơi được một mình nhưng không thấy người
chơi khác.

### Tham số trên địa chỉ

| Tham số | Giá trị | Tác dụng |
|---|---|---|
| `map` | `meadow` (mặc định), `cliff` | Chọn bản đồ: Đồng Cỏ hoặc Vách Mây Chiều |
| `lang` | `vi`, `en` | Chọn ngôn ngữ (mặc định theo lựa chọn đã lưu hoặc theo trình duyệt) |
| `quality` | `high`, `medium`, `phone` | Mức đồ hoạ (mặc định tự chọn theo thiết bị) |
| `env` | `clear`, `morning`, `sunset`, `dusk`, `rain` | Ánh sáng và thời tiết |
| `t` | số giây | Nhảy tới thời điểm đó của đoạn phim mở đầu, bỏ qua màn hình tiêu đề |

Ví dụ: `http://localhost:8000/?map=cliff&env=sunset&lang=en`

## Cấu trúc thư mục

| Đường dẫn | Nội dung |
|---|---|
| `src/` | Mã nguồn game (xem bên dưới) |
| `assets/` | Font, hình, model nhân vật (`.bin`), CSS, và `index.js` do `npm run build` tạo ra |
| `index.html` | Trang game, gồm màn hình tải và danh sách file cần tải (`FILES`) |
| `tools/build.mjs` | Script build |
| `tools/make_placeholder_models.py` | Tạo model nhân vật tạm bằng khối hình đơn giản, ghi ra `assets/*.bin` |
| `tools/*-prompt*.md` | Prompt để nhờ AI dựng model nhân vật (Blender, Gemini) |
| `backup/` | Bản build gốc trước khi tách mã nguồn |

## Mã nguồn `src/`

`src/` được tách tự động từ bundle đã build. Mọi tên của three.js (`Vector3`, `Mesh`, `MathUtils`…) đã được
đổi về đúng tên gốc, cả trong `vendor/` lẫn trong code game. Các tên khác (hàm, hằng số, biến) phần lớn vẫn
là tên ngắn do trình rút gọn đặt, như `j_` hay `U3`. Tên file và dòng chú thích đầu mỗi file cho biết phần
đó làm gì.

> **Quan trọng:** các file không `import` lẫn nhau. Chúng dùng chung một phạm vi và được ghép nối tiếp
> theo thứ tự trong `src/order.json`. Biến khai báo ở file trước dùng được ở file sau, nên đổi thứ tự trong
> `order.json` có thể làm hỏng game. File mới phải được thêm vào `order.json` thì mới được build.

| Thư mục | Nội dung |
|---|---|
| `vendor/` | three.js r172 và hai phần từ `three/examples` (BufferGeometryUtils, Reflector) |
| `config/` | Ánh sáng theo môi trường, mức chất lượng đồ hoạ |
| `world/` | Bản đồ, địa hình, nước, cỏ, hoa, cây, bầu trời, toà nhà (`buildings/`), đồ vật (`props/`), cảnh Vách Mây (`cliff/`) |
| `characters/` | Model, dáng đi, tay, nhân vật và thú cưng |
| `fishing/`, `bow/`, `train/`, `swimming.js` | Các hoạt động: câu cá, bắn cung, đi tàu, bơi |
| `ui/` | Giao diện: HUD, bản đồ, chat, thẻ tên, cần điều khiển cảm ứng |
| `net/`, `people.js` | Chơi nhiều người: kết nối, gói tin, người chơi khác |
| `audio/` | Nhạc nền và hiệu ứng âm thanh |
| `render/`, `controls/` | Kết xuất, vật liệu, camera, điều khiển |
| `text/index.js` | Toàn bộ chữ tiếng Việt và tiếng Anh |
| `film.js` | Đoạn phim mở đầu |
| `game.js`, `main.js` | Lắp ráp game và điểm vào |

## Đóng góp

Xem [CONTRIBUTING.md](CONTRIBUTING.md).
