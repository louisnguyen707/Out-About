# Đóng góp cho Rong Chơi

Cảm ơn bạn đã muốn góp tay. Tài liệu này nói cách sửa code, build, kiểm tra và gửi thay đổi.
Hãy đọc [README.md](README.md) trước để biết cách chạy game và cấu trúc thư mục.

## Quy trình làm việc

1. Tạo nhánh mới từ `main`, ví dụ `fix/cau-ca-mat-phao` hoặc `feat/ban-do-moi`.
2. Sửa code trong `src/`.
3. Chạy `npm run build -- --dev` khi đang sửa cho dễ đọc lỗi. Chạy `npm run build` (bản nén) trước khi commit.
4. Mở `http://localhost:8000/` và kiểm tra (xem phần [Kiểm tra trước khi gửi](#kiểm-tra-trước-khi-gửi)).
5. Commit cả mã nguồn lẫn các file do build tạo ra, rồi mở pull request.

## Những điều cần biết về mã nguồn

### Thứ tự ghép file

Các file trong `src/` không `import` lẫn nhau. `tools/build.mjs` ghép chúng nối tiếp theo thứ tự trong
`src/order.json` thành một file duy nhất, nên mọi file dùng chung một phạm vi.

- File mới phải được thêm vào `src/order.json`, đặt **sau** mọi file mà nó dùng biến. Nếu quên, build sẽ
  in cảnh báo `! … không có trong src/order.json` và bỏ qua file đó.
- Không đổi thứ tự sẵn có trong `order.json` nếu chưa chắc. Một biến dùng trước khi khai báo sẽ gây lỗi
  `ReferenceError` lúc chạy, không phải lúc build.
- Vì cùng một phạm vi, tên biến cấp cao nhất phải khác nhau trên **toàn bộ** `src/`. Trước khi đặt tên mới,
  hãy tìm xem tên đó đã có chưa.

### Đặt lại tên cho dễ đọc

Phần lớn tên trong code vẫn là tên ngắn do trình rút gọn đặt (`j_`, `U3`, `e`, `t`…). Đổi chúng thành tên có
nghĩa là một đóng góp rất được hoan nghênh. Khi làm:

- Đổi tên ở mọi chỗ dùng trong toàn bộ `src/`, không chỉ trong một file.
- Chỉ đổi tên trong một commit, không trộn với thay đổi hành vi, để người xem dễ kiểm tra.
- Build lại và chơi thử phần liên quan sau khi đổi.

### File không được sửa tay

| File | Lý do |
|---|---|
| `assets/index.js` | Do `npm run build` tạo ra. Mọi thay đổi phải làm trong `src/`. |
| Danh sách `FILES` trong `index.html` | Build tự cập nhật `size` và `weight` theo file thật. |
| `src/vendor/` | Mã của three.js. Chỉ sửa khi nâng cấp three.js. |
| `backup/` | Bản build gốc, giữ để đối chiếu. |

### Chữ hiển thị trong game

Toàn bộ chữ nằm trong `src/text/index.js`, gồm hai phần `vi` và `en`. Khi thêm hoặc sửa một câu, hãy cập
nhật **cả hai** ngôn ngữ. Không viết chữ thẳng vào code giao diện.

Chữ trên màn hình tải nằm riêng trong `WORDS` ở `index.html`, vì màn hình này chạy trước khi game được tải.

### Model nhân vật và tài nguyên

- Màn hình tải đòi đúng số byte của từng file trong `FILES`. Sau khi thêm hoặc thay bất kỳ file nào trong
  `assets/`, hãy chạy `npm run build` để cập nhật lại kích thước, nếu không game sẽ kẹt ở màn hình tải.
- Model nhân vật ở định dạng `.bin` riêng của game, được mô tả ở đầu `tools/make_placeholder_models.py`.
  Chạy `python3 tools/make_placeholder_models.py` để tạo lại các model tạm.
- Tên khớp (joint) trong model phải trùng với tên mà code cử động trong `src/characters/` dùng.
- Để nhờ AI dựng model, dùng các prompt trong `tools/gemini-prompt.md` hoặc `tools/blender-prompts.md`.
  Lưu ý: chưa có script chuyển `.glb` từ Blender sang `.bin`.
- Chỉ thêm font, hình và âm thanh mà bạn có quyền dùng. Ghi rõ nguồn và giấy phép trong pull request.

### Định dạng code

Repo chưa có file cấu hình Prettier. Đừng chạy Prettier cho cả file hay cả thư mục, vì nó sẽ đổi định dạng
hàng nghìn dòng và làm diff khó đọc. Hãy viết theo phong cách của code xung quanh: thụt lề 2 dấu cách, dấu
chấm phẩy, chú thích bằng tiếng Việt.

## Kiểm tra trước khi gửi

Repo chưa có test tự động, nên hãy chơi thử phần bạn đã sửa:

- [ ] `npm run build` chạy không lỗi và không có cảnh báo mới.
- [ ] Console của DevTools không có lỗi mới.
- [ ] Chơi được trên cả hai bản đồ: `?map=meadow` và `?map=cliff`.
- [ ] Chữ hiển thị đúng ở cả `?lang=vi` và `?lang=en`.
- [ ] Nếu sửa phần đồ hoạ: thử `?quality=phone` và vài giá trị `?env=` (`morning`, `dusk`, `rain`…).
- [ ] Nếu sửa giao diện hoặc điều khiển: thử trên điện thoại hoặc chế độ giả lập thiết bị cảm ứng.

## Commit và pull request

- Mỗi commit làm một việc. Tiêu đề ngắn gọn, nói thay đổi đó làm gì, ví dụ `Sửa phao câu không chìm khi cá cắn`.
- Commit `assets/index.js` và `index.html` đã build cùng với thay đổi trong `src/`, để bản trên `main` luôn
  chạy được ngay.
- Trong pull request, ghi rõ bạn đã thay đổi gì, vì sao, và đã kiểm tra những gì. Với thay đổi về hình ảnh,
  hãy kèm ảnh chụp màn hình hoặc video ngắn.
- Không commit `node_modules/`, `.DS_Store` hay file chứa khoá bí mật.
