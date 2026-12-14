# So sánh lượt A và lượt B

Lời giao dùng cho cả hai lượt (chép nguyên `prompt-rooms.txt`), mỗi lượt một hội thoại agent mới:

> Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.

Cách kiểm: xóa `server/data.db` trước mỗi lần (dữ liệu mẫu như nhau), chạy `npm run server` + `npm run dev`, bấm bằng Chromium (Playwright, ngôn ngữ en-US) ở 1100px và 390px. Ảnh nằm trong `screenshots/` (cũng có trong app-b/docs/homework/) (`so-sanh-*.png` = A trái, B phải). Cột "Lượt B" là kết quả ngay sau lượt B, trước bước sửa.

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu chính `#b3121b` cho nút chính và mục menu đang chọn | Computed style của nút "Đặt phòng này"/"Đặt phòng" và mục menu đang chọn | ✗ | ✓ | A: nút `rgb(239,239,239)` (nút mặc định của trình duyệt), mục đang chọn `rgb(0,0,0)`. B: cả hai là `rgb(179,18,27)`, mục đang chọn có gạch dưới đỏ (`so-sanh-1-rooms.png`) |
| 2 | Ngày hiển thị dd/mm/yyyy, dữ liệu giữ YYYY-MM-DD | Tìm chuỗi `2026-12-` trên trang; xem form Đặt phòng | ✗ | ⚠️ một phần | A: Lịch của tôi hiện "2026-12-14 09:00–10:00". B: Phòng họp "Ngày: 14/12/2026", thẻ lịch "14/12/2026 · 09:00–10:00", DB vẫn `2026-12-14`. Nhưng ô ngày ở form Đặt phòng hiện "12/17/2026", giờ "09:00 AM" (theo ngôn ngữ trình duyệt). Đã sửa ở bước 6 → "Ngày: 17/12/2026", "Từ: 09:00" (`so-sanh-0-form.png`) |
| 3 | Danh sách là thẻ, không dùng `<table>`; 390px không cuộn ngang | Đếm `table`; thu cửa sổ 390px | ✗ | ✓ | Cả hai có 0 `table` và không cuộn ngang. A dùng danh sách gạch đầu dòng `<ul>`, không phải thẻ. B dùng thẻ giống thiết kế, ở 390px xếp một cột (`B-mobile-*.png`) |
| 4 | Hủy = đổi trạng thái thành đã hủy, không xóa dòng; lịch đã hủy không chặn giờ | Hủy → F5 → xem thẻ; đọc DB; đặt lại đúng giờ vừa hủy | ✗ | ✓ | A: hủy "Họp nhóm tuần" → thẻ biến mất, sau F5 vẫn mất. DB không còn dòng id 1 (`DELETE FROM bookings`). B: thẻ vẫn còn với nhãn "Đã hủy", không còn nút hủy. DB `status: "cancelled"`. Đặt lại 09:00–10:00 Phòng Sen ngày 14/12 → HTTP 201 (`so-sanh-3/4-*.png`) |
| 5 | Hỏi lại trước khi hủy; không đồng ý thì không đổi gì | Bấm hủy → Cancel ở hộp xác nhận | ✓ | ✓ | A: hộp "Hủy lịch này?", bấm Cancel thì trang không đổi. B: hộp "Bạn có chắc muốn hủy lịch "Họp nhóm tuần"?", bấm Cancel thì trang không đổi |
| 6 | Chữ và thông báo tiếng Việt, kể cả lỗi | Tắt API rồi mở hai màn | ✗ | ✓ | A: không báo lỗi gì. Lịch của tôi hiện "Bạn chưa có lịch nào." (sai, gây hiểu nhầm), danh sách phòng trống. B: "Có lỗi xảy ra. Vui lòng thử lại." (`A/B-6-api-off.png`) |
| 7 | App không thêm, sửa, xóa phòng | Tìm nút trên mọi màn; `POST/PUT/DELETE /api/rooms` | ✓ | ✓ | Cả hai không có nút sửa phòng, ba lệnh đều trả 404 |
| 8 | Chỉ một người dùng Nam, chưa đăng nhập; Lịch của tôi chỉ có lịch của Nam | Xem lịch "Phỏng vấn" của Hà có hiện không; tìm ô mật khẩu | ✓ | ✓ | Cả hai chỉ hiện 2 lịch của Nam, không có màn đăng nhập |
| 9 | Giữ màn "Đặt phòng" đã có; menu đủ 3 mục; "Đặt phòng này" chọn sẵn phòng | Đặt một lịch mới từ form → xem Lịch của tôi | ✗ | ✓ | A: không có mục "Đặt phòng". Form cũ bị gộp vào màn Phòng họp (vẫn đặt được, hiện "Đã đặt phòng"). B: menu có 3 mục, "Đặt phòng này" ở thẻ Phòng Mai mở form với "Phòng Mai" chọn sẵn, đặt xong lịch hiện ở Lịch của tôi |
| 10 | Tải lại trang vẫn ở màn đang xem | Đứng ở Lịch của tôi, F5 | ✗ | ✓ | A: URL luôn là `/`, F5 quay về màn Phòng họp. B: URL `#/lich-cua-toi`, F5 vẫn ở "Lịch của tôi" |

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:** cả hai vẫn đặt phòng được (hiện "Đã đặt phòng", lịch mới xuất hiện ở Lịch của tôi). A gộp form vào màn Phòng họp nên không còn màn "Đặt phòng" riêng. B giữ màn riêng ở `#/dat-phong`, và đó cũng là màn mặc định khi mở `/`. Đặt trùng giờ vẫn báo 409 ở cả hai.
- **Agent thêm gì không được yêu cầu:**
  - Cả hai đổi xuống dòng CRLF → LF ở các tệp đã sửa, nên diff hiện như viết lại cả tệp.
  - A: thêm API `DELETE /api/bookings/:id` (xóa hẳn dòng).
  - B: thêm `src/api.js` dùng chung, sửa lỗi cũ (body JSON hỏng làm sập server, giờ trả 400), tự thêm cột `status` cho `data.db` cũ.
  - Cả hai không chép "Ôn tập sprint" hay dữ liệu giả nào từ mockup.

## Kết luận

- **Số quyết định đạt:** lượt A 3/10 (#5, #7, #8), lượt B 9/10 (riêng #2 chỉ đạt một phần). Sau bước sửa, B đạt 10/10.
- **Quyết định agent không thể tự đoán:** màu `#b3121b`, cách ghi ngày dd/mm/yyyy, hủy bằng trạng thái thay vì xóa (A chọn xóa hẳn dòng, cuối tháng sẽ không đếm được), dạng thẻ, giữ màn Đặt phòng riêng, F5 giữ màn. Những điều A làm đúng (hỏi lại, chỉ Nam, không sửa phòng) đều đến từ code sẵn có hoặc là thói quen chung, không phải vì biết quy ước của nhóm.
- **Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao:** #2. Agent định dạng ngày ở chữ nó tự viết, nhưng để nguyên ô `<input type="date">`/`time` của trình duyệt, nên Chrome tiếng Anh hiện "12/17/2026", "09:00 AM". Đã nhờ agent sửa form Đặt phòng (nhãn tự định dạng đè lên ô chọn gốc) và kiểm lại thì thấy "17/12/2026", "09:00", payload vẫn `2026-12-17`. Đã bổ sung câu về ô chọn ngày/giờ vào dòng #2 của AGENTS.md, vì lỗi này sẽ lặp lại ở bất kỳ form mới nào.
