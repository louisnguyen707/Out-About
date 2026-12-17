// Build game từ src/ ra assets/index.js và cập nhật danh sách FILES trong index.html.
//
// Mã nguồn trong src/ chung một phạm vi (scope) như bundle gốc: các file không import
// lẫn nhau mà được ghép nối tiếp theo đúng thứ tự trong src/order.json. Một biến khai
// báo ở file trước dùng được ở mọi file sau. Thêm file mới thì nhớ ghi vào order.json.
//
// Chạy: npm run build            (nén gọn, dùng để chơi thật)
//       npm run build -- --dev   (không nén, dễ đọc lỗi trong DevTools)
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const OUT = '/assets/index.js';
const PAGE = path.join(ROOT, 'index.html');
const dev = process.argv.includes('--dev');

// 1. ghép src/ theo thứ tự
const order = JSON.parse(fs.readFileSync(path.join(SRC, 'order.json'), 'utf8'));
const listed = new Set(order);
for (const file of fs.readdirSync(SRC, { recursive: true }))
  if (file.endsWith('.js') && !listed.has(file.split(path.sep).join('/')))
    console.warn(`! ${file} không có trong src/order.json nên không được build`);
const joined = order
  .map((file) => `// ---- src/${file}\n${fs.readFileSync(path.join(SRC, file), 'utf8')}`)
  .join('\n');

// 2. kiểm tra cú pháp và nén
const { code, warnings } = await esbuild.transform(joined, {
  loader: 'js',
  format: 'esm',
  target: 'esnext',
  charset: 'utf8',
  minify: !dev,
  legalComments: 'none',
  sourcefile: 'src (ghép theo order.json)',
});
for (const w of warnings) console.warn(`! ${w.text}`);
fs.writeFileSync(path.join(ROOT, OUT), code);

// 3. bộ tải trong index.html đòi đúng số byte của từng file: cập nhật cho khớp
const page = fs.readFileSync(PAGE, 'utf8');
const found = /const FILES = (\[[\s\S]*?\]);\s*const MAIN = "([^"]*)";/.exec(page);
if (!found) throw new Error('Không tìm thấy FILES và MAIN trong index.html');
const files = JSON.parse(found[1]);
for (const f of files) {
  const bytes = fs.readFileSync(path.join(ROOT, f.url));
  f.size = bytes.length;
  // weight: số byte thật sự đi qua mạng; JS được nén gzip khi gửi, .bin thì đã nén sẵn
  f.weight = f.url.endsWith('.js') ? zlib.gzipSync(bytes, { level: 9 }).length : bytes.length;
}
const indent = '            ';
const list = JSON.stringify(files, null, 4).replace(/\n/g, `\n${indent}`);
const updated = page.replace(found[0], `const FILES = ${list};\n${indent}const MAIN = "${OUT}";`);
if (updated !== page) fs.writeFileSync(PAGE, updated);

const main = files.find((f) => f.url === OUT);
console.log(
  `${OUT}: ${(main?.size / 1024).toFixed(0)} KB (gzip ${(main?.weight / 1024).toFixed(0)} KB)` +
    `${dev ? ', không nén' : ''}, từ ${order.length} file trong src/`,
);
