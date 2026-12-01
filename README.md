# Merry Christmas — Winter Cinema

Thiệp Giáng Sinh tương tác toàn màn hình, HTML/CSS/Canvas thuần, không có bước build hay dependency chạy trên trang.

## Trải nghiệm

Chạm vào ngôi sao hoặc bất kỳ đâu để bắt đầu. Intro không có chữ, nút hiển thị hay thanh tiến trình. Tám chương nối tiếp nhau:

| Thời gian | Chương |
| --- | --- |
| 0–4 giây | Đánh thức vì sao, quỹ đạo ánh sáng |
| 4–8 giây | Chòm sao cây thông và du hành ngân hà |
| 8–12 giây | Bông tuyết pha lê, cực quang và cổng sáng |
| 12–17 giây | Rừng tuyết ba lớp, ánh sao dẫn đường |
| 17–21 giây | Ngôi làng dưới trăng, xe trượt tuyết và sao chổi |
| 21–24 giây | Mặt băng thức giấc, cột ánh sáng |
| 24–29 giây | Cây thông kết tinh, dây đèn và quả châu |
| Từ 29 giây | Lời chúc và cây thông tương tác |

Ở cảnh cuối:

- Chạm cây: làn sóng đèn chạy lên tán, bụi sao và tiếng chuông.
- Chạm ngôi sao: vòng bụi vàng mở rộng và loạt pháo hoa.
- Vuốt hoặc kéo: xoay cây với quán tính, vệt sáng và gió tuyết.
- Chạm bầu trời: bắn pháo hoa phản chiếu xuống hồ băng.
- Chỉ hiện điều khiển âm thanh và tạm dừng; không có nút xem lại.

Bàn phím: Tab rồi Enter để bắt đầu; Space tạm dừng/tiếp tục; M tắt/bật nhạc; Escape đến lời chúc. Ở cảnh cuối, focus canvas rồi dùng trái/phải để xoay, Enter để gửi điều ước.

`prefers-reduced-motion` mở trực tiếp cảnh cuối tĩnh. Tương tác đổi góc cây và ánh sáng trực tiếp, không chạy quán tính hay pháo hoa. Chuyển tab tạm dừng nhạc và timeline.

## Nhạc nền

Dùng đúng file MP3 **Nhạc Free Fire Remix – Hưng Hack – Nhạc Game Sống Dai Là Huyền Thoại Cực Hot Tik Tok 2024 – Hưng Hack Official** có trong thư mục. Giữ nguyên tên file thực tế (kể cả dấu và khoảng trắng) khi đưa lên host.

Nhạc bắt đầu sau thao tác đầu tiên, lặp lại, hỗ trợ tắt tiếng/tạm dừng. Các tiếng chuông và pháo hoa vẫn được tạo bằng Web Audio. Google Fonts có font hệ thống dự phòng nếu ngoại tuyến.

## Chạy và kiểm tra

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Mở http://127.0.0.1:4173. Có thể mở trực tiếp `index.html`.

```powershell
node --check script.js
node --test
```

Bộ test Node kiểm tra mốc thời gian, tính liên tục của chuyển cảnh và sự tồn tại của đúng bản nhạc. Kiểm tra giao diện/âm thanh/cử chỉ bằng trình duyệt trên desktop, điện thoại dọc/ngang và chế độ giảm chuyển động.

Kiểm thử trình duyệt tự động: khi server trên đang chạy, dùng Playwright và Edge đã cài cho môi trường phát triển, chạy `node tests/browser-smoke.cjs`. Nếu Playwright nằm ngoài dự án, đặt biến môi trường `PLAYWRIGHT_MODULE` thành đường dẫn thư mục package đó. Có thể đổi `BROWSER_CHANNEL` và `PREVIEW_URL`. Bộ kiểm tra này bao gồm phát đúng MP3, intro không chữ, tạm dừng/ẩn tab, chạm/vuốt/hủy cử chỉ, giảm chuyển động và bốn kích thước màn hình.

## GitHub Pages

Đưa `index.html`, `style.css`, `script.js` và file MP3 lên cùng thư mục. Chọn **Settings → Pages → Deploy from a branch → main / root**. Thư mục `.impeccable/review` chỉ chứa ảnh kiểm tra, không cần đưa lên host.
