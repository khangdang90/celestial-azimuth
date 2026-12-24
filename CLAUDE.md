# Celestial Azimuth

App PWA chạy offline, tính phương vị thiên thể (Zn), độ cao (Hc) và sai số la bàn. HTML/CSS/JS thuần, không thư viện, không bước build.
App đang chạy: https://khangdang90.github.io/celestial-azimuth/ (GitHub Pages, nhánh `main`, thư mục gốc).

## Trả lời
- Luôn bằng tiếng Việt, ý chính trước, ngắn gọn, cuối câu trả lời gợi ý bước tiếp theo.
- Thuật ngữ hàng hải giữ tiếng Anh kèm nghĩa tiếng Việt.
- Không chắc thì nói "Tôi không chắc". Không bịa số liệu, link, nguồn.

## File
- `index.html`: giao diện và phần xử lý; chữ hiển thị có 2 bản, tiếng Việt và tiếng Anh, sửa thì sửa cả hai.
- `astro.js`: toàn bộ phép tính thiên văn.
- `sw.js`: lưu app để chạy offline.
- `test.js`: file thử, không thuộc app.

## Khi sửa
- Sửa ít nhất có thể, đúng việc được yêu cầu, không thêm thư viện hay tài nguyên phải có mạng mới chạy.
- Mỗi lần sửa app, tăng cùng một số ở 3 chỗ: `VERSION` trong `sw.js`, `APP_VER` và `astro.js?v=` trong `index.html`. Tăng cả số hiển thị ở cuối trang (dạng v1.12). Lệch số thì offline hỏng.
- Chạy `node test.js`, phải báo "TẤT CẢ ĐẠT" mới được đưa lên.
- Sửa giao diện thì xem ở bề ngang 390 px, cả chế độ Night. Không xem được thì nói rõ là chưa thử.

## Đưa lên GitHub
- Ngoại lệ cho riêng dự án này (người dùng chốt 2026-12-23): sửa xong và thử đạt thì tự tải lên GitHub, không cần hỏi lại.
- Phiên cloud (sửa từ điện thoại): đẩy lên nhánh riêng, rồi nhắc người dùng bấm Create PR và Merge. App chỉ đổi sau khi gộp vào `main`.
- Phiên trên máy tính: trước khi sửa, so file trên máy với `main` trên GitHub. `main` mới hơn thì lấy về trước, để không ghi đè phần đã sửa từ điện thoại.
- Kho này công khai: không đưa mật khẩu, khóa, dữ liệu cá nhân hay dữ liệu người dùng vào.
- Phần đếm người dùng chạy trên Google Apps Script, không nằm trong kho này và không sửa được từ phiên cloud.
