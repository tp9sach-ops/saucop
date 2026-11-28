# HANDOFF — SauCop Coffee (bàn giao cho phiên sau)

**Repo:** tp9sach-ops/saucop (GitHub Pages, nhánh main). Web app tĩnh, không build.

## Cấu trúc
- `index.html` khung; `style.css` giao diện 3D; `app.js` toàn bộ logic; `cup3d.js` ly 3D xoay (three.js r128 từ cdnjs, 1 renderer chép sang các canvas `.c3`); `gas/Code.gs` backend Google Sheet.
- Dữ liệu `S = {mats, prods, orders, buys, exps, waste}` lưu `localStorage.sc` + đồng bộ GAS (`localStorage.scG` = link /exec, `scRev` = phiên bản).
- `mats[]`: `{id,name,kind:'raw'|'prep',unit,stock,cost,min,y,rc:[{m,q}],img}`; nguyên liệu `prep` có công thức từ nguyên liệu thô, nút Chế biến trừ thô và cộng thành phẩm (giá vốn bình quân).
- `prods[]`: `{id,name,price,cat,col,fr,rc,img}`; `col`/`fr` là màu nước/topping của ly 3D; có `img` thì dùng ảnh thay ly 3D.
- Đơn lưu snapshot giá vốn và công thức (`items[].cost`, `items[].rc`) để xóa đơn hoàn kho đúng.

## Đồng bộ GAS
Tạo Google Sheet → Extensions > Apps Script → dán `gas/Code.gs` → Deploy > New deployment > Web app (Execute as Me, Anyone) → copy link `/exec` → trong app bấm nút ☁ trên header, dán link. Cơ chế: tăng `rev` mỗi lần lưu; lệch `rev` thì app tải bản server (thiết bị khác đã lưu trước). App tự kéo dữ liệu mỗi 20 giây và khi quay lại tab.

## Việc tiếp theo (chưa làm)
1. Gộp dữ liệu theo từng bản ghi (hiện là ghi đè cả khối, thiết bị lưu sau thắng).
2. PWA (manifest + service worker) để cài như app.
3. Upload `logo.png` vào repo (đang dùng logo SVG tạm).
4. Phân quyền chủ/nhân viên, chi phí cố định chia theo ngày, kiểm kê kho, in bill khổ K80.

Ghi chú cho người sửa: người dùng thích nhận bản vá find-and-replace, ngắn gọn, làm luôn không hỏi lại; sau mỗi phiên gửi lại prompt bàn giao như file này.
