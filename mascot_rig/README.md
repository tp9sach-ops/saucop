# Ổi Non – SAU CỐP: mascot có xương (rig)

- `mascot_rigged.glb` – nhân vật đã ghép từ 35 mảnh rời, có skin + 16 xương, 10 clip animation, lớp phủ biểu cảm. **Tải file này lên cùng thư mục** (Add file → Upload files).
- `index.html` – trang xem three.js (đặt cùng thư mục với GLB, chạy qua GitHub Pages hoặc máy chủ web).

## Xương
root › hips › chest › neck › head › leaf; chest › shoulder/elbow/wrist (L,R); hips › hip › ankle (L,R).
Mảnh cứng gắn trọng số 100% vào một xương; chỉ vùng tay áo gần vai và ống quần gần hông chuyển trọng số mềm.

## Clip
idle, wave, happy, surprised, love, cool, run, walk, sleep, think.

## Biểu cảm
Đầu là một khối có mắt/miệng vẽ sẵn trong texture, nên biểu cảm làm bằng lớp phủ gắn vào xương đầu (`ov_*`): mí mắt, mắt cười, mắt nhắm ngủ, mắt tim, kính râm, lông mày, miệng (cười lớn, tròn, cười kín, ngang), trái tim, dấu chấm than, chữ Z, tia sáng.

## Giới hạn
Bàn tay chỉ có một kiểu xòe mở – chưa có thumbs-up, nắm tay, cầm ly cà phê.
