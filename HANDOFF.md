# HANDOFF — SauCop Coffee (bàn giao cho phiên sau)

## 👉 PROMPT DÁN VÀO PHIÊN MỚI
> Làm việc với repo GitHub **tp9sach-ops/saucop** (nhánh main, web tĩnh GitHub Pages, không build). Đọc `HANDOFF.md` trước, rồi tự đọc code liên quan (không hỏi lại tên file). Tôi muốn nhận file/commit hoàn chỉnh, làm luôn không hỏi lại, xong đẩy thẳng GitHub và **cuối phiên luôn gửi lại prompt bàn giao (.md)**. Ô nhập số phải có phân cách chấm/phẩy. Sau khi sửa JS/CSS nhớ tăng `?v=` trong `index.html`.

**Trạng thái cuối phiên 4:** thêm nút **✅ Trả món** (trong bill và trên từng thẻ ở tab Đơn); tab Đơn có 2 tab con ⏳ Chờ trả / ✅ Đã trả; đơn xếp theo thời gian tạo (cũ trên, mới dưới, cả theo ngày). Có nút ↩ Hoàn tác. `?v=` hiện: kho.js=3, kho.css=5.

**Quy tắc làm việc (chép nguyên văn vào mọi bàn giao):** sau MỖI câu trả lời phải đính kèm file handoff .md cập nhật để phiên mới không có bộ nhớ vẫn tiếp tục đúng và chi tiết; nếu không đủ chỗ làm xong hết thì gửi handoff trước.

**Trạng thái cuối phiên 3:** đã xong và đã đẩy GitHub — Kho 5 bước (NL thô → Chế biến → Pha chế → Kiểm kho → Tổng tồn), bảng NL thô có SL bịch/chai/hộp/túi + tổng lượng + giá/đơn vị, Thống kê trong tab Báo cáo, bấm hình chỉ thêm giỏ / kính lúp mới mở, bill có hình + công thức. Đã test trình duyệt giả lập điện thoại (không lỗi JS); **chưa xem được ly 3D thật** vì máy test không tải được three.js → hãy mở bill trên máy thật để chắc hình ly hiện ra.

**Repo:** tp9sach-ops/saucop (GitHub Pages, nhánh main). Web app tĩnh, không build. Mở: https://tp9sach-ops.github.io/saucop/

## Cấu trúc file (thứ tự nạp trong index.html)
- `app.js` lõi: dữ liệu `S`, bán hàng, đơn, báo cáo, form chung, đồng bộ GAS.
- `mobile.js` sửa lỗi `open` trên điện thoại + tối ưu vẽ ly 3D.
- `theme.js` màn Bán hàng kiểu menu (thẻ món, tìm kiếm, nhóm, nút giỏ nổi, nút ✎ sửa và 🔍 kính lúp trên thẻ).
- `ui3d.js` icon 3D thanh điều hướng (vẽ theo thứ tự 5 tab: sell, ord, stk, prd, rep — đừng đổi thứ tự).
- `cupglb.js` ly 3D thật `cups3d/cup.glb`; `cup3d.js` ly 3D dựng bằng code (dự phòng). `draw3(canvas,col,fr,góc)`.
- `cupfix.js` khung xem ly to (zoomP) — **chỉ mở khi bấm nút kính lúp 🔍**; bấm hình/thẻ = thêm vào giỏ.
- `kho.js` + `kho.css` (MỚI) — Kho & Công thức, tab Món, ô số có phân cách, bill có hình. Ghi đè: `V.stk`, `V.prd`, `matDet`, `prepF`, `bill`; thêm `rawF, prepEd, prepRun, mixEd, ckStart, ckDet, prodDet, billItem, delMat, setKs`.
- `mascot-app.js` linh vật 3D. `gas/Code.gs` backend Google Sheet (lưu cả khối JSON `S`, không cần sửa khi thêm trường mới).

## Dữ liệu `S`
- `mats[]`: `{id,name,kind:'raw'|'prep',unit,stock,cost,min,y,rc:[{m,q,u}],img}` — `cost` là giá/1 đơn vị gốc; `prep` có `rc` (NL thô cho 1 mẻ) và `y` (lượng thu được/mẻ, theo `unit`).
- `prods[]`: `{id,name,price,cat,col,fr,rc:[{m,q,u}],img}` — `rc` = công thức pha chế 1 ly (NL chế biến hoặc thô).
- Dòng công thức `{m,q,u}`: **`q` luôn theo đơn vị gốc của NL** (`mat.unit`), `u` chỉ là đơn vị hiển thị (g/kg, ml/lít). Quy đổi: `cv(q,từ,sang)`; đổi đơn vị gốc của NL dùng `reUnit(m,U)` (tự quy đổi tồn, giá, mọi công thức, đơn cũ, lịch sử).
- `orders[]`: items `{id,n,q,price,cost,rc:[[m,q,u]]}` (snapshot lúc bán; `id` món mới thêm để bill tìm hình). `buys[]`, `exps[]`, `waste[]` (`why:'Kiểm kho'`, `ck` = id lần kiểm nếu từ kiểm kho).
- MỚI: `preps[]` `{id,t,m,b,out,c,use:[[m,q]]}` lịch sử chế biến; `checks[]` `{id,t,from,note,orders,cups,rows:[{m,n,u,sys,act,used,diff,c,pc}],loss,uv,pct}` lịch sử kiểm kho.

## Luồng nghiệp vụ (tab Kho, 4 bước bấm)
1. **NL thô**: tên, đơn vị (g/kg/ml/lít/cái/gói/chai/hộp), giá mua X đ cho Y đơn vị → cost/đơn vị; tồn; cảnh báo. Nhập hàng = `buyF` (giá vốn bình quân).
2. **Công thức chế biến**: thêm dòng NL thô + số lượng (chọn g/kg hoặc ml/lít) → tên NL chế biến đầu ra + thu được bao nhiêu (g/kg/ml/lít) → tổng cost/mẻ, cost/đơn vị. Lưu 1 lần. Lần sau bấm **🧪 Chế biến** → số mẻ (± hoặc nhập lượng muốn ra) → trừ NL thô, cộng NL chế biến (cost bình quân), hiện "đủ pha ≈ N ly" cho các món dùng NL đó.
3. **Công thức pha chế**: chọn món (menu bán) → dòng NL chế biến/thô + số lượng → cost/ly, lãi, %, số ly dự kiến.
4. **Kiểm kho**: nhập tồn thực tế (ô trống = bỏ qua, nút "= Khớp"). Hao hụt = tồn hệ thống − thực tế; chi phí = hao hụt × cost; % dòng = hao hụt / lượng đã dùng (bán + chế biến) từ lần kiểm trước; % tổng = tổng chi phí hao hụt / giá trị đã dùng. Lưu: tồn = thực tế, ghi `waste` (vào báo cáo), lưu `checks` kèm ngày giờ dd/mm/yyyy hh:mm:ss.
- **Tab Món**: giá cost, lãi, biên; "Dự kiến theo NL chế biến" = min(tồn NL trực tiếp / định lượng); "Dự kiến theo NL thô" = quy NL chế biến về NL thô theo công thức (q/y × rc) rồi min(tồn thô / nhu cầu).
- **Ô số**: `kho.js` tự đổi mọi `input[type=number]` thành ô text có phân cách (1.234.567,5). Thuộc tính `.value` của ô được ghi đè để code cũ vẫn đọc số thô ("1234567.5") → `+el.value` vẫn đúng. Gõ "." = dấu thập phân.
- **Bill**: mỗi dòng món có hình ly 3D; chạm → popup hình to (ly xoay), tên, công thức pha chế 1 ly (+ tổng cho n ly), cost/lãi.

## Cập nhật phiên 3 (Kho nâng cao + Tổng tồn + Thống kê)
- **NL thô có quy cách đóng gói**: `mat.pk` (bịch/chai/hộp/túi/gói/lon/thùng/hũ) + `mat.ps` (1 pk chứa bao nhiêu theo đơn vị gốc; `reUnit` tự quy đổi `ps`). Bảng NL thô (`matTable` trong kho.js, dùng chung cho bước ① và trang Tổng tồn) có cột: **SL** (số bịch/chai… hoặc đơn vị gốc) · **Tổng lượng** (g/kg/ml/lít kèm quy đổi) · **Giá / đơn vị** (đ/pk, đ/g, đ/kg…) · **Giá vốn tồn** (+ thanh tỉ lệ). Mobile (≤600px) tự chuyển thành thẻ xếp dọc (dùng `data-l`).
- **Bước ⑤ Tổng tồn** (`vSum`, tab Kho, nút thứ 5): biểu đồ vòng giá vốn NL thô vs chế biến, thẻ tổng (giá vốn thô / chế biến / tổng, hao hụt theo kỳ day/7/month/all, SP dự kiến theo NL chế biến & NL thô, số mặt hàng sắp hết, doanh thu dự kiến), bảng NL thô, bảng NL chế biến, bảng SP dự kiến theo món, bảng hao hụt theo NL (tách từ kiểm kho / hao hụt lẻ). Nút 🖨 In.
- **Thống kê** (`vStats`, nối vào cuối `V.rep` = tab Báo cáo, theo bộ lọc `rg`): lợi nhuận ròng, lãi gộp, giá vốn bán, chi phí hao hụt, chi phí phát sinh, số ly; **danh mục bán chạy** top 10 (ly, doanh thu, giá vốn, lãi); hao hụt theo NL; chi phí phát sinh theo khoản.
- Không đổi cấu trúc dữ liệu cũ (chỉ thêm `pk`, `ps` tùy chọn) → không cần sửa GAS. `?v=` hiện: kho.js=2, kho.css=4.

## Cập nhật phiên 6 (công thức bằng nút, các bước hẹn giờ, 100 món, kiến thức)
- **Chọn nguyên liệu bằng nút** (`pickUI` trong kho.js): tìm kiếm + tag + (tab NL chế biến / NL thô); bỏ hết `<select>`. `prepEd` thứ tự: ① tên đầu ra → ② NL thô (nút ＋) → ③ các bước → ④ cost. `mixEd`: món cũng chọn bằng nút.
- **Các bước thực hiện**: `m.steps` (NL chế biến) và `p.steps` (món) = mảng `{t, min?}`. Trong `t`, số dạng `{50 g}` tự nhân theo số mẻ (`stepHtml` trong lib.js); `{85 °C}`/phút/giây không nhân. `stepsUI` (kho.js) là trình sửa bước; nút ✨ tạo bước từ nguyên liệu.
- **Wizard** `runSteps({title,steps,k,intro,doneLabel,onDone})` (lib.js): đếm ngược tự chạy, hết giờ rung + beep + Notification, giữ sáng màn hình. `prepRun` bấm Xác nhận → wizard → hoàn tất mới trừ kho (có link bỏ qua). Món: `playP(id)` từ `prodDet`. Lưu ý: iOS Safari không hỗ trợ rung; thông báo nền chỉ chạy khi trình duyệt cho phép.
- **💡 Thư viện món gợi ý** (nút ở tab Món, `libOpen`): dữ liệu tải lười từ `menu-catalog.js` (nguyên liệu thô có nhãn hiệu/quy cách/giá THAM KHẢO + 19 công thức chế biến), `menu-d1.js` + `menu-d2.js` (100 món, 10 nhóm × 10, tag). Nhập vào hệ thống bằng `libAdd/libAddPrep`: tự ghép NL đã có (theo `sid` hoặc tên/alias, cùng loại đơn vị; khác loại thì tạo "(mẫu)"), tạo NL thô/NL chế biến/món, kèm bước, ghi chú lý do. Món có `sid`, `tags`, `note`. Validator ở scratchpad không nằm trong repo.
- **🎓 Tab Học** (`V.learn` trong lib.js, dữ liệu `learn-data.js`: 6 cấp × 4 bài, quiz, bài kiểm tra cuối cấp, lộ trình 12 tuần). Tiến độ lưu `S.learn={done,quiz,exam,pr}`.
- `?v=` hiện: kho.js=5, kho.css=7, lib.js=1, lib.css=1 (menu/learn nạp với ?v=1 trong lib.js — đổi `VER` khi sửa dữ liệu).

## Cập nhật phiên 5
- **Đơn vị cũ kiểu "500g"** (1 đơn vị = 500 g) tự quy đổi trong `fix()` (hàm `legacy`): unit→g/ml, tồn/giá/min/công thức/đơn/nhập/hao hụt/chế biến/kiểm kho đều nhân hệ số, tự đặt quy cách `pk` (mặc định "bịch") + `ps`. Chạy 1 lần rồi lưu.
- Cột SL của NL thô: có quy cách → "4 bịch"; đơn vị g/ml mà chưa có quy cách → "—".
- **Tìm kiếm + nút phân loại** (kq/kc, `bar()`, `hit()`, `kSearch`, `kCat`) ở NL thô, Chế biến, Pha chế, Tổng tồn. NL có trường `cat` (nhập ở form; nếu trống thì đoán theo tên: `catOf`). Món dùng `p.cat`.
- **Chế biến dạng nút** (`prepList`): chạm = chọn đầu ra/số mẻ (`prepRun`), ấn giữ = sửa (`prepEd`).
- **Ấn giữ** dùng chung: thuộc tính `data-hold="mã JS"`, `holdOf()` tự nhận thẻ món `.pc` (→ `qtyF(id)` thêm n ly) và nút +/− trong giỏ `.q` (→ `qtyF(id,1)` đặt số lượng). Giữ nút +/− của `.stepper` = tăng nhanh liên tục.
- **Tab Đơn**: chạm không làm gì; ấn giữ đơn = xem bill; quẹt thanh `.sw` sang phải (≥85%) = `serveOrder`. Bill cũng dùng thanh quẹt. Hoàn tác có confirm.
- `?v=` hiện: kho.js=4, kho.css=6.

## Cập nhật phiên 4 (Trả món)
- Đơn có thêm trường tùy chọn `done` (timestamp lúc trả món); không có `done` = đang chờ trả. "Trả món" = giao món cho khách; KHÔNG đổi tồn kho hay doanh thu.
- `V.ord` ghi đè trong kho.js (cuối file): sắp `S.orders` theo `t` tăng dần, nhóm theo ngày; biến `os` ('wait'|'done'); hàm `setOs`, `serveOrder(k)`, `unserveOrder(k)` (k = chỉ số trong `S.orders`). Bill (`window.bill`) có nút Trả món / Hoàn tác. Báo cáo không đổi. Không cần sửa GAS.

## Đồng bộ GAS
Tạo Google Sheet → Extensions > Apps Script → dán `gas/Code.gs` → Deploy > Web app (Execute as Me, Anyone) → copy link `/exec` → trong app bấm ☁ trên header, dán link. Tăng `rev` mỗi lần lưu; lệch `rev` thì tải bản server. Tự kéo mỗi 20 giây và khi quay lại tab (bỏ qua khi đang mở popup).

## Việc tiếp theo (chưa làm)
1. Gộp dữ liệu theo từng bản ghi (hiện ghi đè cả khối, thiết bị lưu sau thắng).
2. PWA (manifest + service worker).
3. Upload `logo.png` vào repo (đang dùng logo SVG tạm → 404 logo.png là bình thường).
4. Phân quyền chủ/nhân viên, chi phí cố định chia theo ngày, in bill khổ K80, xuất Excel lịch sử kiểm kho.
5. Công thức chế biến lồng nhau (NL chế biến làm từ NL chế biến khác) — hiện chỉ cho NL thô.

Ghi chú cho người sửa: người dùng thích nhận file hoàn chỉnh hoặc bản vá find-and-replace rõ ràng, làm luôn không hỏi lại; sau mỗi phiên gửi lại prompt bàn giao như file này. Tăng `?v=` trong index.html khi sửa file JS/CSS để điện thoại không dùng bản cache.
