# SauCop Coffee — Quản lý quán nước

Web app 1 file (`index.html`), chạy trên điện thoại + máy tính, không cần server.

**Bật web:** Settings → Pages → Branch `main` / root → mở `https://tp9sach-ops.github.io/saucop/`

## Chức năng
- **Bán hàng**: chạm món → giỏ → giảm giá → tiền mặt/CK → bấm bill (in được), tự trừ kho theo công thức
- **Đơn**: lịch sử theo ngày, bấm đơn xem giá vốn/lãi từng món, xóa đơn tự hoàn kho
- **Kho**: thêm/sửa nguyên liệu, nhập hàng (tự tính giá vốn bình quân), hao hụt, cảnh báo sắp hết
- **Món**: thêm/sửa món, giá bán, công thức từng ly → tự tính giá vốn, lãi, biên lợi nhuận
- **Báo cáo**: doanh thu, giá vốn, lãi gộp, hao hụt, chi phí, lợi nhuận ròng; bấm từng ô xem chi tiết; xuất CSV; sao lưu/khôi phục JSON

## Lưu ý
Dữ liệu lưu trong trình duyệt của từng thiết bị. Dùng **Sao lưu JSON** → **Khôi phục** để chuyển giữa điện thoại và máy tính.
Thêm logo: đặt file `logo.png` cạnh `index.html`.
