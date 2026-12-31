# Portfolio của Trương Công Quốc Thái

## Mục tiêu
Portfolio cá nhân song ngữ Việt/Anh, giới thiệu dự án, kinh nghiệm và kỹ năng của một AI Engineer (LLM Agents, RAG) với nhà tuyển dụng. Web tĩnh: Astro 7, TypeScript strict, Tailwind CSS v4.

## Lệnh
Cần Node >= 22 và pnpm.
- `pnpm install`: cài thư viện
- `pnpm dev`: chạy local tại http://localhost:4321
- `pnpm build`: kiểm tra type (`astro check`) rồi build ra `dist/`
- `pnpm preview`: xem bản đã build

## Cấu trúc
- `src/site.config.ts`: domain (`SITE.url`, nơi duy nhất khai báo), tên, email, mạng xã hội, menu
- `src/data/translations.json`: nội dung hiển thị, gồm hai nhánh `vi` và `en`
- `src/content/project/`, `src/content/blog/`: metadata (ngày, tags, repo) của dự án và bài viết
- `src/pages/`: các trang, và `robots.txt.ts`
- `src/components/`, `src/layouts/`: thành phần giao diện và khung trang
- `src/styles/global.css`: màu sắc và cấu hình Tailwind
- `public/`: favicon, manifest, ảnh og

## Lưu ý
- Trang dự án và bài viết hiển thị nội dung từ `translations.json`, không phải từ phần thân file Markdown.
- Thêm dự án hoặc bài viết: tạo file `.md`, rồi thêm mục có key trùng tên file vào cả `vi` và `en`. Thiếu key thì build lỗi.

## Quy tắc
- Giữ Astro, không chuyển sang Next.js hay framework khác.
- Mọi nội dung hiển thị phải có cả tiếng Việt và tiếng Anh, cùng ý nghĩa. Dùng component `Translate`.
- Không bịa thông tin về tôi: số liệu, giải thưởng, kinh nghiệm, chứng chỉ, link. Thiếu thì hỏi.
- Hỏi trước khi thêm thư viện.
- Chỉ commit khi `pnpm build` đã đạt.
