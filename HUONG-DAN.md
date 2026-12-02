# Hướng dẫn thiệp cưới Ngọc Ánh & Đại Nghĩa

**Link thiệp:** https://hant03.github.io/ngocanh-dainghia/
**Mã nguồn:** https://github.com/hant03/ngocanh-dainghia

## Cấu trúc
```
index.html        – nội dung thiệp
style.css         – giao diện
script.js         – hiệu ứng, album, đếm ngược, hộp quà, lời chúc, xác nhận tham dự
config.js         – CẤU HÌNH (Google Form, số tài khoản, nhạc)
wedding.ics       – file lịch cho iPhone (nút "Thêm vào lịch")
assets/images/    – ảnh cưới (photo-01.jpg … photo-10.jpg)
assets/music/     – nhạc nền (song.mp3)
setup-forms.gs    – Apps Script đã dùng để tạo Form + Sheet
tai-anh.bat       – tải ảnh + nhạc về máy (chạy trên Windows)
```

## Xem lời chúc & danh sách xác nhận tham dự
Tất cả nằm trong Google Drive của **nguyenthuyha1805@gmail.com**:

| | Google Sheet (xem kết quả) | Google Form (sửa câu hỏi) |
|---|---|---|
| Lời chúc | https://docs.google.com/spreadsheets/d/1fUzRSWkM-NlcqoZDHF76Z7QYjvFZ4oYLdCnN5wYmBb8/edit | https://docs.google.com/forms/d/1cAch-NuV9J3r7rGrcmDjcSTmYaQuHZPzLoMCQ_ntl70/edit |
| Xác nhận tham dự | https://docs.google.com/spreadsheets/d/1PKsQiQ7golRMhTWEhp191mBL3VZBwxDjY6RBLSsdWaE/edit | https://docs.google.com/forms/d/1c3XWidKo2qb4rcnBJT3SSD6HDk_ehjGsAXipHHxtFEI/edit |

- Sheet **Lời chúc** được để chế độ "ai có link đều xem được" để thiệp đọc và hiện lời chúc lên trang. Muốn ẩn một lời chúc không phù hợp: xoá dòng đó trong Sheet (thiệp cập nhật sau ít phút).
- Sheet **Xác nhận tham dự** để riêng tư, chỉ chủ tài khoản xem được.
- Không đổi tên/thứ tự câu hỏi trong Form, nếu không thiệp sẽ gửi sai ô.

## Sửa thiệp sau này
Sửa file trong thư mục này rồi tải lên lại GitHub: vào repo → **Add file → Upload files** → kéo file đã sửa vào → **Commit changes**. Khoảng 1 phút sau link thiệp tự cập nhật.

## Hộp quà mừng
Sửa trong `config.js` → `gifts`. Có thể điền `holder` (tên chủ tài khoản, viết hoa không dấu) để hiện trên thẻ và mã QR.

## Nút "Thêm vào lịch"
- iPhone: mở `wedding.ics` → "Thêm tất cả" (Lễ ăn hỏi, Tiệc cưới, Lễ thành hôn, nhắc trước 3 giờ).
- Android / máy tính: mở Google Calendar với sự kiện Lễ thành hôn điền sẵn.

## Xác nhận tham dự
Mỗi thiết bị chỉ gửi được 1 lần — sau khi gửi, nút đổi thành "Đã xác nhận tham dự".
