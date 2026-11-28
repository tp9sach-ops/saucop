# SauCop Coffee — Quản lý quán nước

Web app 1 file (`index.html`), chạy trên điện thoại + máy tính, không cần server.

**Bật web:** Settings → Pages → Branch `main` / root → mở `https://tp9sach-ops.github.io/saucop/`

## Chức năng
- **Bán hàng**: chạm món/hình → thêm vào giỏ (kính lúp 🔍 mới mở xem ly to) → giảm giá → tiền mặt/CK → bấm bill (in được), tự trừ kho theo công thức
- **Đơn**: lịch sử theo ngày, bấm đơn xem giá vốn/lãi từng món, xóa đơn tự hoàn kho
- **Kho (4 bước)**: ① NL thô (giá mua → cost/đơn vị, nhập hàng) → ② Công thức chế biến (NL thô → NL chế biến ra bao nhiêu g/lít, tổng cost; lần sau chỉ bấm Chế biến + số mẻ) → ③ Công thức pha chế (món ← NL chế biến/thô, tự tính cost) → ④ Kiểm kho (tồn thực tế → hao hụt, chi phí, %, lịch sử ngày giờ)
- **Món**: giá bán, giá cost, lãi, số ly dự kiến theo NL chế biến và theo NL thô
- **Bill**: có hình ly từng món, chạm để xem hình + công thức pha chế
- Ô nhập số tự phân cách 1.234.567,5
- **Báo cáo**: doanh thu, giá vốn, lãi gộp, hao hụt, chi phí, lợi nhuận ròng; bấm từng ô xem chi tiết; xuất CSV; sao lưu/khôi phục JSON

## Lưu ý
Dữ liệu lưu trong trình duyệt của từng thiết bị. Dùng **Sao lưu JSON** → **Khôi phục** để chuyển giữa điện thoại và máy tính.
Thêm logo: đặt file `logo.png` cạnh `index.html`.
