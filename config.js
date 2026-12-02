/* =========================================================
   CẤU HÌNH THIỆP CƯỚI — chỉ cần sửa file này
   Xem hướng dẫn chi tiết trong HUONG-DAN.md
   ========================================================= */
window.WEDDING_CONFIG = {
  // Đếm ngược tới hết ngày 13/12/2026 (giờ Việt Nam)
  countdownTo: "2026-12-14T00:00:00+07:00",

  // Nhạc nền: thử file trong máy trước, không có thì dùng bài nhạc của thiệp cũ
  music: [
    "assets/music/song.mp3",
    "https://cdn.ewedding.pro/defaults/sounds/i_do.mp3"
  ],

  // ---- HỘP QUÀ MỪNG ----
  // holder: tên chủ tài khoản (viết hoa không dấu), để "" nếu không muốn hiện
  gifts: {
    bride: { title: "Cô dâu Ngọc Ánh", bank: "MB Bank", bankCode: "MB", account: "0969723619", holder: "NGUYEN THI NGOC ANH" },
    groom: { title: "Chú rể Đại Nghĩa", bank: "MB Bank", bankCode: "MB", account: "0915342677", holder: "TRAN DAI NGHIA" }
  },

  // ---- SỔ LƯU BÚT (Google Form) ----
  // actionUrl: link Form, đổi đuôi "/viewform" thành "/formResponse"
  // Form "Sổ lưu bút — Ngọc Ánh & Đại Nghĩa" (tài khoản nguyenthuyha1805@gmail.com)
  wishForm: {
    actionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdXRPS3HstE4lL-XLb5CN0ynSiprhsMpymCHSdei9_X7dOp0A/formResponse",
    nameEntry: "entry.548005937",      // ô "Tên"
    messageEntry: "entry.475906403"    // ô "Lời chúc"
  },

  // Đọc lời chúc từ Google Sheet "Lời chúc — Ngọc Ánh & Đại Nghĩa" để hiện lên thiệp
  wishesCsvUrl: "https://docs.google.com/spreadsheets/d/1fUzRSWkM-NlcqoZDHF76Z7QYjvFZ4oYLdCnN5wYmBb8/gviz/tq?tqx=out:csv&gid=86740532",

  // Form "Xác nhận tham dự — Ngọc Ánh & Đại Nghĩa" (kết quả chỉ chủ tài khoản xem được)
  rsvpForm: {
    actionUrl: "https://docs.google.com/forms/d/e/1FAIpQLScCFq8S9knrfIIpLCr6VeEFCVU_WxPRDAAI5SbXT-19oW_ZDw/formResponse",
    nameEntry: "entry.2087809223",     // Họ tên
    attendEntry: "entry.1959423001",   // Tham dự
    guestsEntry: "entry.841914800",    // Số người
    sideEntry: "entry.1795793199"      // Khách bên nào
  }
};
