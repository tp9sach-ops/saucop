# HANDOFF phiên 9 (bổ sung cho HANDOFF.md — gộp vào HANDOFF.md ở phiên sau)

## Đã làm
- `kho2.js` (?v=2): bước 1 pha chế đổi thành "Chuẩn bị {1 cái} **cốc pha chế** sạch, không nứt." (hàm `cupFix`, `migCup` tự sửa dữ liệu đã lưu).
- **`quy.js` (MỚI, `?v=1`, nạp sau learn.js)** — không sửa app.js/kho.js, chỉ "bọc" `cart`, `checkout`, `window.bill`, `V.rep`:
  - **Thanh toán**: bỏ ô chọn `<select>`; 2 nút 💵 Tiền mặt / 🏦 Chuyển khoản (`setPay`). Tiền mặt có ô "Tiền khách đưa" (biến toàn cục `cashIn`), nút gợi ý nhanh (Đưa đủ + các mệnh giá ≥ tổng), khung hiện tiền thối / còn thiếu (`#chg`).
    - Ô trống → khách đưa đủ: đơn lưu `given=total, change=0, exact=1`.
    - Có nhập → khách đưa tiền chẵn: lưu `given`, `change`. Nhập thiếu thì `checkout` chặn và báo còn thiếu.
    - Chuyển khoản: không có `given/change`.
    - Bill (kể cả bill mở lại) ghi "Khách đưa … · Thối …" hoặc "Khách đưa đủ tiền".
  - **Kiểm quỹ**: thẻ 💵 ở ĐẦU tab Báo cáo (`quyCard`). `quyForm('open'|'close')` nhập số tờ theo mệnh giá (500k…500đ, nút −/+), tổng tiền tự tính. Dữ liệu `S.cash=[{id:'q<yyyy-mm-dd>',day,open:{t,rows:[[mệnh giá,số tờ]],total,note},close:{t,rows,total,note,chi,exp,diff,cash,nCash,bank,nBank,hasOpen}}]`.
    - Dự kiến trong két = quỹ đầu ngày + tiền mặt bán trong ngày − chi (điền sẵn từ `S.exps` của ngày, sửa được). Chuyển khoản KHÔNG vào két.
    - Lệch = đếm thực tế − dự kiến. `quyView(day)` hiện chênh lệch, bảng đầu/cuối ngày theo từng mệnh giá, danh sách đơn khách đưa chẵn, và cảnh báo (`warns`): thiếu/thừa, lệch đúng 1 tờ, chưa nhập quỹ đầu ngày, số liệu bán hàng đã đổi sau lúc kiểm, đơn phát sinh sau lúc kiểm, tiền lẻ cuối ngày thấp (<200.000đ).
    - Đơn cũ không có trường `pay` được tính là tiền mặt. Dữ liệu `S.cash` tự đồng bộ giữa các máy (mảng có `id`).
- Test: mô phỏng Node (scratchpad/repo/qtest.js): đưa đủ, đưa 100k thối 67k, thiếu tiền bị chặn, chuyển khoản, giỏ có nút thay select, kiểm quỹ thiếu/khớp/lệch 1 tờ/số liệu đổi/chưa có quỹ đầu. **Chưa chạy trên trình duyệt thật / điện thoại thật.**

## Việc có thể làm tiếp
- Xem giao diện thật: nút TM/CK trong giỏ, form kiểm quỹ trên điện thoại (hàng mệnh giá dùng lưới 5 cột).
- Nhập hàng trả bằng tiền mặt chưa tự trừ vào quỹ (hiện chỉ tính `S.exps`); có thể thêm ô "trả từ quỹ" ở `buyF`.
- Báo cáo doanh thu theo hình thức (TM / CK) và xuất CSV có cột khách đưa / thối.
