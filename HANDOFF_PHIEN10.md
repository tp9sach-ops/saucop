# HANDOFF PHIÊN 10 — SauCop Coffee (đọc `HANDOFF.md` trước, rồi file này)

Repo: tp9sach-ops/saucop (nhánh main, web tĩnh GitHub Pages, không build). Quy tắc: làm luôn không hỏi lại, đẩy thẳng GitHub, cuối phiên gửi lại bàn giao .md, ô nhập số có phân cách, sửa JS/CSS thì tăng `?v=` trong `index.html`.

## Đã làm trong phiên 10 (file mới `kho3.js` + `kho3.css`, nạp SAU `quy.js`; không sửa kho.js/kho2.js)
1. **Sửa chữ trắng** trong bộ chọn nguyên liệu: class `.pp` (nhãn giá vàng, chữ trắng ở theme.css) trùng với thẻ NL chế biến `.pb.pp`. Bộ chọn viết lại, thẻ có màu chữ riêng.
2. **Bộ chọn NL chia nhóm** (`window.pickMat` ghi đè, cùng chữ ký `pickMat(list,cb,{title,cur,noBundle,sec})`): tab `Tất cả | 🧪 Pha chế | 🌿 NL thô | 📦 Bao bì | 🎁 Bộ bao bì` (có số lượng), ở "Tất cả" có tiêu đề từng nhóm. 🧪 = NL chế biến (cho thẳng vào ly), 🌿 = NL thô (để chế biến, hoặc dùng trực tiếp), 📦 = NL thô phân loại "Bao bì". Bộ bao bì chỉ hiện khi đang mở trình sửa công thức pha chế (có `#xr`) và không phải thao tác đổi NL.
3. **Công thức chế biến**: mỗi thẻ có nút ✎ Sửa · 📋 Nhân bản (`dupPrep`) · 🗑 Xóa (dùng `delMat`). Trình sửa có thêm "Nhân bản công thức này". Chặn lưu trùng tên với công thức chế biến khác (trước đây ghi đè / tạo 2 NL cùng tên). Các nút gắn bằng MutationObserver (`decor()`) bọc `.pbn` trong `.pbw`; bấm nút bắt ở pha capture để không kích hoạt onclick thẻ.
4. **Công thức pha chế**: thẻ món có ✎ Sửa · 📋 Sao chép · 🗑 Xóa CT. Trình sửa có "💾 Lưu & sao chép sang món khác", "📥 Lấy công thức từ món khác", "🗑 Xóa công thức"; chi tiết món (`prodDet`) có "📋 Sao chép công thức sang món khác". `recipeCopy(pid,'to'|'from')`: chọn 1 hoặc nhiều món, hỏi xác nhận nếu món đích đã có công thức; chép 1 món thì mở sẵn trình sửa để thay nguyên liệu. `delRecipe(pid)` chỉ xóa `rc` và `steps`, món vẫn còn trên menu.
5. **Bước ⑥ 🎁 Bộ bao bì** (nút thứ 6 trong thanh Kho; `setKb()`, ghi đè `V.stk` và `setKs`): tạo/sửa/nhân bản/xóa bộ bao bì nhóm Trà / Cà phê / Khác (`bunEd`, `dupBun`, `delBun`). Dữ liệu `S.bundles=[{id,name,grp:'tra'|'cf'|'khac',items:[{m,q}]}]` (q theo đơn vị gốc của NL, cho 1 ly), tự đồng bộ GAS (gộp theo id như mảng khác). Chọn bộ trong công thức pha chế = thêm từng dòng NL với đúng số lượng (`addBundle`), nên tồn kho/cost/đơn cũ không đổi cách tính. Xóa bộ không đụng công thức đã dùng.
6. **Thanh toán tiền mặt**: thêm hàng mệnh giá 500k · 200k · 100k · 50k · 20k · 10k (chạm cộng dồn, `cashAdd`) + nút ⌫ Xóa, chèn vào `cart()` ngay dưới hàng gợi ý. Kiểm quỹ (quy.js) đã có sẵn 500k/200k từ trước.

## Test
Đã chạy giả lập (jsdom, nạp đủ script theo thứ tự index.html): không lỗi JS; thẻ chế biến/pha chế có nút; tạo bộ bao bì; thêm bộ vào công thức đúng số lượng (cost 967đ = 567 + 2×200); sao chép công thức giữa món; hàng mệnh giá hiện. **Chưa thử trên máy thật / dữ liệu thật** — mở app, tải lại trang (bỏ cache) và thử: tab Kho › ② Chế biến (nút Sửa/Xóa), ③ Pha chế (＋ Chọn nguyên liệu → các tab nhóm, Sao chép), ⑥ Bộ bao bì, Bán hàng → giỏ → Tiền mặt (mệnh giá).

## `?v=` hiện tại (index.html): kho3.css=1, kho3.js=1 (các file khác như phiên 8–9).

## Việc có thể làm tiếp
- Tồn kho đang âm ở vài NL (VD Nước lọc, Nước đá) — kiểm kho / nhập hàng để chỉnh.
- Công thức chế biến lồng nhau (NL chế biến làm từ NL chế biến) vẫn chưa hỗ trợ.
- Cho phép chọn đơn vị (g/kg, ml/lít) khi nhập số lượng bao bì trong bộ (hiện theo đơn vị gốc, thường là "cái").
