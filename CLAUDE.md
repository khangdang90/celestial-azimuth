# Celestial Azimuth

PWA offline tính Zn, Hc và sai số la bàn. HTML/CSS/JS thuần, không thư viện, không bước build.
App thật: https://khangdang90.github.io/celestial-azimuth/ (GitHub Pages, nhánh `main`).

## Trả lời
- Tiếng Việt, ý chính trước, ngắn gọn, cuối câu gợi ý bước tiếp theo. Thuật ngữ hàng hải giữ tiếng Anh kèm nghĩa.
- Không chắc thì nói "Tôi không chắc". Không bịa số liệu, link, nguồn.

## Khi sửa
- `index.html`: giao diện, chữ có 2 bản Việt và Anh, sửa cả hai. `astro.js`: phép tính. `sw.js`: offline. `test.js`: file thử.
- Sửa ít nhất có thể, đúng việc được yêu cầu, không thêm thứ cần mạng mới chạy.
- Sửa app thì tăng cùng một số ở `VERSION` (`sw.js`), `APP_VER` và `astro.js?v=` (`index.html`), tăng cả số cuối trang (dạng v1.32). Lệch số thì offline hỏng.
- `node test.js` phải báo "TẤT CẢ ĐẠT". Sửa giao diện thì xem ở 390 px, cả chế độ Night; chưa thử gì thì nói rõ.
- Thẻ Amplitude / Transit (`renderChecks`, `gyroBox` trong `index.html`; `amplitude` trong `astro.js`): chỉ tính Gyro Error, chỉ dùng Mặt Trời. Visible horizon lấy Hc = −0.7°. Giờ đã nhập không phải lúc mọc/lặn (Hc hoặc phương vị lệch quá 3°) thì chỉ nhắc, không đưa số. Transit dùng hướng True người dùng đọc trên hải đồ.
- Dùng thêm nguồn hoặc mã của người khác thì ghi vào `NOTICE.md`.

## Đưa lên GitHub
- Thử đạt thì tự đẩy lên, không cần hỏi. Phiên cloud: đẩy nhánh riêng, mở PR, tự gộp vào `main` rồi kiểm tra app thật.
- Phiên trên máy tính: trước khi sửa, lấy `main` về nếu trên GitHub mới hơn.
- Kho công khai: không đưa mật khẩu, khóa, dữ liệu cá nhân hay dữ liệu người dùng vào.
- Phần đếm người dùng chạy trên Google Apps Script, ngoài kho này, phiên cloud không sửa được.
