# HANDOFF — SauCop Coffee (bàn giao cho phiên sau)

## 👉 PROMPT DÁN VÀO PHIÊN MỚI
> Làm việc với repo GitHub **tp9sach-ops/saucop** (nhánh main, web tĩnh GitHub Pages, không build). Đọc `HANDOFF.md` trước, rồi tự đọc code liên quan (không hỏi lại tên file). Tôi muốn nhận file/commit hoàn chỉnh, làm luôn không hỏi lại, xong đẩy thẳng GitHub và **cuối phiên luôn gửi lại prompt bàn giao (.md)**. Ô nhập số phải có phân cách chấm/phẩy. Sau khi sửa JS/CSS nhớ tăng `?v=` trong `index.html`.

**Trạng thái cuối phiên 8:** xong mục "Cập nhật phiên 8" bên dưới (MỘT link Apps Script duy nhất; đổi ở máy nào thì mọi máy tự đổi theo).

**Trạng thái cuối phiên 6:** xong mục "Cập nhật phiên 6" bên dưới (chọn NL dạng nút, hướng dẫn từng bước có đếm ngược, 100 món gợi ý, tab Học).

**Trạng thái cuối phiên 4:** thêm nút **✅ Trả món** (trong bill và trên từng thẻ ở tab Đơn); tab Đơn có 2 tab con ⏳ Chờ trả / ✅ Đã trả; đơn xếp theo thời gian tạo (cũ trên, mới dưới, cả theo ngày). Có nút ↩ Hoàn tác. `?v=` hiện: kho.js=3, kho.css=5.

**Quy tắc làm việc (chép nguyên văn vào mọi bàn giao):** sau MỖI câu trả lời phải đính kèm file handoff .md cập nhật để phiên mới không có bộ nhớ vẫn tiếp tục đúng và chi tiết; nếu không đủ chỗ làm xong hết thì gửi handoff trước.

**Trạng thái cuối phiên 3:** đã xong và đã đẩy GitHub — Kho 5 bước (NL thô → Chế biến → Pha chế → Kiểm kho → Tổng tồn), bảng NL thô có SL bịch/chai/hộp/túi + tổng lượng + giá/đơn vị, Thống kê trong tab Báo cáo, bấm hình chỉ thêm giỏ / kính lúp mới mở, bill có hình + công thức. Đã test trình duyệt giả lập điện thoại (không lỗi JS); **chưa xem được ly 3D thật** vì máy test không tải được three.js → hãy mở bill trên máy thật để chắc hình ly hiện ra.

**Repo:** tp9sach-ops/saucop (GitHub Pages, nhánh main). Web app tĩnh, không build. Mở: https://tp9sach-ops.github.io/saucop/

## Cấu trúc file (thứ tự nạp trong index.html)
- `app.js` lõi: dữ liệu `S`, bán hàng, đơn, báo cáo, form chung, đồng bộ GAS.
- `link.js` (MỚI, phiên 8) nạp ngay sau app.js: link Apps Script duy nhất + tự đổi link trên mọi máy.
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
- Phiên 8: `S.link` = chuỗi `"<thời-điểm-ms>|<link /exec>"` — link đồng bộ chung (xem phiên 8).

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


## Cập nhật phiên 6 (chọn NL dạng nút, hướng dẫn từng bước, 100 món gợi ý, tab Học)
- **Bộ chọn nguyên liệu dạng nút + tag** (`pickMat(list,cb,{title,cur})` trong `kho2.js`): thay hẳn `<select>`. `rowsUI(box,R,pool,upd)` nay nhận `pool()` (mảng NL) và trả `draw` có `draw.add()` (nút ＋ mở bộ chọn). Bấm tên NL trong dòng = đổi NL. Dùng cho **Tạo công thức chế biến** (nhập tên + lượng thu được TRƯỚC, rồi ＋ chọn NL thô) và **Pha chế** (mixEd).
- **Các bước** `steps:[chuỗi | {t,min}]` lưu trên `mat` (kind prep) và `prod`. Số trong `{ }` tự nhân theo số mẻ/ly (vd `{50 g}`), `{85 °C}` không nhân. Có `min` → bước tự đếm ngược. `stepsUI` (trình sửa, nút ✨ tự tạo từ công thức), `autoSteps`, `runSteps({title,sub,steps,scale,done})` = màn hình từng bước: đếm ngược, hết giờ → rung + beep + Notification, wake-lock, +1 phút / tạm dừng / bỏ qua giờ. `prepRun` → "▶ Bắt đầu chế biến" → chạy wizard, xong bước cuối mới trừ NL thô/cộng NL chế biến. `prodDet` có nút "▶ Hướng dẫn pha" (`runProd`).
- **💡 Món gợi ý** (tab Món › nút, hoặc tab Học): `menu-catalog.js` (76 NL thô: Berino, Tam Mã, Hoàng Gia…, giá tham khảo + 19 NL chế biến chuẩn có bước/thời gian/nhiệt độ) và `menu-drinks.js` (100 món, 10 nhóm × 10, tag, giá bán gợi ý, lý do) nạp lười khi mở. Chi tiết món: cost, lãi, NL thô cần mua (nhãn hiệu/quy cách/giá), NL chế biến + công thức + bước, bước pha. "Cập nhật thêm món" → `importDrinks` tự tạo NL thô, NL chế biến, món, bước (đã có thì giữ nguyên; món có sẵn nhưng chưa có công thức thì được điền công thức, giữ giá). Tồn NL mới = 0, giá là giá tham khảo — sửa ở Kho.
- **Tab 🎓 Học** (`learn.js`, tab thứ 6): 5 cấp, 15 bài có hình SVG vẽ bằng code, mẹo, thực hành, tự kiểm tra, nút "Xem món thực hành"; tiến độ `S.learn={done:{id:1}}`.
- `kho.js` xuất `window.K` (ln, catOf, fq, fc, ul, nu, cv, uList, dU, ru, eqn, fix, UN, CATS, refreshPrep, mat) cho `kho2.js`. `?v=` hiện: kho.js=5, kho.css=7, kho2.js=1, kho2.css=1, learn.js=1. Không cần sửa GAS.
- Đã test giả lập điện thoại: không lỗi JS; nhập 100 món OK; wizard đếm ngược + cập nhật kho OK. Chưa thử rung/thông báo/âm trên máy thật (cần bấm cho phép thông báo).
- Phiên 6 bị hết lượt trước khi push; phiên 7 đã khôi phục nguyên vẹn code từ lịch sử, test lại trên giả lập điện thoại (không lỗi JS, 100 món nhập OK, bước 6 "Ủ trà" đếm ngược 08:00, xong cập nhật tồn 0 → 2000 ml) và đã đẩy lên main.
- Việc có thể làm tiếp: chạy thử rung/beep trên điện thoại thật; thêm hình thật cho bài học; sửa giá NL theo giá thực tế quán.

## Đồng bộ GAS
Tạo Google Sheet → Extensions > Apps Script → dán `gas/Code.gs` → Deploy > Web app (Execute as Me, Anyone) → copy link `/exec`. Từ phiên 8 link chung đã nhúng sẵn trong `link.js` (máy nào mở app cũng tự dùng); muốn đổi link thì bấm ☁ trên header và dán link mới (xem phiên 8). Tăng `rev` mỗi lần lưu; lệch `rev` thì tải bản server và gộp. Poll 3 giây (xem phiên 7).

## Việc tiếp theo (chưa làm)
1. ~~Gộp dữ liệu theo từng bản ghi~~ (đã làm ở phiên 7).
2. PWA (manifest + service worker).
3. Upload `logo.png` vào repo (đang dùng logo SVG tạm → 404 logo.png là bình thường).
4. Phân quyền chủ/nhân viên, chi phí cố định chia theo ngày, in bill khổ K80, xuất Excel lịch sử kiểm kho.
5. Công thức chế biến lồng nhau (NL chế biến làm từ NL chế biến khác) — hiện chỉ cho NL thô.
6. Gộp phần Học phong phú từ nhánh `ban-day-du-phien6` vào main (24 bài, 102 câu hỏi, lộ trình 12 tuần) — chờ user xác nhận.

Ghi chú cho người sửa: người dùng thích nhận file hoàn chỉnh hoặc bản vá find-and-replace rõ ràng (đoạn TÌM nguyên văn + đoạn THAY BẰNG), làm luôn không hỏi lại; sau mỗi phiên gửi lại prompt bàn giao như file này. Tăng `?v=` trong index.html khi sửa file JS/CSS để điện thoại không dùng bản cache.

## Cập nhật phiên 7 — Đồng bộ đa thiết bị tự động, 2 chiều
- Lỗi cũ: link GAS (`scG`) chỉ nằm trong localStorage từng máy → máy mới "Chưa kết nối"; xung đột thì ghi đè toàn bộ dữ liệu; poll 20s; bỏ qua khi có modal.
- app.js (khối ĐỒNG BỘ GAS, `?v=3`):
  - Mở app bằng `?sync=<link /exec>` → tự lưu link rồi xóa khỏi URL (từ phiên 8 không còn cần thiết, vẫn chạy được nhưng `link.js` sẽ ép về link chung nếu link đó cũ hơn).
  - Gộp 3 chiều theo từng bản ghi (id) với `base` (`localStorage.scBase`) = bản đồng bộ lần trước: thêm/sửa/xóa ở 2 máy đều giữ; trùng sửa thì từng trường, `stock` cộng dồn chênh lệch; mảng có `t` được sắp theo thời gian.
  - Lưu sau 250ms; poll 3s bằng action `rev` nhẹ (chỉ đọc ô A1); khi server mới hơn thì tải, gộp, vẽ lại (`paint()`, hoãn nếu đang mở modal hoặc đang gõ). Sự kiện online/focus/visibility cũng kích hoạt đồng bộ.
  - Không còn alert "Thiết bị khác vừa cập nhật".
- gas/Code.gs: thêm action `rev`. **Phải Deploy lại Web app (New version)** để poll nhanh; nếu chưa, app tự rơi về `load` mỗi ~9s.
- Test: 2 trình duyệt + GAS giả (scratchpad sync_test.py): nhận tức thì, sửa đồng thời, xóa, tồn kho đều đúng.

## Cập nhật phiên 8 — MỘT đường link duy nhất, đổi ở đâu cũng lan sang mọi máy
- File mới `link.js` (nạp ngay sau `app.js`, `?v=1` trong index.html). Không sửa app.js và không sửa GAS: chỉ "bọc" lại `apply`, `sync`, `cfgF` của app.js (đó là hàm khai báo toàn cục nên gán lại được).
- Link mặc định nhúng trong mã: `DEF` = `https://script.google.com/macros/s/AKfycbzkOII1uGjLBfLM6X0WzqnsKNWAYEPddHNaLdcMYfe7aKW4TWUIJ7ox6aepofgS6ngxEg/exec`. `LK = '<ms>|'+DEF` là "bản link của mã nguồn" kèm thời điểm. Khi mở app, nếu `S.link` cũ hơn `LK` → máy tự đặt `scG=DEF` (reset `rev=0`, `base=null` để gộp hợp nhất, không xóa nhầm) và đẩy `S.link` lên server. Máy mới (chưa có link) cũng tự dùng `DEF`, không cần dán hay `?sync=`.
- **Đổi link ở 1 máy** (nút ☁ → dán link mới → Lưu → `setLink`): ping link mới (action `load`, hỏng thì từ chối, giữ link cũ) → ghi `S.link = Date.now()+'|'+linkMới` và đồng bộ lên link CŨ (để các máy khác đọc được) → chuyển `scG` sang link mới (`rev=0`, `base=null`) → đồng bộ toàn bộ dữ liệu lên link mới. Nếu link cũ không phản hồi thì báo rõ các máy khác chưa tự nhận được, phải dán link mới thủ công.
- **Các máy khác**: mỗi lần đồng bộ (3s) `apply` gộp `S.link` theo quy tắc "thời điểm mới hơn thắng" (không để máy lưu sau ghi đè), rồi `follow()` thấy `S.link` khác link đang dùng → ping link mới (hỏng thì thử lại sau 30s) → chuyển theo và đồng bộ ngay.
- Muốn đổi link mặc định trong mã (ví dụ sau này đổi Apps Script): sửa `DEF` và đặt `LK` = số ms hiện tại + `'|'` + `DEF`; mọi máy mở bản mới sẽ tự ép về link đó.
- Test bằng mô phỏng (Node, 3 máy + máy chủ GAS giả, scratchpad/sim): máy cũ đang ở link khác tự về link chung và giữ đủ dữ liệu (a1,b1); máy mới tự dùng link chung; A đổi sang link mới → B, C, và máy D còn ở link cũ đều tự theo sang; đơn nhập sau đó đến mọi máy; link hỏng bị từ chối. **Chưa thử trên máy thật / Apps Script thật.**
- Cần làm trên thiết bị: mở app (tải lại trang để bỏ cache) trên TỪNG máy ít nhất 1 lần sau khi GitHub Pages cập nhật; từ đó trở đi đổi link ở máy nào cũng lan sang các máy còn lại. Máy tắt/offline lúc bạn đổi link sẽ tự theo ở lần mở và đồng bộ kế tiếp, miễn link CŨ còn chạy.
- GAS: `gas/Code.gs` không đổi, nhưng nếu dùng link mới (sheet khác) thì phải dán `gas/Code.gs` + `gas/KhachHang.gs` vào Apps Script đó và Deploy Web app (Anyone).

QUY TẮC LÀM VIỆC (giữ nguyên): sau MỖI câu trả lời phải đính kèm file handoff .md cập nhật để phiên mới không có bộ nhớ vẫn tiếp tục đúng và chi tiết; nếu không đủ chỗ làm xong hết thì gửi handoff trước.
