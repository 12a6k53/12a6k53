
## Cấu trúc

```
12A6HK1/
├─ index.html            # khung trang (HTML) theo bố cục Antigravity
├─ css/
│  ├─ fonts.css          # @font-face Be Vietnam Pro + Source Serif 4 (dự phòng & bài đọc)
│  ├─ fonts-ag.css       # @font-face Onest + JetBrains Mono
│  ├─ antigravity.css    # giao diện chính: tokens, theme sáng/tối, mọi trạng thái, responsive
│  └─ style.css          # giao diện cũ — không còn được nạp, giữ lại để tham khảo
├─ js/
│  ├─ data.js            # EXAM_DATA (Đề 01, Đề 02), VOCAB, GRAMMAR, lời động viên, đường dẫn ảnh
│  ├─ app.js             # làm bài, chấm điểm, flashcard, sổ tay lỗi sai, âm thanh, hiệu ứng, điều hướng
│  └─ antigravity.js     # gõ tiêu đề + con trỏ cầu vồng, hạt bay, cuộn tới phòng thi, header khi cuộn
├─ fonts/                # Be Vietnam Pro, Source Serif 4, Onest, JetBrains Mono (woff2)
└─ README.md
```

> Muốn sửa nội dung câu hỏi hoặc thêm đề mới: chỉnh `EXAM_DATA` trong `js/data.js` (quy ước `[[n]]`, `{{n|từ}}`, `{{u39|câu}}` được ghi chú ngay đầu file). Muốn sửa giao diện: chỉnh `css/antigravity.css` (màu/bo góc/khoảng cách khai báo ở đầu file trong `:root` và `html[data-theme="dark"]`).

## Ghi chú

- Font được tải từ Google Fonts (giấy phép SIL Open Font License) và lưu cục bộ để trang chạy được khi không có mạng.
- Dữ liệu bài làm (điểm cao nhất, câu sai, thẻ đã thuộc, theme, âm thanh) được lưu trong `localStorage` của trình duyệt; xoá dữ liệu trang web để đặt lại.

