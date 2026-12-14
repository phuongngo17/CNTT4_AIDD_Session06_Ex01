# AGENTS.md — App đặt phòng họp

Chạy: `npm run server` (API :5191), `npm run dev` (web :5190), `npm run build` trước khi báo xong.
Thiết kế: `docs/design/rooms.png` (màn Phòng họp), `docs/design/my-bookings.png` (màn Lịch của tôi). Theo bố cục, KHÔNG chép dữ liệu trong ảnh.

## Quyết định của nhóm (mỗi dòng có cách kiểm trên web)

1. **Màu chính `#b3121b`.** Nút chính (Đặt phòng, Đặt phòng này) nền `#b3121b` chữ trắng; mục menu đang chọn chữ `#b3121b` có gạch dưới cùng màu.
   Kiểm: DevTools → computed `background-color` của nút chính và `color` của mục đang chọn là `rgb(179, 18, 27)`.
2. **Ngày hiển thị dạng ngày/tháng/năm** (`14/12/2026`) ở mọi chữ người dùng đọc. API và DB vẫn giữ `2026-12-14`.
   Ô chọn ngày/giờ của trình duyệt cũng vậy: tự hiển thị `dd/mm/yyyy` và giờ 24h, không phụ thuộc ngôn ngữ trình duyệt (Chrome tiếng Anh hiện `12/17/2026`, `09:00 AM` là sai).
   Kiểm: không có chuỗi `2026-12-` nào hiện trên trang; mở form Đặt phòng trên Chrome tiếng Anh → vẫn thấy `17/12/2026`, `09:00`; Network → payload vẫn là `YYYY-MM-DD`.
3. **Danh sách nào cũng là thẻ, không dùng `<table>`.** Ở bề rộng 390px thẻ xếp một cột, không cuộn ngang.
   Kiểm: `document.querySelectorAll('table').length === 0`; thu cửa sổ 390px.
4. **Hủy lịch = đổi trạng thái thành đã hủy, không xóa dòng.** Thẻ vẫn còn, có nhãn "Đã hủy", không còn nút Hủy lịch. Lịch đã hủy không chặn giờ đó nữa.
   Kiểm: hủy → tải lại trang → thẻ vẫn ở đó với "Đã hủy"; đặt lại đúng phòng/giờ đó thì thành công.
5. **Hỏi lại trước khi hủy.** Chọn không đồng ý thì không có gì thay đổi.
   Kiểm: bấm Hủy lịch → có hộp xác nhận → bấm Cancel → thẻ vẫn "Đã đặt".
6. **Mọi chữ và thông báo cho người dùng bằng tiếng Việt**, kể cả lỗi (không hiện "Failed to fetch", "Error"...).
   Kiểm: tắt API rồi thao tác → thông báo lỗi tiếng Việt.
7. **App không thêm, sửa, xóa phòng** (hành chính quản lý). Không có nút hay API ghi vào `rooms`.
   Kiểm: không có nút như vậy trên mọi màn; `POST/PUT/DELETE /api/rooms` trả 404.
8. **Chỉ có một người dùng là Nam, chưa làm đăng nhập.** "Lịch của tôi" chỉ hiện lịch của Nam.
   Kiểm: lịch "Phỏng vấn" của Hà không xuất hiện ở Lịch của tôi; không có màn đăng nhập.
9. **Giữ màn "Đặt phòng" đã có.** Menu trên cùng có đủ 3 mục: Đặt phòng, Phòng họp, Lịch của tôi. "Đặt phòng này" trên thẻ phòng mở form đặt phòng với phòng đó đã chọn sẵn.
   Kiểm: đặt một lịch mới từ form → hiện "Đã đặt phòng" và lịch xuất hiện ở Lịch của tôi.
10. **Tải lại trang vẫn ở màn đang xem** (mỗi màn có địa chỉ riêng, ví dụ `#/phong-hop`).
    Kiểm: đứng ở Lịch của tôi, F5 → vẫn là Lịch của tôi.
