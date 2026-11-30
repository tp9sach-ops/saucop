/* SauCop Coffee - Kiến thức pha chế: dữ liệu lộ trình học (6 cấp x 4 bài) */
window.LEARN={
levels:[
 {id:'l1',n:'Cấp 1',title:'Làm quen quầy bar',icon:'🌱',color:'#7cc57f',time:'Tuần 1–2',
  goal:'Sau cấp này bạn nhận biết đúng dụng cụ, giữ quầy sạch và an toàn, đong bằng cân thay vì ước lượng, và hiểu đá ảnh hưởng vị ly nước thế nào.',
  lessons:[
  {id:'l1a',title:'Quầy bar & dụng cụ',min:6,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><text x="180" y="24" text-anchor="middle" font-size="14" font-weight="bold" fill="#14532d">7 dụng cụ dùng mỗi ngày</text><rect x="10" y="138" width="340" height="8" rx="3" fill="#4a2c17"/><rect x="10" y="100" width="44" height="38" rx="5" fill="#4a2c17"/><rect x="16" y="106" width="32" height="12" fill="#7cc57f"/><rect x="14" y="92" width="36" height="6" rx="2" fill="#6b6a55"/><polygon points="68,84 92,84 84,110 92,136 68,136 76,110" fill="#c99a2e"/><polygon points="114,92 142,92 138,136 118,136" fill="#6b6a55"/><rect x="120" y="76" width="16" height="16" rx="3" fill="#14532d"/><ellipse cx="176" cy="84" rx="7" ry="10" fill="#c99a2e"/><rect x="174" y="92" width="4" height="44" fill="#6b6a55"/><path d="M206 96 A18 18 0 0 0 242 96 Z" fill="#fff" stroke="#6b6a55" stroke-width="2"/><rect x="238" y="92" width="22" height="4" fill="#6b6a55"/><circle cx="218" cy="102" r="2" fill="#6b6a55"/><circle cx="226" cy="104" r="2" fill="#6b6a55"/><rect x="262" y="84" width="30" height="52" rx="6" fill="#fff" stroke="#3b82c4" stroke-width="2"/><rect x="264" y="104" width="26" height="30" rx="4" fill="#c99a2e"/><rect x="316" y="80" width="8" height="48" rx="4" fill="#fff" stroke="#6b6a55" stroke-width="2"/><rect x="318" y="104" width="4" height="26" fill="#c0392b"/><circle cx="320" cy="130" r="8" fill="#c0392b"/><g fill="#14532d" text-anchor="middle" font-size="11"><text x="32" y="162">Cân</text><text x="80" y="162">Jigger</text><text x="128" y="162">Shaker</text><text x="176" y="162">Thìa bar</text><text x="224" y="162">Rây</text><text x="272" y="162">Bình trà</text><text x="320" y="162">Nhiệt kế</text></g><text x="180" y="188" text-anchor="middle" fill="#6b6a55">Cân điện tử là dụng cụ quan trọng nhất</text></svg>',
   body:[
    {h:'Quầy bar là bàn làm việc của bạn'},
    {p:'Người pha chế giỏi không phải người pha nhanh nhất, mà là người **luôn biết đồ nằm ở đâu** và dùng đúng dụng cụ. Trước khi học công thức, hãy làm quen 7 dụng cụ dùng mỗi ngày.'},
    {table:{head:['Dụng cụ','Dùng để','Lưu ý'],rows:[
      ['Cân điện tử','Cân trà, đường, mứt, đá','Chính xác 1 g; nhớ bấm **tare** về 0'],
      ['Jigger','Đong siro, nước cốt chanh','Vạch trong 15 / 30 / 45 ml'],
      ['Shaker','Lắc trà, sữa, đá cho lạnh nhanh','Đá 2/3 bình, lắc 10–15 giây'],
      ['Thìa bar','Khuấy, múc topping','Cán dài chạm đáy ly'],
      ['Rây lọc','Lọc bã trà, hạt','Rây mịn cho cốt trà'],
      ['Bình đựng cốt trà','Chứa trà đã pha','Có nắp, vạch ml, dán nhãn giờ'],
      ['Nhiệt kế','Đo nước 75–95 °C','Nhúng giữa nước, không chạm đáy']]}},
    {h:'Đầu ca làm 4 việc'},
    {ol:['Bật cân, kiểm tra pin và đơn vị (g).','Xếp dụng cụ sạch lên khay, đúng chỗ cố định.','Kiểm tra nhiệt kế và bình nước lọc.','Đọc nhãn cốt trà, topping còn trong hạn không.']},
    {tip:'Quy tắc 3 đúng: **đúng chỗ, đúng cỡ, đúng việc**. Dùng xong rửa sạch, lau khô và trả lại vị trí cũ để ca sau không phải tìm.'},
    {warn:'Dùng chung một thìa hoặc jigger cho nhiều nguyên liệu mà không rửa sẽ làm **lẫn mùi** và làm hỏng vị ly kế tiếp.'}],
   quiz:[
    {q:'Trước khi cân nguyên liệu vào cốc rỗng, bạn cần làm gì?',o:['Cộng trừ nhẩm khối lượng cốc','Bấm tare để cân về 0','Rót đầy cốc rồi mới cân','Tắt cân và bật lại'],a:1,why:'Tare trừ khối lượng cốc để số hiện đúng lượng nguyên liệu.'},
    {q:'Nhiệt kế nên nhúng ở đâu khi đo nước pha trà?',o:['Chạm đáy bình','Sát thành bình','Giữa khối nước, không chạm đáy','Để trên mặt nước'],a:2,why:'Chạm đáy hoặc thành sẽ đo sai vì nhiệt ở đó khác nhiệt giữa nước.'},
    {q:'Jigger dùng chủ yếu để làm gì?',o:['Lọc bã trà','Đong chính xác lượng chất lỏng nhỏ','Đo độ ngọt','Nghiền đá'],a:1,why:'Jigger có vạch ml để đong siro, nước cốt chanh đều tay.'}]},

  {id:'l1b',title:'Vệ sinh an toàn thực phẩm',min:7,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><rect x="18" y="14" width="112" height="172" rx="8" fill="#fff" stroke="#14532d" stroke-width="3"/><rect x="28" y="22" width="92" height="24" rx="5" fill="#3b82c4"/><text x="74" y="39" text-anchor="middle" font-size="14" font-weight="bold" fill="#fff">0–4 °C</text><line x1="18" y1="98" x2="130" y2="98" stroke="#14532d" stroke-width="2"/><line x1="18" y1="144" x2="130" y2="144" stroke="#14532d" stroke-width="2"/><rect x="30" y="64" width="22" height="34" rx="4" fill="#c99a2e"/><rect x="60" y="68" width="22" height="30" rx="4" fill="#7cc57f"/><rect x="90" y="72" width="22" height="26" rx="4" fill="#c0392b"/><rect x="30" y="112" width="30" height="32" rx="4" fill="#4a2c17"/><rect x="70" y="116" width="40" height="28" rx="4" fill="#c99a2e"/><rect x="150" y="14" width="196" height="64" rx="8" fill="#fff" stroke="#c99a2e" stroke-width="2"/><text x="160" y="34" font-weight="bold" fill="#4a2c17">Cốt trà lài</text><text x="160" y="52" fill="#6b6a55">Pha: 08:30 – 12/11</text><text x="160" y="68" fill="#c0392b">Hết hạn: 08:30 – 13/11</text><text x="150" y="104" font-weight="bold" fill="#14532d">FIFO: cũ dùng trước</text><rect x="150" y="114" width="54" height="30" rx="5" fill="#c99a2e"/><rect x="214" y="114" width="54" height="30" rx="5" fill="#7cc57f"/><rect x="278" y="114" width="54" height="30" rx="5" fill="#14532d"/><g fill="#fff" text-anchor="middle" font-size="11"><text x="177" y="133">Cũ</text><text x="241" y="133">Giữa</text><text x="305" y="133">Mới</text></g><text x="150" y="172" fill="#3b82c4" font-weight="bold">Rửa tay xà phòng ≥ 20 giây</text><text x="150" y="190" fill="#6b6a55">Trước ca, sau khi chạm rác</text></svg>',
   body:[
    {h:'Sạch là điều kiện để bán hàng'},
    {p:'Khách uống nước của bạn là **nhập thẳng vào miệng**, không qua nấu lại. Vì vậy vệ sinh quan trọng hơn mọi công thức. Vi khuẩn phát triển nhanh nhất ở khoảng **5–60 °C**, nên trà, sữa, topping không để ngoài lâu.'},
    {kv:[['Rửa tay','Xà phòng, chà ≥ 20 giây'],['Ngăn mát','0–4 °C'],['Cốt trà đã pha','Dùng trong 24 giờ'],['Nguyên tắc xếp kho','FIFO: nhập trước, xuất trước']]},
    {h:'4 thói quen bắt buộc'},
    {ul:['**Rửa tay** đầu ca, sau khi đi vệ sinh, chạm rác, điện thoại, tiền.','**Dán nhãn** tên món, giờ pha, giờ hết hạn lên mọi bình, hộp.','**FIFO**: hàng mới xếp phía sau, hàng cũ lên phía trước.','**Dùng kẹp, thìa** lấy topping; không dùng tay trần.']},
    {tip:'Kiểm tra nhiệt độ tủ mát mỗi đầu ca và ghi vào sổ. Tủ trên 5 °C là báo cho quản lý ngay.'},
    {warn:'Không đặt nguyên liệu trực tiếp xuống sàn, và không để sữa, trà pha ngoài bàn quá **2 giờ**. Nghi ngờ thì **bỏ**, đừng tiếc.'}],
   quiz:[
    {q:'Ngăn mát bảo quản sữa, trà nên ở nhiệt độ nào?',o:['10–15 °C','0–4 °C','−10 °C','Nhiệt độ phòng'],a:1,why:'0–4 °C làm vi khuẩn phát triển rất chậm mà không đóng băng nguyên liệu.'},
    {q:'FIFO nghĩa là gì?',o:['Hàng mới dùng trước','Hàng nhập trước dùng trước','Hàng rẻ dùng trước','Hàng nhiều dùng trước'],a:1,why:'FIFO (First In, First Out) giúp hàng cũ được dùng hết trước khi hết hạn.'},
    {q:'Nhãn trên bình cốt trà tối thiểu phải có gì?',o:['Tên khách','Tên món và giờ pha, giờ hết hạn','Giá bán','Tên nhà cung cấp'],a:1,why:'Có giờ pha và hạn dùng thì ai cũng biết còn dùng được hay không.'}]},

  {id:'l1c',title:'Đơn vị đo & quy đổi',min:5,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><text x="180" y="22" text-anchor="middle" font-size="14" font-weight="bold" fill="#14532d">Quy đổi cần nhớ</text><rect x="14" y="36" width="104" height="70" rx="8" fill="#fff" stroke="#c99a2e" stroke-width="2"/><text x="66" y="62" text-anchor="middle" font-size="16" font-weight="bold" fill="#4a2c17">1 oz</text><text x="66" y="84" text-anchor="middle" fill="#6b6a55">≈ 30 ml</text><rect x="128" y="36" width="104" height="70" rx="8" fill="#fff" stroke="#3b82c4" stroke-width="2"/><text x="180" y="62" text-anchor="middle" font-size="16" font-weight="bold" fill="#4a2c17">1 ml nước</text><text x="180" y="84" text-anchor="middle" fill="#6b6a55">≈ 1 g</text><rect x="242" y="36" width="104" height="70" rx="8" fill="#fff" stroke="#7cc57f" stroke-width="2"/><text x="294" y="62" text-anchor="middle" font-size="16" font-weight="bold" fill="#4a2c17">1 lít</text><text x="294" y="84" text-anchor="middle" fill="#6b6a55">= 1000 ml</text><text x="14" y="132" font-weight="bold" fill="#c0392b">Ước lượng bằng mắt</text><rect x="14" y="140" width="150" height="14" rx="4" fill="#c0392b" opacity="0.35"/><text x="170" y="152" fill="#c0392b">lệch 10–20 %</text><text x="14" y="178" font-weight="bold" fill="#14532d">Cân điện tử</text><rect x="14" y="184" width="150" height="8" rx="3" fill="#7cc57f"/><text x="170" y="192" fill="#14532d">lệch 1–2 %</text></svg>',
   body:[
    {h:'Ba đơn vị bạn dùng mỗi ngày'},
    {p:'Quán dùng **gam (g)** cho nguyên liệu đặc, **mililit (ml)** cho chất lỏng và đôi khi **oz** (ounce) khi đọc công thức nước ngoài.'},
    {kv:[['1 oz','≈ 30 ml (chính xác 29,6 ml)'],['1 ml nước','≈ 1 g'],['1 lít','1000 ml ≈ 1000 g nước'],['1 kg','1000 g']]},
    {h:'Vì sao cân thay vì ước lượng?'},
    {ul:['**Cùng thể tích, khác khối lượng**: 100 ml mật ong nặng khoảng 140 g, còn 100 ml nước chỉ 100 g.','Một muỗng đầy hay vơi chênh nhau cả chục gam đường.','Cân giúp **mọi nhân viên pha ra cùng một vị** và tính được giá vốn chính xác.']},
    {table:{head:['Nguyên liệu','Cách đong','Ví dụ'],rows:[['Nước, trà, sữa tươi','ml hoặc g đều được','150 ml'],['Đường, bột, trà khô','Cân g','50 g'],['Siro, mứt, sữa đặc','Cân g cho chuẩn','30 g'],['Đá','Cân g','150 g']]}},
    {tip:'Với chất sánh như mứt, sữa đặc, hãy **đặt ly lên cân, bấm tare rồi rót** trực tiếp. Không cần dùng thêm dụng cụ, không dính tay.'},
    {warn:'Công thức nước ngoài ghi **oz** có thể là oz chất lỏng (30 ml) hoặc oz khối lượng (28 g). Hãy đọc kỹ trước khi quy đổi.'}],
   quiz:[
    {q:'1 oz chất lỏng xấp xỉ bao nhiêu ml?',o:['10 ml','30 ml','100 ml','250 ml'],a:1,why:'1 oz ≈ 30 ml, nên jigger 1 oz đong 30 ml.'},
    {q:'Lý do chính nên cân nguyên liệu?',o:['Cho đẹp mắt','Để pha ra vị ổn định và tính giá vốn đúng','Để pha chậm lại','Vì cân rẻ'],a:1,why:'Cân giảm sai lệch giữa người pha và giữa các lần pha.'},
    {q:'100 ml nước nặng khoảng bao nhiêu?',o:['50 g','100 g','140 g','200 g'],a:1,why:'Với nước, 1 ml ≈ 1 g.'}]},

  {id:'l1d',title:'Đá & nước',min:6,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><path d="M40 34 L120 34 L112 150 L48 150 Z" fill="#fff" stroke="#3b82c4" stroke-width="3"/><path d="M44 80 L116 80 L112 150 L48 150 Z" fill="#c99a2e" opacity="0.55"/><rect x="54" y="42" width="24" height="24" rx="3" fill="#b9dcf5" stroke="#3b82c4"/><rect x="82" y="44" width="24" height="24" rx="3" fill="#b9dcf5" stroke="#3b82c4"/><rect x="58" y="70" width="24" height="24" rx="3" fill="#b9dcf5" stroke="#3b82c4"/><rect x="86" y="74" width="24" height="24" rx="3" fill="#b9dcf5" stroke="#3b82c4"/><text x="80" y="172" text-anchor="middle" font-weight="bold" fill="#14532d">Đá viên lớn</text><text x="80" y="190" text-anchor="middle" fill="#6b6a55">tan chậm</text><path d="M160 34 L240 34 L232 150 L168 150 Z" fill="#fff" stroke="#3b82c4" stroke-width="3"/><path d="M164 70 L236 70 L232 150 L168 150 Z" fill="#c99a2e" opacity="0.55"/><g fill="#b9dcf5" stroke="#3b82c4"><circle cx="180" cy="50" r="6"/><circle cx="196" cy="56" r="6"/><circle cx="212" cy="50" r="6"/><circle cx="188" cy="72" r="6"/><circle cx="206" cy="76" r="6"/><circle cx="222" cy="68" r="6"/></g><text x="200" y="172" text-anchor="middle" font-weight="bold" fill="#14532d">Đá nhuyễn</text><text x="200" y="190" text-anchor="middle" fill="#6b6a55">tan nhanh</text><text x="262" y="48" font-weight="bold" fill="#4a2c17">Tỉ lệ đá</text><rect x="262" y="56" width="84" height="16" rx="4" fill="#fff" stroke="#6b6a55"/><rect x="262" y="56" width="50" height="16" rx="4" fill="#3b82c4"/><text x="262" y="92" fill="#6b6a55">~60 % thể tích</text><text x="262" y="124" font-weight="bold" fill="#c0392b">Đá tan = nước</text><text x="262" y="142" fill="#6b6a55">ly bị loãng dần</text></svg>',
   body:[
    {h:'Đá không chỉ để làm lạnh'},
    {p:'Đá chiếm **40–60 % ly nước** của bạn, nên chất lượng đá và nước ảnh hưởng trực tiếp đến vị. Mỗi viên đá tan sẽ **thêm nước vào ly**, làm vị nhạt dần, vì vậy công thức luôn phải tính cả phần đá tan.'},
    {table:{head:['Loại đá','Đặc điểm','Hợp với'],rows:[['Đá viên lớn','Tan chậm, ly giữ vị lâu','Cà phê, trà đá nguyên chất'],['Đá viên vừa','Phổ biến nhất ở quán','Trà trái cây, trà sữa'],['Đá nhuyễn / bi','Lạnh nhanh, tan nhanh','Đá xay, soda, mojito']]}},
    {ul:['Tỉ lệ đá tham khảo: **150–200 g đá** cho ly 500 ml.','Ly đầy đá lạnh nhanh hơn và **ít tan hơn** ly ít đá, vì đá chạm nhau giữ lạnh.','Dùng **nước lọc** (không mùi clo) để làm đá và pha; nước tạp mùi làm trà mất hương.']},
    {tip:'Cho đá vào ly **trước**, rót nước sau. Rót trà nóng thẳng lên ít đá sẽ làm đá tan hơn một nửa và ly bị loãng.'},
    {warn:'Không dùng cốc hay thau từng đựng thứ khác để múc đá. Dùng **xẻng đá riêng**, vì tay và ly chạm đá là nguồn nhiễm khuẩn hay gặp nhất.'}],
   quiz:[
    {q:'Vì sao ly nước đầy đá thường ít bị loãng hơn ly ít đá?',o:['Đá đầy làm ly nặng hơn','Đá chạm nhau giữ lạnh nên tan chậm hơn','Đá đầy không tan','Do màu đá'],a:1,why:'Nhiều đá giữ nhiệt độ thấp lâu, nên lượng đá tan thành nước ít hơn.'},
    {q:'Loại đá nào tan chậm nhất?',o:['Đá nhuyễn','Đá bi nhỏ','Đá viên lớn','Đá bào'],a:2,why:'Diện tích bề mặt nhỏ thì tan chậm.'},
    {q:'Nên dùng gì để múc đá?',o:['Ly đang dùng','Tay đeo găng ướt','Xẻng đá riêng sạch','Cốc nhựa bất kỳ'],a:2,why:'Dụng cụ chuyên dụng sạch tránh nhiễm khuẩn.'}]}
  ],
  practice:['Cân 5 lần liên tiếp 30 g đường vào ly, ghi lại sai số; mục tiêu lệch không quá 1 g.','Dán nhãn (tên, giờ pha, hạn dùng) cho toàn bộ bình, hộp ở quầy và sắp xếp lại theo FIFO.','Đo nhiệt độ tủ mát đầu ca trong 3 ngày liên tiếp và ghi vào sổ.','Đổ 150 g đá viên và 150 g đá nhuyễn vào hai ly nước giống nhau, để 10 phút rồi cân phần nước tan để so sánh.'],
  exam:[
   {q:'Dụng cụ nào cho phép đong chính xác nhất khối lượng nguyên liệu?',o:['Muỗng ăn cơm','Cân điện tử','Ly nhựa có vạch','Mắt thường'],a:1,why:'Cân điện tử chính xác tới 1 g hoặc nhỏ hơn.'},
   {q:'Ngăn mát chuẩn có nhiệt độ?',o:['0–4 °C','8–12 °C','15–20 °C','Dưới −5 °C'],a:0,why:'0–4 °C là khoảng an toàn cho nguyên liệu tươi.'},
   {q:'1 oz chất lỏng xấp xỉ?',o:['3 ml','15 ml','30 ml','60 ml'],a:2,why:'1 oz ≈ 30 ml.'},
   {q:'Nguyên tắc FIFO là?',o:['Hàng mới dùng trước','Hàng cũ dùng trước','Hàng đắt dùng trước','Hàng lẻ dùng trước'],a:1,why:'First In First Out.'},
   {q:'Điều nào làm ly nước đá bị loãng dần?',o:['Đá tan thành nước','Đường lắng đáy','Trà bay hơi','Ly cách nhiệt'],a:0,why:'Đá tan thêm nước vào ly.'}]},
 {id:'l2',n:'Cấp 2',title:'Nền tảng về trà',icon:'🍃',color:'#c99a2e',time:'Tuần 3–4',
  goal:'Sau cấp này bạn pha được cốt trà chuẩn, nấu siro đúng độ ngọt và lập được công thức trà trái cây cân bằng với siro/mứt Berino.',
  lessons:[
  {id:'l2a',title:'Các loại trà & nhiệt độ ủ',min:7,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><text x="180" y="20" text-anchor="middle" font-size="14" font-weight="bold" fill="#14532d">Nhiệt độ nước theo loại trà</text><g font-size="11" fill="#4a2c17"><text x="8" y="53">Trà xanh · 2–3 phút</text><text x="8" y="81">Trà lài · 3–5 phút</text><text x="8" y="109">Ô long · 4–5 phút</text><text x="8" y="137">Trà đen · 3–5 phút</text><text x="8" y="165">Trà hoa · 5–8 phút</text></g><rect x="148" y="38" width="39" height="18" rx="4" fill="#7cc57f"/><rect x="187" y="66" width="38" height="18" rx="4" fill="#7cc57f"/><rect x="225" y="94" width="39" height="18" rx="4" fill="#c99a2e"/><rect x="264" y="122" width="38" height="18" rx="4" fill="#4a2c17"/><rect x="264" y="150" width="38" height="18" rx="4" fill="#c0392b"/><line x1="110" y1="30" x2="110" y2="174" stroke="#6b6a55" stroke-dasharray="3 3"/><line x1="340" y1="30" x2="340" y2="174" stroke="#6b6a55" stroke-dasharray="3 3"/><g font-size="11" fill="#6b6a55" text-anchor="middle"><text x="110" y="190">70 °C</text><text x="187" y="190">80</text><text x="263" y="190">90</text><text x="340" y="190">100</text></g></svg>',
   body:[
    {h:'Cùng là trà, nhưng mỗi loại một cách pha'},
    {p:'Hầu hết trà đều từ cây trà (Camellia sinensis), khác nhau ở mức lên men. Càng ít lên men càng **mỏng, dễ chát**, nên cần nước **mát hơn**. Càng lên men càng đậm, chịu được nước nóng hơn.'},
    {table:{head:['Loại trà','Đặc điểm','Nước','Ủ'],rows:[
      ['Trà xanh','Thanh, hơi chát','75–80 °C','2–3 phút'],
      ['Trà lài','Trà xanh ướp hoa lài, thơm','80–85 °C','3–5 phút'],
      ['Ô long','Giữa xanh và đen, thơm hậu ngọt','85–90 °C','4–5 phút'],
      ['Trà đen (Hoàng Gia)','Đậm, vị mạnh','90–95 °C','3–5 phút'],
      ['Trà hoa (cúc, atiso)','Không phải trà thật, dịu','90–95 °C','5–8 phút']]}},
    {p:'Bảng trên dành cho **pha ly nhỏ**. Khi pha **cốt trà số lượng lớn** ở quán, ta dùng thời gian ủ dài hơn (ví dụ trà lài 8 phút) để có vị đậm, vì sau đó còn pha loãng với đá.'},
    {tip:'Không có nhiệt kế thì tắt bếp, để nước sôi nguội 2–3 phút sẽ còn khoảng 90 °C. Dù vậy **nên dùng nhiệt kế** để pha lặp lại đúng.'},
    {warn:'Nước 100 °C đổ thẳng vào trà xanh, trà lài làm **cháy lá**, nước đắng chát và mất mùi hoa. Ủ quá thời gian cũng cho kết quả tương tự.'}],
   quiz:[
    {q:'Trà lài nên pha ở khoảng nhiệt độ nào?',o:['60–65 °C','80–85 °C','100 °C','Nước lạnh'],a:1,why:'Trà lài là trà xanh ướp hoa, nước 80–85 °C giữ hương mà không chát.'},
    {q:'Vì sao trà xanh cần nước mát hơn trà đen?',o:['Vì lá xanh hơn','Vì ít lên men, dễ chát và cháy lá','Vì nước nóng làm đổi màu ly','Vì trà xanh có ít nước'],a:1,why:'Trà ít lên men nhạy với nhiệt, nước quá nóng làm ra vị chát.'},
    {q:'Khác biệt giữa pha ly nhỏ và pha cốt trà số lượng lớn là?',o:['Dùng lá khác loại','Ủ đậm hơn vì còn pha loãng với đá','Dùng nước lạnh','Không cần cân'],a:1,why:'Cốt trà đậm để khi thêm đá và nước vẫn đủ vị.'}]},

  {id:'l2b',title:'Pha cốt trà chuẩn & sốc nhiệt',min:8,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><text x="180" y="20" text-anchor="middle" font-size="14" font-weight="bold" fill="#14532d">Cốt trà lài: 4 bước</text><g fill="#fff" stroke="#14532d" stroke-width="2"><rect x="8" y="32" width="78" height="132" rx="8"/><rect x="96" y="32" width="78" height="132" rx="8"/><rect x="184" y="32" width="78" height="132" rx="8"/><rect x="272" y="32" width="80" height="132" rx="8"/></g><g fill="#14532d"><circle cx="22" cy="46" r="10"/><circle cx="110" cy="46" r="10"/><circle cx="198" cy="46" r="10"/><circle cx="286" cy="46" r="10"/></g><g fill="#fff" font-weight="bold" text-anchor="middle"><text x="22" y="50">1</text><text x="110" y="50">2</text><text x="198" y="50">3</text><text x="286" y="50">4</text></g><rect x="40" y="62" width="10" height="30" rx="5" fill="#fff" stroke="#6b6a55" stroke-width="2"/><rect x="42" y="76" width="6" height="14" fill="#c0392b"/><circle cx="45" cy="94" r="7" fill="#c0392b"/><circle cx="135" cy="80" r="16" fill="#fff" stroke="#c99a2e" stroke-width="3"/><path d="M135 80 V68 M135 80 L144 84" stroke="#4a2c17" stroke-width="2" fill="none"/><path d="M208 68 A16 16 0 0 0 240 68 Z" fill="#fff" stroke="#6b6a55" stroke-width="2"/><rect x="304" y="66" width="20" height="20" rx="3" fill="#b9dcf5" stroke="#3b82c4" stroke-width="2"/><rect x="296" y="82" width="20" height="20" rx="3" fill="#b9dcf5" stroke="#3b82c4" stroke-width="2"/><g font-size="11" fill="#4a2c17" text-anchor="middle"><text x="47" y="122">50 g trà</text><text x="47" y="138">1,5 L nước</text><text x="47" y="154" fill="#c0392b">85 °C</text><text x="135" y="122">Ủ 8 phút</text><text x="135" y="138">đậy nắp</text><text x="223" y="104">Lọc bỏ bã</text><text x="223" y="122">400 g đường</text><text x="223" y="138">khuấy tan</text><text x="312" y="122">500 g đá</text><text x="312" y="138">lạnh nhanh</text><text x="312" y="154" fill="#3b82c4">Sốc nhiệt</text></g><text x="180" y="188" text-anchor="middle" fill="#6b6a55">Được khoảng 2 lít, dùng trong 24 giờ</text></svg>',
   body:[
    {h:'Công thức cốt trà lài (khoảng 2 lít)'},
    {kv:[['Trà lài Tam Mã','50 g'],['Nước','1,5 lít, 85 °C'],['Thời gian ủ','8 phút'],['Đường','400 g'],['Đá sốc nhiệt','500 g'],['Bảo quản','Ngăn mát, ≤ 24 giờ']]},
    {p:'Tỉ lệ trà : nước khoảng **1 : 30**. Đây là công thức đậm, dùng để pha loãng thêm đá và các nguyên liệu khác.'},
    {h:'Các bước'},
    {ol:['Đo nước đạt **85 °C**, rót lên 50 g trà trong bình.','Khuấy nhẹ, đậy nắp và hẹn giờ **8 phút**.','Lọc qua rây, **không ép bã** (ép sẽ ra vị đắng). Cho 400 g đường vào khi trà còn ấm, khuấy tan.','Cho **500 g đá** vào ngay để hạ nhiệt nhanh.','Dán nhãn giờ pha, cho vào ngăn mát.']},
    {h:'Sốc nhiệt để làm gì?'},
    {p:'Hạ nhiệt thật nhanh giúp **giữ hương thơm**, trà **trong, không đục** và không bị mùi trà chín. Trà nguội chậm ngoài trời còn kéo dài thời gian ở vùng 5–60 °C, nơi vi khuẩn phát triển.'},
    {tip:'Sau khi sốc nhiệt, thử vị trước khi đưa vào ngăn mát. Cốt trà đúng chuẩn phải **thơm, ngọt nhẹ, không chát gắt**.'},
    {warn:'Ủ quá 8–10 phút hoặc ép bã mạnh cho trà **đắng chát**. Cốt trà để ngoài nhiệt độ phòng quá lâu sẽ **hỏng**, hãy bỏ khi quá 24 giờ.'}],
   quiz:[
    {q:'Trong công thức cốt trà lài, nước cần đạt bao nhiêu độ?',o:['60 °C','85 °C','100 °C','50 °C'],a:1,why:'85 °C vừa chiết vị mà không làm cháy lá.'},
    {q:'Mục đích chính của sốc nhiệt là gì?',o:['Làm trà ngọt hơn','Hạ nhiệt nhanh để giữ hương, trà trong và an toàn','Tăng lượng trà','Làm trà nóng lại'],a:1,why:'Làm lạnh nhanh giữ hương và rút ngắn thời gian ở vùng nhiệt dễ sinh vi khuẩn.'},
    {q:'Cốt trà đã pha nên dùng trong bao lâu ở ngăn mát?',o:['6 giờ','24 giờ','3 ngày','1 tuần'],a:1,why:'Quy chuẩn ở quán là tối đa 24 giờ để giữ hương và an toàn.'}]},

  {id:'l2c',title:'Siro đường & độ ngọt',min:6,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><text x="20" y="22" font-size="12" font-weight="bold" fill="#4a2c17">Siro 1 : 1 (500 g đường + 500 g nước)</text><rect x="20" y="30" width="100" height="30" fill="#c99a2e"/><rect x="120" y="30" width="100" height="30" fill="#3b82c4"/><text x="232" y="50" fill="#4a2c17">≈ 50 °Bx</text><text x="20" y="88" font-size="12" font-weight="bold" fill="#4a2c17">Siro 2 : 1 (1000 g đường + 500 g nước)</text><rect x="20" y="96" width="133" height="30" fill="#c99a2e"/><rect x="153" y="96" width="67" height="30" fill="#3b82c4"/><text x="232" y="116" fill="#4a2c17">≈ 67 °Bx</text><g fill="#fff" font-size="11" font-weight="bold" text-anchor="middle"><text x="70" y="50">đường</text><text x="170" y="50">nước</text><text x="86" y="116">đường</text><text x="186" y="116">nước</text></g><line x1="80" y1="164" x2="280" y2="164" stroke="#4a2c17" stroke-width="4" stroke-linecap="round"/><polygon points="170,164 190,164 180,184" fill="#6b6a55"/><circle cx="80" cy="152" r="12" fill="#c99a2e"/><circle cx="280" cy="152" r="12" fill="#7cc57f"/><text x="56" y="188" fill="#4a2c17" font-weight="bold">Ngọt</text><text x="266" y="188" fill="#14532d" font-weight="bold">Chua</text><text x="180" y="140" text-anchor="middle" fill="#6b6a55">Cần cân bằng</text></svg>',
   body:[
    {h:'Siro đường là gì?'},
    {p:'Siro là đường hòa tan trong nước. Vì đường tan sẵn nên hòa đều vào đồ **uống lạnh** tốt hơn đường cát (đường cát tan chậm trong nước lạnh, lắng đáy ly).'},
    {table:{head:['Tỉ lệ (theo khối lượng)','Cách nấu','Độ ngọt','Đặc điểm'],rows:[
      ['1 : 1','500 g đường + 500 g nước','≈ 50 °Bx','Loãng, dễ hòa, dùng nhanh (khoảng 2 tuần)'],
      ['2 : 1','1000 g đường + 500 g nước','≈ 67 °Bx','Đặc, ngọt đậm, bền hơn (1–2 tháng ngăn mát)']]}},
    {ul:['Đun lửa nhỏ, khuấy tới khi **đường tan hết**, không cần sôi sùng sục.','Để nguội, đổ vào bình sạch, **dán nhãn ngày nấu**.','Siro 2:1 ngọt gần gấp đôi siro 1:1 trên cùng thể tích, nên **ghi rõ loại** để không nhầm.']},
    {h:'Ngọt cần có chua'},
    {p:'Món lạnh được cảm nhận **kém ngọt hơn** món nóng, nên ly lạnh cần đường nhiều hơn một chút. Nhưng ngọt đơn thuần dễ ngán; thêm **một chút chua** (chanh, quất) sẽ làm vị tươi và cân bằng.'},
    {tip:'Thử vị bằng thìa nhỏ **sau khi thêm đá** hoặc dùng ly thử cùng nhiệt độ với ly bán, vì nếm khi còn ấm sẽ làm bạn bỏ ít đường.'},
    {warn:'Đun quá lâu hoặc quá lửa làm đường **cháy, ngả màu** và có vị khét; siro cũng bị đặc quá mức. Siro có mùi lạ hoặc đục thì bỏ.'}],
   quiz:[
    {q:'Siro 2:1 gồm tỉ lệ nào?',o:['1 đường : 1 nước','2 đường : 1 nước','1 đường : 2 nước','2 nước : 1 đường'],a:1,why:'2:1 là 2 phần đường : 1 phần nước theo khối lượng.'},
    {q:'Vì sao dùng siro thay vì đường cát cho đồ lạnh?',o:['Siro rẻ hơn','Siro đã tan sẵn nên hòa đều','Siro cho màu đẹp','Đường cát độc'],a:1,why:'Đường cát tan chậm trong nước lạnh và lắng đáy.'},
    {q:'Nên làm gì để ly nước ngọt không bị ngán?',o:['Thêm nhiều đường hơn','Thêm một chút chua','Thêm nhiều đá','Thêm muối thật nhiều'],a:1,why:'Chua cân bằng ngọt và làm vị tươi.'}]},

  {id:'l2d',title:'Trà trái cây & siro/mứt Berino',min:8,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><path d="M30 20 L120 20 L112 184 L38 184 Z" fill="#fff" stroke="#3b82c4" stroke-width="3"/><path d="M39 138 L111 138 L112 182 L38 182 Z" fill="#c0392b" opacity="0.85"/><rect x="39" y="128" width="72" height="10" fill="#7cc57f"/><path d="M38 84 L112 84 L111 128 L39 128 Z" fill="#c99a2e" opacity="0.6"/><rect x="46" y="28" width="26" height="26" rx="3" fill="#b9dcf5" stroke="#3b82c4"/><rect x="76" y="30" width="26" height="26" rx="3" fill="#b9dcf5" stroke="#3b82c4"/><rect x="52" y="58" width="26" height="26" rx="3" fill="#b9dcf5" stroke="#3b82c4"/><rect x="82" y="58" width="24" height="26" rx="3" fill="#b9dcf5" stroke="#3b82c4"/><text x="150" y="30" font-weight="bold" fill="#14532d">Khung ly 500 ml</text><rect x="150" y="42" width="12" height="12" fill="#b9dcf5" stroke="#3b82c4"/><text x="170" y="53" fill="#4a2c17">Đá 150–200 g</text><rect x="150" y="66" width="12" height="12" fill="#c99a2e"/><text x="170" y="77" fill="#4a2c17">Trà 120–150 ml</text><rect x="150" y="90" width="12" height="12" fill="#7cc57f"/><text x="170" y="101" fill="#4a2c17">Chua 10–15 ml</text><rect x="150" y="114" width="12" height="12" fill="#c0392b"/><text x="170" y="125" fill="#4a2c17">Mứt/siro 30–40 g</text><text x="150" y="156" fill="#6b6a55">Thêm nước lọc hoặc soda</text><text x="150" y="172" fill="#6b6a55">cho đủ vạch, rồi nếm thử</text></svg>',
   body:[
    {h:'Công thức khung: trà – mứt/siro – chua – đá'},
    {p:'Trà trái cây (trà đào, trà vải, trà dâu...) đều có chung **một khung**. Biết khung này, bạn tự tạo được món mới chỉ bằng cách đổi loại mứt/siro.'},
    {table:{head:['Thành phần','Vai trò','Lượng cho ly 500 ml'],rows:[
      ['Trà (cốt trà)','Nền, tạo hương trà','120–150 ml'],
      ['Mứt / siro Berino','Vị và mùi trái cây, ngọt','30–40 g'],
      ['Chua (chanh, quất)','Cân bằng, làm tươi','10–15 ml'],
      ['Đá','Làm lạnh, thêm thể tích','150–200 g'],
      ['Nước lọc / soda','Bù cho đủ ly','vừa đủ']]}},
    {p:'Đây là **mức khởi đầu để thử**. Hãy xem hướng dẫn trên bao bì Berino và nếm thử để chỉnh đến khi khách cảm thấy vừa miệng.'},
    {h:'Dùng mứt/siro đúng cách'},
    {ul:['**Cân** thay vì đổ ước, vì mứt đặc dễ lệch 10–20 g.','Cho mứt/siro vào ly **trước**, thêm trà, **khuấy đều đáy ly** rồi mới cho đá.','Mứt có xác trái cây thì dùng thìa sạch, không nhúng thìa đã chạm miệng, đậy nắp kín.','Ghi **ngày mở nắp** lên hũ, bảo quản theo hướng dẫn trên nhãn.']},
    {tip:'Nếu ly **chưa đủ thơm**, hãy tăng mứt thêm 5 g; nếu **ngọt gắt**, giảm mứt hoặc thêm 5 ml chanh, đừng thêm trà.'},
    {warn:'Mứt rót lên đá rồi mới khuấy sẽ **đóng cục dưới đáy**, ly đầu nhạt, ly cuối ngọt gắt.'}],
   quiz:[
    {q:'Vai trò của chanh/quất trong trà trái cây?',o:['Tăng màu','Cân bằng vị ngọt, làm tươi','Làm trà đậm hơn','Giữ lạnh'],a:1,why:'Chua cân bằng ngọt và tăng cảm giác tươi mát.'},
    {q:'Thứ tự nên làm khi pha trà trái cây?',o:['Đá, trà, mứt','Mứt/siro, trà, khuấy đều rồi thêm đá','Trà, đá, mứt','Mứt, đá, trà'],a:1,why:'Khuấy mứt tan với trà trước khi cho đá giúp vị đều.'},
    {q:'Vì sao nên cân mứt Berino?',o:['Mứt đặc, đong ước dễ lệch, vị không ổn định','Cân giúp mứt ngọt hơn','Vì mứt rất nhẹ','Chỉ để cho đẹp'],a:0,why:'Chất sánh khó đong bằng mắt, cân giúp mỗi ly giống nhau.'}]}
  ],
  practice:['Pha đúng 1 mẻ cốt trà lài (50 g trà, 1,5 L nước 85 °C, ủ 8 phút, 400 g đường, 500 g đá), ghi nhiệt độ và giờ pha.','Pha cốt trà lài cùng công thức nhưng ủ 5, 8 và 12 phút, nếm và ghi nhận khác biệt vị.','Nấu 500 g siro 1:1 và 500 g siro 2:1, dán nhãn riêng và so sánh độ ngọt khi pha vào cùng một lượng trà.','Làm một ly trà trái cây theo khung (mứt Berino 35 g, cốt trà 130 ml, chanh 10 ml, đá 170 g); điều chỉnh sau khi nếm.'],
  exam:[
   {q:'Nước pha trà xanh phù hợp nhất ở?',o:['75–80 °C','100 °C','50 °C','Nước đá'],a:0,why:'Trà xanh dễ chát nên cần nước mát hơn.'},
   {q:'Sốc nhiệt cốt trà nhằm?',o:['Hạ nhiệt nhanh để giữ hương và trà trong','Tăng độ đắng','Làm trà ngọt hơn','Giảm lượng đá dùng'],a:0,why:'Làm lạnh nhanh giữ hương và hạn chế vi khuẩn.'},
   {q:'Siro 1:1 nghĩa là?',o:['1 phần đường : 1 phần nước','1 muỗng đường : 1 ly nước','1 kg đường : 1 lít trà','1 phần mứt : 1 phần đá'],a:0,why:'Tỉ lệ theo khối lượng, 1 đường : 1 nước.'},
   {q:'Khung trà trái cây gồm?',o:['Trà, mứt/siro, chua, đá','Sữa, trà, đường','Cà phê, đá, sữa','Matcha, nước, đá'],a:0,why:'Bốn thành phần chính cộng nước lọc bù.'},
   {q:'Cốt trà lài pha xong nên dùng trong?',o:['24 giờ','3 ngày','1 tuần','Không giới hạn'],a:0,why:'Dùng trong 24 giờ ở ngăn mát.'}]},
 {id:'l3',n:'Cấp 3',title:'Trà sữa & topping',icon:'🧋',color:'#e0a96d',time:'Tuần 5–6',
  goal:'Sau cấp này bạn pha được ly trà sữa chuẩn, nấu trân châu mềm dẻo, làm các topping cơ bản và đánh được cheese foam, kem muối.',
  lessons:[
  {id:'l3a',title:'Trà sữa chuẩn: trà – sữa – đường – đá',min:7,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><path d="M24 20 L116 20 L108 182 L32 182 Z" fill="#fff" stroke="#4a2c17" stroke-width="3"/><path d="M28 112 L112 112 L108 182 L32 182 Z" fill="#c99a2e" opacity="0.75"/><path d="M28 92 L112 92 L112 112 L28 112 Z" fill="#f6e9cc"/><rect x="40" y="30" width="26" height="26" rx="3" fill="#b9dcf5" stroke="#3b82c4"/><rect x="72" y="34" width="26" height="26" rx="3" fill="#b9dcf5" stroke="#3b82c4"/><rect x="46" y="62" width="26" height="26" rx="3" fill="#b9dcf5" stroke="#3b82c4"/><text x="138" y="34" font-size="14" font-weight="bold" fill="#14532d">Tỉ lệ 6 : 2 : 1 : 6</text><text x="138" y="52" fill="#6b6a55">ly 500 ml</text><rect x="138" y="66" width="88" height="22" fill="#c99a2e"/><rect x="226" y="66" width="29" height="22" fill="#f6e9cc" stroke="#6b6a55"/><rect x="255" y="66" width="15" height="22" fill="#4a2c17"/><rect x="270" y="66" width="76" height="22" fill="#b9dcf5"/><g font-size="11" fill="#4a2c17"><text x="140" y="108">Trà 150 ml</text><text x="140" y="124">Sữa 50 ml</text><text x="140" y="140">Đường 25 g</text><text x="140" y="156">Đá 150 g</text></g><text x="138" y="184" fill="#c0392b">Trà phải đậm hơn vì sữa làm loãng</text></svg>',
   body:[
    {h:'Công thức khung 6 : 2 : 1 : 6'},
    {p:'Trà sữa là sự cân bằng của 4 thứ: **trà, sữa, đường, đá**. Một khung dễ nhớ cho ly 500 ml là tỉ lệ **trà 6 : sữa 2 : đường 1 : đá 6** theo khối lượng.'},
    {kv:[['Cốt trà đen/lài','150 ml'],['Sữa (tươi hoặc pha bột kem)','50 ml'],['Đường / siro','25 g'],['Đá','150 g']]},
    {p:'Từ khung này bạn chỉnh theo khẩu vị, nhưng **luôn ghi lại** thành công thức riêng của quán để mọi ca cùng pha một vị.'},
    {h:'Chọn loại sữa'},
    {table:{head:['Loại','Vị','Ưu điểm','Lưu ý'],rows:[
      ['Bột kem (non-dairy)','Béo ngậy, vị trà sữa truyền thống','Tiện, bền, rẻ, ổn định','Pha tan hoàn toàn trong nước ấm'],
      ['Sữa tươi','Thanh, béo nhẹ, tự nhiên','Vị sạch, hợp trà đen/ô long','Cần ngăn mát, dễ hỏng'],
      ['Sữa đặc','Ngọt béo đậm','Vừa tạo béo vừa ngọt','Giảm đường tương ứng']]}},
    {tip:'Có thể kết hợp: **bột kem tạo độ béo ngậy + sữa tươi tạo độ thanh**. Hãy thử nhiều tỉ lệ nhỏ và ghi lại công thức hợp khách của quán.'},
    {warn:'Sữa làm loãng hương trà, ly trà sữa **nhạt trà** thường do cốt trà chưa đủ đậm. Tăng cốt trà, đừng chỉ giảm sữa. Đừng rót sữa tươi vào trà còn quá nóng.'}],
   quiz:[
    {q:'Trong khung 6 : 2 : 1 : 6, số 1 ứng với thành phần nào?',o:['Trà','Sữa','Đường','Đá'],a:2,why:'Thứ tự trà : sữa : đường : đá = 6 : 2 : 1 : 6.'},
    {q:'Ly trà sữa nhạt trà thường do?',o:['Quá nhiều đá hoặc cốt trà chưa đủ đậm','Quá ít sữa','Ly quá to','Quá nhiều trân châu'],a:0,why:'Sữa và đá làm loãng hương trà, cần cốt đậm.'},
    {q:'Ưu điểm lớn của sữa tươi so với bột kem?',o:['Bền hơn','Vị thanh, tự nhiên','Không cần bảo quản','Béo hơn'],a:1,why:'Sữa tươi cho vị sạch, thanh nhưng phải bảo quản mát.'}]},

  {id:'l3b',title:'Trân châu: nấu, ủ, ngâm',min:8,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><text x="180" y="22" text-anchor="middle" font-size="14" font-weight="bold" fill="#14532d">Quy trình trân châu</text><rect x="14" y="50" width="120" height="34" rx="6" fill="#c0392b"/><rect x="134" y="50" width="80" height="34" rx="6" fill="#c99a2e"/><rect x="214" y="50" width="44" height="34" rx="6" fill="#4a2c17"/><rect x="258" y="50" width="88" height="34" rx="6" fill="#14532d"/><g fill="#fff" font-size="11" text-anchor="middle" font-weight="bold"><text x="74" y="71">Nấu 30 phút</text><text x="174" y="71">Ủ 20 phút</text><text x="236" y="71">Ngâm</text><text x="302" y="71">Dùng ≤ 4 giờ</text></g><g fill="#4a2c17"><circle cx="40" cy="132" r="9"/><circle cx="62" cy="140" r="9"/><circle cx="84" cy="132" r="9"/><circle cx="106" cy="140" r="9"/><circle cx="51" cy="154" r="9"/><circle cx="73" cy="158" r="9"/><circle cx="95" cy="154" r="9"/></g><path d="M20 118 Q73 190 126 118" fill="none" stroke="#6b6a55" stroke-width="3"/><g font-size="11" fill="#4a2c17"><text x="150" y="122">1 phần trân châu : 8–10 phần nước</text><text x="150" y="140">Nước sôi mới thả, khuấy nhẹ</text><text x="150" y="158">Ngâm siro đường đen 1 : 1</text><text x="150" y="176" fill="#c0392b" font-weight="bold">Không bỏ ngăn mát: sẽ cứng</text></g></svg>',
   body:[
    {h:'Thông số chuẩn (trân châu đen khô, loại nấu 30 phút)'},
    {kv:[['Tỉ lệ','1 phần trân châu : 8–10 phần nước'],['Nấu','30 phút, lửa vừa'],['Ủ','20 phút, đậy nắp'],['Ngâm','Siro đường đen'],['Dùng','Trong ≤ 4 giờ, để nhiệt độ phòng']]},
    {p:'Hãy luôn **đọc nhãn nhà sản xuất** vì mỗi loại trân châu có thời gian nấu hơi khác. Các số trên là thông số phổ biến.'},
    {ol:['Đun **nhiều nước** thật sôi, thả trân châu vào, khuấy nhẹ ngay để không dính nhau.','Khi trân châu **nổi**, giảm lửa vừa, nấu đủ 30 phút.','Tắt bếp, đậy nắp **ủ 20 phút** cho chín tới lõi.','Vớt ra rây, xả nhanh nước lạnh để bỏ bớt bột.','Ngâm với siro đường đen (đường đen : nước ≈ 1 : 1) để thấm ngọt và bóng.']},
    {h:'Lỗi hay gặp'},
    {table:{head:['Lỗi','Nguyên nhân','Cách sửa'],rows:[['Cứng lõi','Nấu hoặc ủ thiếu giờ, nước ít','Nấu lại nước sôi 5–10 phút'],['Nhão, bở','Nấu quá lâu, để quá giờ','Nấu mẻ nhỏ hơn, hẹn giờ'],['Dính cục','Nước ít, không khuấy','Dùng nhiều nước, khuấy đầu']]}},
    {tip:'Nấu **theo mẻ nhỏ cho 3–4 giờ bán**. Trân châu mới nấu ngon nhất, mẻ càng tươi càng được khen.'},
    {warn:'**Không cho trân châu vào ngăn mát**: tinh bột bị thoái hóa làm hạt cứng. Quá 4 giờ thì bỏ, đừng bán.'}],
   quiz:[
    {q:'Sau khi nấu 30 phút, bước tiếp theo là gì?',o:['Cho vào ngăn mát','Tắt bếp, đậy nắp ủ 20 phút','Rót thẳng vào ly','Nấu thêm 1 giờ'],a:1,why:'Ủ làm trân châu chín đều tới lõi.'},
    {q:'Trân châu sau khi nấu dùng được tối đa bao lâu?',o:['1 giờ','4 giờ','24 giờ','3 ngày'],a:1,why:'Sau 4 giờ trân châu cứng và mất độ dẻo.'},
    {q:'Vì sao không để trân châu trong ngăn mát?',o:['Làm hạt cứng','Làm hạt nổi','Làm hạt tan','Làm mất màu'],a:0,why:'Lạnh làm tinh bột thoái hóa, hạt cứng.'}]},

  {id:'l3c',title:'Pudding, thạch, hạt é, thạch dừa',min:6,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><g stroke="#6b6a55" stroke-width="2"><rect x="12" y="44" width="72" height="86" rx="8" fill="#fff"/><rect x="100" y="44" width="72" height="86" rx="8" fill="#fff"/><rect x="188" y="44" width="72" height="86" rx="8" fill="#fff"/><rect x="276" y="44" width="72" height="86" rx="8" fill="#fff"/></g><g fill="#14532d"><rect x="16" y="30" width="64" height="14" rx="4"/><rect x="104" y="30" width="64" height="14" rx="4"/><rect x="192" y="30" width="64" height="14" rx="4"/><rect x="280" y="30" width="64" height="14" rx="4"/></g><rect x="16" y="70" width="64" height="56" rx="6" fill="#e8c36a"/><rect x="16" y="70" width="64" height="12" rx="4" fill="#4a2c17"/><rect x="104" y="70" width="64" height="56" rx="6" fill="#7cc57f" opacity="0.8"/><rect x="192" y="70" width="64" height="56" rx="6" fill="#d9ebf5"/><g fill="#4a2c17"><circle cx="206" cy="84" r="3"/><circle cx="222" cy="92" r="3"/><circle cx="238" cy="84" r="3"/><circle cx="212" cy="106" r="3"/><circle cx="230" cy="112" r="3"/><circle cx="246" cy="104" r="3"/></g><rect x="280" y="70" width="64" height="56" rx="6" fill="#fff6d6"/><g fill="#fff" stroke="#c99a2e"><rect x="288" y="80" width="14" height="14"/><rect x="310" y="86" width="14" height="14"/><rect x="292" y="104" width="14" height="14"/><rect x="318" y="106" width="14" height="14"/></g><g font-size="11" text-anchor="middle" fill="#14532d" font-weight="bold"><text x="48" y="150">Pudding</text><text x="136" y="150">Thạch</text><text x="224" y="150">Hạt é</text><text x="312" y="150">Thạch dừa</text></g><g font-size="11" text-anchor="middle" fill="#6b6a55"><text x="48" y="168">2–3 ngày</text><text x="136" y="168">2–3 ngày</text><text x="224" y="168">dùng trong ngày</text><text x="312" y="168">3–5 ngày</text></g><text x="180" y="190" text-anchor="middle" fill="#c0392b">Tất cả: đậy kín, ngăn mát, dán nhãn</text></svg>',
   body:[
    {h:'Topping làm quán nên tự chủ'},
    {p:'Topping là phần lợi nhuận cao và tạo nét riêng cho quán. Nhưng chúng cũng **dễ hỏng**, vì giàu nước, đường và protein. Ghi nhãn ngày làm và hạn dùng cho từng hộp.'},
    {table:{head:['Topping','Cách làm tóm tắt','Bảo quản (tham khảo)'],rows:[
      ['Pudding trứng sữa','Trứng + sữa + đường, hấp hoặc nướng cách thủy, để nguội','Ngăn mát, 2–3 ngày'],
      ['Thạch rau câu','Hòa bột với nước, đun sôi, đổ khuôn, cắt hạt lựu. Tỉ lệ theo nhãn, thường 8–12 g bột/lít nước','Ngăn mát, 2–3 ngày'],
      ['Hạt é','Ngâm khoảng 10–15 phút với nước lọc, hạt nở bọc nhầy','Dùng trong ngày'],
      ['Thạch dừa','Vớt khỏi nước ngâm, rửa nhanh, ngâm nhẹ siro','Ngăn mát, 3–5 ngày sau khi mở']]}},
    {p:'Số ngày trên chỉ để tham khảo. Nếu nhãn nhà sản xuất hoặc quản lý đặt hạn ngắn hơn thì **theo hạn ngắn hơn**.'},
    {ul:['Múc bằng **thìa/kẹp sạch**, không dùng tay trần.','Đậy kín, tránh để topping hút mùi tủ lạnh.','Làm **mẻ nhỏ**, bán hết thì làm tiếp, tránh dư.']},
    {tip:'Mẹo nhận biết hỏng: topping **có nhớt, đổi màu, mùi chua lạ** hoặc đọng nước nhiều bất thường thì bỏ ngay.'},
    {warn:'Hạt é ngâm quá lâu hoặc để qua đêm sẽ **nhão và có mùi**. Chỉ ngâm đủ dùng trong ngày.'}],
   quiz:[
    {q:'Hạt é nên ngâm trong bao lâu?',o:['10–15 phút','5 giờ','1 ngày','Không cần ngâm'],a:0,why:'Hạt nở nhanh sau 10–15 phút, ngâm lâu sẽ nhão.'},
    {q:'Khi nhãn và hạn tham khảo khác nhau, bạn theo?',o:['Hạn dài hơn','Hạn ngắn hơn','Ngẫu nhiên','Theo cảm giác'],a:1,why:'Chọn hạn an toàn hơn.'},
    {q:'Cách lấy topping đúng?',o:['Dùng tay','Dùng thìa hoặc kẹp sạch','Đổ thẳng cả hộp','Dùng ly vừa uống'],a:1,why:'Tránh nhiễm khuẩn từ tay.'}]},

  {id:'l3d',title:'Cheese foam & kem muối',min:8,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><path d="M24 40 L116 40 L108 184 L32 184 Z" fill="#fff" stroke="#4a2c17" stroke-width="3"/><path d="M29 104 L111 104 L108 184 L32 184 Z" fill="#c99a2e" opacity="0.7"/><path d="M26 66 Q40 52 54 66 T82 66 T112 66 L113 104 L28 104 Z" fill="#fff" stroke="#c99a2e" stroke-width="2"/><text x="70" y="90" text-anchor="middle" font-size="11" fill="#4a2c17">lớp foam</text><text x="70" y="148" text-anchor="middle" font-size="11" fill="#fff">trà</text><text x="140" y="26" font-weight="bold" fill="#14532d">Cheese foam</text><g font-size="11" fill="#4a2c17"><text x="140" y="44">30 g cream cheese</text><text x="140" y="60">100 ml whipping cream</text><text x="140" y="76">50 ml sữa tươi</text><text x="140" y="92">15 g đường, 1 g muối</text></g><text x="140" y="120" font-weight="bold" fill="#14532d">Kem muối</text><g font-size="11" fill="#4a2c17"><text x="140" y="138">100 ml whipping cream</text><text x="140" y="154">40 ml sữa tươi, 15 g đường</text><text x="140" y="170">1,5 g muối</text></g><text x="140" y="190" fill="#c0392b">Đánh tới khi mềm, chảy thành dải</text></svg>',
   body:[
    {h:'Lớp kem béo mặn làm nên ly đặc trưng'},
    {p:'Cheese foam và kem muối là lớp phủ mặn béo đặt trên trà hoặc cà phê. Khách uống **xuyên qua lớp kem**, vị mặn nhẹ làm trà đậm đà hơn.'},
    {table:{head:['Thành phần','Cheese foam','Kem muối'],rows:[
      ['Cream cheese','30 g','không'],
      ['Whipping cream lạnh','100 ml','100 ml'],
      ['Sữa tươi','50 ml','40 ml'],
      ['Đường','15 g','15 g'],
      ['Muối','1 g','1,5 g']]}},
    {p:'Đây là công thức khởi đầu; tinh chỉnh độ mặn theo khẩu vị khách của quán.'},
    {ol:['Làm lạnh whipping cream, sữa và dụng cụ trước.','Cream cheese để mềm, đánh với đường, muối đến mịn (chỉ cheese foam).','Thêm whipping cream và sữa, đánh máy **1–2 phút**.','Dừng khi kem **mềm, sệt, chảy thành dải** từ que đánh; không đánh cứng.','Rót lên mặt ly khoảng **1–1,5 cm**.']},
    {tip:'Kem muối hợp **trà ô long, trà lài, cà phê**. Ly dùng uống trực tiếp xuyên lớp kem, không khuấy, để cảm nhận từng tầng vị.'},
    {warn:'Đánh quá tay kem sẽ **cứng như bơ, tách nước**, không thể chảy phủ mặt ly. Nếu lỡ cứng, thêm chút sữa lạnh và khuấy nhẹ. Bảo quản kín ngăn mát, dùng trong **48 giờ**.'}],
   quiz:[
    {q:'Cheese foam đạt khi nào?',o:['Cứng như bơ','Mềm, sệt, chảy thành dải','Lỏng như nước','Có nhiều bọt to'],a:1,why:'Kem cần đủ sệt để nổi trên mặt đồ uống và vẫn chảy mềm.'},
    {q:'Vì sao cần làm lạnh whipping cream và dụng cụ?',o:['Để kem dễ đánh bông và bền bọt','Để kem ngọt hơn','Để kem ít béo','Để kem đổi màu'],a:0,why:'Chất béo lạnh giữ bọt khí tốt.'},
    {q:'Cheese foam bảo quản ngăn mát tối đa?',o:['6 giờ','48 giờ','1 tuần','1 tháng'],a:1,why:'Kem tươi, sữa nên dùng trong 48 giờ.'}]}
  ],
  practice:['Pha 3 ly trà sữa theo khung 6 : 2 : 1 : 6 bằng bột kem, sữa tươi và sữa đặc; ghi chú vị từng ly.','Nấu một mẻ trân châu 500 g, hẹn giờ 30 phút nấu và 20 phút ủ; nếm sau 0, 2 và 4 giờ để biết khi nào hết ngon.','Làm một hộp thạch rau câu và một hộp hạt é; dán nhãn ngày giờ và kiểm tra sau 24 giờ.','Đánh cheese foam và kem muối, rót lên cùng một loại trà; so sánh độ dày và độ mặn.'],
  exam:[
   {q:'Khung trà sữa 6 : 2 : 1 : 6 theo thứ tự?',o:['Trà : sữa : đường : đá','Sữa : trà : đá : đường','Đá : trà : sữa : đường','Đường : sữa : trà : đá'],a:0,why:'Trà 6, sữa 2, đường 1, đá 6.'},
   {q:'Trân châu nấu xong để ở?',o:['Ngăn mát','Nhiệt độ phòng, dùng ≤ 4 giờ','Ngăn đá','Ngoài nắng'],a:1,why:'Ngăn mát làm hạt cứng.'},
   {q:'Lỗi trân châu cứng lõi do?',o:['Nấu hoặc ủ thiếu giờ','Quá nhiều đường','Quá nhiều nước','Nấu bằng nồi to'],a:0,why:'Chưa chín tới lõi.'},
   {q:'Hạt é ngâm bao lâu?',o:['10–15 phút','2 giờ','1 đêm','Không ngâm'],a:0,why:'Đủ nở, không nhão.'},
   {q:'Kem muối đánh tới mức?',o:['Mềm, chảy thành dải','Cứng như bơ','Lỏng hoàn toàn','Có đá'],a:0,why:'Đủ sệt, không đánh quá.'}]},
 {id:'l4',n:'Cấp 4',title:'Cà phê',icon:'☕',color:'#8b5a2b',time:'Tuần 7–8',
  goal:'Sau cấp này bạn phân biệt được các loại hạt, pha phin chuẩn, làm cold brew an toàn và pha cà phê sữa, bạc xỉu, cà phê muối đúng tỉ lệ.',
  lessons:[
  {id:'l4a',title:'Hạt, rang xay, Robusta vs Arabica',min:6,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><text x="90" y="22" text-anchor="middle" font-size="14" font-weight="bold" fill="#4a2c17">Robusta</text><text x="270" y="22" text-anchor="middle" font-size="14" font-weight="bold" fill="#14532d">Arabica</text><ellipse cx="90" cy="58" rx="26" ry="22" fill="#4a2c17" transform="rotate(-20 90 58)"/><path d="M72 66 Q92 54 108 48" stroke="#f6f4e4" stroke-width="3" fill="none"/><ellipse cx="270" cy="58" rx="34" ry="20" fill="#6b3a1f" transform="rotate(-20 270 58)"/><path d="M246 68 Q272 56 296 46" stroke="#f6f4e4" stroke-width="3" fill="none"/><g font-size="11" fill="#4a2c17"><text x="10" y="110">Caffeine</text><text x="10" y="140">Đắng</text><text x="10" y="170">Chua thanh</text><text x="190" y="110">Caffeine</text><text x="190" y="140">Đắng</text><text x="190" y="170">Chua thanh</text></g><g fill="#e8e1c4"><rect x="70" y="100" width="90" height="12" rx="3"/><rect x="70" y="130" width="90" height="12" rx="3"/><rect x="70" y="160" width="90" height="12" rx="3"/><rect x="250" y="100" width="90" height="12" rx="3"/><rect x="250" y="130" width="90" height="12" rx="3"/><rect x="250" y="160" width="90" height="12" rx="3"/></g><g fill="#4a2c17"><rect x="70" y="100" width="90" height="12" rx="3"/><rect x="70" y="130" width="76" height="12" rx="3"/><rect x="70" y="160" width="22" height="12" rx="3"/></g><g fill="#14532d"><rect x="250" y="100" width="48" height="12" rx="3"/><rect x="250" y="130" width="38" height="12" rx="3"/><rect x="250" y="160" width="70" height="12" rx="3"/></g><text x="90" y="192" text-anchor="middle" font-size="11" fill="#6b6a55">2,2–2,7 % caffeine</text><text x="270" y="192" text-anchor="middle" font-size="11" fill="#6b6a55">1,2–1,5 % caffeine</text></svg>',
   body:[
    {h:'Hai họ hạt chính'},
    {table:{head:['','Robusta','Arabica'],rows:[
      ['Caffeine','Khoảng 2,2–2,7 %','Khoảng 1,2–1,5 %'],
      ['Vị','Đậm, đắng, mạnh, ít chua','Chua thanh, thơm, ngọt hậu'],
      ['Độ béo (body)','Dày, nhiều crema','Nhẹ hơn, tinh tế'],
      ['Dùng cho','Phin, cà phê sữa Việt Nam','Pha lọc, espresso, cold brew nhẹ']]}},
    {p:'Cà phê Việt Nam truyền thống thiên về **Robusta rang đậm** vì hợp phin và hợp sữa đặc. Nhiều quán dùng **phối trộn** (blend) Robusta + Arabica để có vị cân bằng.'},
    {h:'Rang và xay'},
    {ul:['**Rang nhạt**: chua, thơm hoa trái. **Rang đậm**: đắng, béo, hậu khói.','Độ xay: **mịn** cho espresso, **vừa** cho phin, **thô** cho cold brew.','Cà phê tươi ngon nhất trong **1–2 tuần sau khi xay**.']},
    {tip:'Mua bột/hạt từ nhà cung cấp uy tín, có **ngày rang** trên bao. Bảo quản túi kín, nơi mát, tránh nắng. **Không cần để tủ lạnh**, vì dễ hút ẩm và mùi.'},
    {warn:'Bột cà phê **để hở** vài ngày sẽ mất mùi thơm, pha ra nhạt và có vị cũ. Xay mịn hơn quy định làm phin chảy rất chậm và đắng khét.'}],
   quiz:[
    {q:'Loại hạt nào có nhiều caffeine hơn?',o:['Arabica','Robusta','Bằng nhau','Không có caffeine'],a:1,why:'Robusta chứa khoảng 2,2–2,7 % caffeine, gần gấp đôi Arabica.'},
    {q:'Độ xay nào hợp pha phin?',o:['Rất mịn như bột','Vừa','Thô như muối hạt to','Không cần xay'],a:1,why:'Phin cần xay vừa để nước chảy qua với tốc độ đủ chiết.'},
    {q:'Cách bảo quản bột cà phê tốt nhất?',o:['Để hở trên bàn','Túi kín, nơi mát, tránh nắng','Ngăn đá','Phơi nắng'],a:1,why:'Kín và mát giữ mùi, tránh ẩm.'}]},

  {id:'l4b',title:'Phin truyền thống',min:8,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><rect x="80" y="26" width="40" height="12" rx="4" fill="#6b6a55"/><rect x="62" y="38" width="76" height="8" fill="#6b6a55"/><rect x="66" y="46" width="68" height="60" fill="#d4d2c0" stroke="#6b6a55" stroke-width="2"/><rect x="66" y="82" width="68" height="24" fill="#4a2c17"/><rect x="52" y="106" width="96" height="8" fill="#6b6a55"/><path d="M60 126 L140 126 L132 186 L68 186 Z" fill="#fff" stroke="#4a2c17" stroke-width="3"/><path d="M69 166 L131 166 L132 184 L68 184 Z" fill="#4a2c17"/><circle cx="100" cy="124" r="3" fill="#4a2c17"/><circle cx="100" cy="144" r="3" fill="#4a2c17"/><g fill="#14532d"><circle cx="176" cy="40" r="11"/><circle cx="176" cy="84" r="11"/><circle cx="176" cy="128" r="11"/><circle cx="176" cy="168" r="11"/></g><g fill="#fff" font-weight="bold" text-anchor="middle"><text x="176" y="44">1</text><text x="176" y="88">2</text><text x="176" y="132">3</text><text x="176" y="172">4</text></g><g fill="#4a2c17" font-size="12"><text x="196" y="38" font-weight="bold">20 g cà phê xay</text><text x="196" y="54" fill="#6b6a55" font-size="11">cho vào phin, gạt phẳng</text><text x="196" y="82" font-weight="bold">Ủ 30 giây</text><text x="196" y="98" fill="#6b6a55" font-size="11">~20 ml nước nóng</text><text x="196" y="126" font-weight="bold">Nước 92–95 °C</text><text x="196" y="142" fill="#6b6a55" font-size="11">rót đầy, đậy nắp</text><text x="196" y="166" font-weight="bold">Nhỏ giọt 4–5 phút</text><text x="196" y="182" fill="#6b6a55" font-size="11">1 giọt mỗi giây, đều</text></g></svg>',
   body:[
    {h:'Thông số chuẩn một phin'},
    {kv:[['Cà phê xay vừa','20 g'],['Nước','92–95 °C, khoảng 70–80 ml tổng'],['Ủ bánh','30 giây, khoảng 20 ml nước'],['Thời gian nhỏ giọt','4–5 phút']]},
    {ol:['**Tráng phin** và ly bằng nước nóng.','Cho **20 g** cà phê vào phin, lắc nhẹ cho phẳng, đặt đĩa nén gài nhẹ.','Rót khoảng **20 ml** nước nóng, chờ **30 giây** cho bánh cà phê nở, thoát khí.','Rót nước tới gần đầy phin, đậy nắp, chờ nhỏ giọt.','Khi hết nước, bỏ phin, khuấy ly rồi thêm sữa đặc hoặc đá.']},
    {h:'Chẩn đoán lỗi'},
    {table:{head:['Lỗi','Dấu hiệu','Nguyên nhân thường gặp'],rows:[
      ['Chảy nhanh (< 3 phút)','Nhạt, chua, loãng','Xay quá thô, nén lỏng, ít bột'],
      ['Chảy chậm (> 6 phút)','Đắng khét, chát','Xay quá mịn, nén chặt, nhiều bột'],
      ['Không nhỏ giọt','Nước ứ đọng','Xay quá mịn/nén chặt, lỗ phin bị bít']]}},
    {tip:'Muốn chỉnh tốc độ: **nén chặt hơn** thì chảy chậm, **nén lỏng hơn** thì chảy nhanh. Đừng thay đổi 2 yếu tố cùng lúc, mỗi lần chỉ chỉnh một thứ.'},
    {warn:'Dùng **nước sôi 100 °C** đổ thẳng dễ làm cà phê cháy, đắng gắt. Hãy để nước sôi nguội khoảng 1 phút hoặc đo nhiệt kế.'}],
   quiz:[
    {q:'Ủ bánh cà phê phin trong bao lâu?',o:['5 giây','30 giây','5 phút','Không cần ủ'],a:1,why:'30 giây giúp cà phê thoát khí và nở đều trước khi chiết.'},
    {q:'Phin nhỏ giọt quá nhanh (dưới 3 phút) thường do?',o:['Xay quá mịn','Xay quá thô hoặc nén lỏng','Nước quá lạnh','Dùng ly nhỏ'],a:1,why:'Bột thô, nén lỏng làm nước đi qua nhanh, chiết thiếu.'},
    {q:'Khối lượng cà phê cho một phin chuẩn trong bài?',o:['5 g','20 g','50 g','100 g'],a:1,why:'20 g cà phê xay vừa cho một ly nhỏ.'}]},

  {id:'l4c',title:'Cold brew',min:6,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><rect x="34" y="16" width="76" height="14" rx="4" fill="#14532d"/><path d="M40 30 L104 30 L110 60 L110 148 Q110 158 100 158 L44 158 Q34 158 34 148 L34 60 Z" fill="#fff" stroke="#6b6a55" stroke-width="3"/><path d="M36 74 L108 74 L108 148 Q108 156 100 156 L44 156 Q36 156 36 148 Z" fill="#4a2c17" opacity="0.85"/><g fill="#6b3a1f"><circle cx="54" cy="136" r="5"/><circle cx="72" cy="142" r="5"/><circle cx="90" cy="134" r="5"/><circle cx="64" cy="124" r="5"/><circle cx="82" cy="122" r="5"/></g><text x="72" y="182" text-anchor="middle" font-weight="bold" fill="#4a2c17">1 : 8–1 : 10</text><text x="140" y="34" font-weight="bold" fill="#14532d">Ví dụ</text><text x="140" y="52" fill="#4a2c17">100 g cà phê xay thô</text><text x="140" y="68" fill="#4a2c17">+ 800–1000 ml nước lọc</text><rect x="140" y="104" width="122" height="26" rx="5" fill="#7cc57f"/><rect x="262" y="104" width="30" height="26" rx="5" fill="#c99a2e"/><rect x="292" y="104" width="56" height="26" rx="5" fill="#c0392b"/><g font-size="11" fill="#fff" text-anchor="middle" font-weight="bold"><text x="201" y="121">Ngâm 12–18 giờ</text><text x="277" y="121">Lọc</text><text x="320" y="121">≤ 3 ngày</text></g><text x="140" y="150" fill="#6b6a55">Để trong ngăn mát 0–4 °C</text><text x="140" y="168" fill="#6b6a55">Vị êm, ít chua, ngọt hậu</text></svg>',
   body:[
    {h:'Cà phê ủ lạnh: kiên nhẫn đổi lấy vị êm'},
    {p:'Cold brew là cà phê **ngâm trong nước lạnh nhiều giờ** thay vì nước nóng. Vì chiết ở nhiệt độ thấp nên ra vị **êm, ít chua, ít đắng gắt, ngọt hậu**.'},
    {kv:[['Tỉ lệ cà phê : nước','1 : 8 đến 1 : 10'],['Độ xay','Thô'],['Thời gian','12–18 giờ trong ngăn mát'],['Hạn dùng','Trong 3 ngày, đậy kín']]},
    {p:'Ví dụ: **100 g cà phê + 800–1000 ml nước lọc**. Tỉ lệ 1:8 cho cold brew đậm (hợp pha thêm nước, sữa), 1:10 cho vị nhẹ hơn.'},
    {ol:['Cân cà phê xay **thô** cho vào bình sạch.','Rót nước lọc, khuấy cho thấm đều rồi đậy kín.','Để **ngăn mát 12–18 giờ**.','**Lọc 2 lần** qua rây rồi vải hoặc giấy lọc cho trong.','Đổ vào bình sạch, dán nhãn ngày giờ.']},
    {tip:'Khi bán, có thể pha thêm nước đá hoặc sữa tươi để giảm độ đậm, hoặc phủ **kem muối** cho món đặc trưng.'},
    {warn:'Ngâm ngoài nhiệt độ phòng hoặc quá 18–20 giờ vừa dễ **hỏng** vừa cho vị **đắng gắt, chát**. Cold brew để quá 3 ngày phải bỏ.'}],
   quiz:[
    {q:'Tỉ lệ cà phê : nước của cold brew?',o:['1 : 1','1 : 2','1 : 8 đến 1 : 10','1 : 50'],a:2,why:'Cold brew cần nhiều nước và thời gian lâu để chiết đủ.'},
    {q:'Cold brew ngâm ở đâu và bao lâu?',o:['Ngăn mát 12–18 giờ','Ngoài nắng 2 giờ','Ngăn đá 1 giờ','Nước sôi 5 phút'],a:0,why:'Lạnh và lâu giúp chiết êm, an toàn.'},
    {q:'Cold brew sau khi lọc dùng trong?',o:['3 ngày','1 tháng','6 giờ','Vô hạn'],a:0,why:'Sau 3 ngày hương vị và độ an toàn giảm.'}]},

  {id:'l4d',title:'Cà phê sữa, bạc xỉu, cà phê muối & espresso',min:8,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><text x="180" y="18" text-anchor="middle" font-size="14" font-weight="bold" fill="#14532d">Ba ly, ba tỉ lệ</text><g stroke="#4a2c17" stroke-width="3" fill="#fff"><path d="M30 30 L100 30 L94 130 L36 130 Z"/><path d="M145 30 L215 30 L209 130 L151 130 Z"/><path d="M260 30 L330 30 L324 130 L266 130 Z"/></g><path d="M35 100 L95 100 L94 129 L36 129 Z" fill="#f2e6c4"/><path d="M33 62 L97 62 L95 100 L35 100 Z" fill="#4a2c17"/><rect x="40" y="34" width="22" height="24" rx="3" fill="#b9dcf5"/><rect x="66" y="36" width="22" height="22" rx="3" fill="#b9dcf5"/><path d="M150 52 L210 52 L209 129 L151 129 Z" fill="#f2e6c4"/><path d="M148 38 L212 38 L210 52 L150 52 Z" fill="#6b3a1f"/><path d="M262 60 L328 60 L324 129 L266 129 Z" fill="#4a2c17"/><path d="M262 40 Q278 28 294 40 T328 40 L328 60 L262 60 Z" fill="#fff" stroke="#c99a2e" stroke-width="2"/><rect x="274" y="76" width="20" height="20" rx="3" fill="#b9dcf5"/><rect x="298" y="86" width="20" height="20" rx="3" fill="#b9dcf5"/><g text-anchor="middle" fill="#4a2c17"><text x="65" y="148" font-weight="bold">Cà phê sữa</text><text x="65" y="164" font-size="11">40 ml cà phê</text><text x="65" y="178" font-size="11">25 g sữa đặc</text><text x="180" y="148" font-weight="bold">Bạc xỉu</text><text x="180" y="164" font-size="11">1 cà phê</text><text x="180" y="178" font-size="11">3–4 sữa</text><text x="295" y="148" font-weight="bold">Cà phê muối</text><text x="295" y="164" font-size="11">cà phê + sữa đặc</text><text x="295" y="178" font-size="11">kem muối 1–1,5 cm</text></g></svg>',
   body:[
    {h:'Ba món cà phê kinh điển của quán'},
    {table:{head:['Món','Tỉ lệ khởi đầu','Cách làm'],rows:[
      ['Cà phê sữa đá','40 ml cà phê phin : 25 g sữa đặc','Sữa đặc dưới đáy, rót cà phê, khuấy, thêm đá'],
      ['Bạc xỉu','1 phần cà phê : 3–4 phần sữa (sữa đặc + sữa tươi)','Nhiều sữa, ít cà phê, vị béo ngọt dịu'],
      ['Cà phê muối','Cà phê sữa + kem muối 1–1,5 cm','Rót kem muối lên mặt, uống xuyên lớp kem']]}},
    {p:'Các số trên là **điểm khởi đầu**. Hãy nếm và chỉnh theo khẩu vị quán, rồi chốt thành công thức chuẩn.'},
    {h:'Làm quen espresso'},
    {p:'Espresso là cà phê được ép nước nóng qua bột xay mịn bằng áp suất cao (khoảng **9 bar**), cho ly nhỏ, đậm và có lớp crema.'},
    {kv:[['Bột xay mịn (1 ly đôi)','18 g'],['Ra khoảng','36–40 g espresso'],['Thời gian chiết','25–30 giây'],['Nhiệt độ nước','90–96 °C']]},
    {tip:'Espresso chiết **dưới 20 giây** thường chua và nhạt, **trên 35 giây** thường đắng. Hãy chỉnh độ xay trước, rồi mới chỉnh lượng bột.'},
    {warn:'Sữa đặc cho vào ly rồi **không khuấy** sẽ chìm đáy, ly đầu nhạt và cuối ngọt gắt. Khuấy đều trước khi thêm đá.'}],
   quiz:[
    {q:'Bạc xỉu khác cà phê sữa ở điểm nào?',o:['Nhiều sữa hơn, ít cà phê','Nhiều cà phê hơn','Không có sữa','Không có đá'],a:0,why:'Bạc xỉu là nhiều sữa, ít cà phê.'},
    {q:'Thời gian chiết espresso chuẩn?',o:['5–10 giây','25–30 giây','1–2 phút','5 phút'],a:1,why:'25–30 giây cho cân bằng chua đắng.'},
    {q:'Cà phê muối khác cà phê sữa ở đâu?',o:['Có lớp kem muối phía trên','Không có cà phê','Dùng trà','Không có đá'],a:0,why:'Đặc trưng là lớp kem muối trên mặt.'}]}
  ],
  practice:['Pha 3 phin cà phê với độ nén lỏng, vừa, chặt; bấm giờ nhỏ giọt và nếm so sánh.','Ủ 1 bình cold brew 1 : 9 (100 g cà phê : 900 ml nước) trong ngăn mát, ghi giờ bắt đầu, lọc sau 16 giờ.','Pha cà phê sữa, bạc xỉu và cà phê muối cùng một loại cà phê; ghi lại tỉ lệ bạn thấy ngon nhất.','So sánh một ly Robusta và một ly blend có Arabica, mô tả khác biệt mùi và vị.'],
  exam:[
   {q:'Hạt nào nhiều caffeine hơn?',o:['Robusta','Arabica','Bằng nhau','Không rõ'],a:0,why:'Robusta khoảng 2,2–2,7 %.'},
   {q:'Phin truyền thống: nước nên có nhiệt độ?',o:['92–95 °C','50 °C','100 °C đổ thẳng','Nước lạnh'],a:0,why:'Gần sôi nhưng không cháy bột.'},
   {q:'Phin chảy chậm hơn 6 phút nghĩa là?',o:['Xay mịn hoặc nén chặt','Xay thô','Nước nhiều','Ly to'],a:0,why:'Bột mịn, nén chặt cản nước.'},
   {q:'Cold brew bảo quản trong?',o:['Ngăn mát, dùng trong 3 ngày','Ngoài trời 1 tuần','Ngăn đá 1 tháng','Không cần bảo quản'],a:0,why:'Quy chuẩn an toàn của quán.'},
   {q:'Espresso chuẩn chiết trong?',o:['25–30 giây','5 giây','2 phút','10 phút'],a:0,why:'Thời gian cân bằng vị.'}]},
 {id:'l5',n:'Cấp 5',title:'Matcha, đá xay & sáng tạo',icon:'🍹',color:'#3b82c4',time:'Tuần 9–10',
  goal:'Sau cấp này bạn pha được matcha mịn, đá xay không loãng, soda mojito giữ ga và tự nếm, sửa cân bằng vị cho mọi ly nước.',
  lessons:[
  {id:'l5a',title:'Matcha chuẩn',min:7,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><path d="M26 84 L184 84 Q184 170 105 170 Q26 170 26 84 Z" fill="#fff" stroke="#14532d" stroke-width="3"/><ellipse cx="105" cy="84" rx="79" ry="12" fill="#7cc57f" stroke="#14532d" stroke-width="2"/><path d="M52 86 L72 70 L86 96 L102 70 L118 96 L134 70 L154 86" fill="none" stroke="#14532d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><text x="105" y="40" text-anchor="middle" font-size="14" font-weight="bold" fill="#14532d">Đánh chữ W</text><text x="105" y="58" text-anchor="middle" font-size="11" fill="#6b6a55">đều tay, 15–20 giây</text><g font-size="11" fill="#4a2c17"><text x="204" y="40" font-weight="bold" font-size="12" fill="#14532d">Thông số</text><text x="204" y="62">Sàng 2 g matcha</text><text x="204" y="82">Nước 75–80 °C</text><text x="204" y="102">30–40 ml nước</text><text x="204" y="122">Thêm 150–180 ml sữa</text><text x="204" y="142" fill="#c0392b" font-weight="bold">Mở bao: kín, ngăn mát</text><text x="204" y="160" fill="#c0392b">dùng trong 1–2 tháng</text></g></svg>',
   body:[
    {h:'Matcha là bột trà xanh nguyên lá'},
    {p:'Matcha là bột lá trà xanh **xay mịn**, bạn uống cả lá chứ không bỏ bã, nên chất lượng bột và cách pha ảnh hưởng rất lớn đến vị. Matcha dễ **vón cục** và **đắng** nếu pha sai.'},
    {kv:[['Bột matcha','2 g (khoảng 1 thìa cà phê gạt)'],['Nước','75–80 °C, 30–40 ml'],['Đánh','Chữ W, 15–20 giây'],['Sữa (matcha latte)','150–180 ml sữa lạnh']]},
    {ol:['**Sàng** bột qua rây nhỏ vào bát để xóa vón cục.','Rót **30–40 ml nước 75–80 °C**.','Dùng chổi tre (chasen) hoặc máy đánh sữa, **đánh chữ W** đến khi có lớp bọt mịn, không còn hạt.','Cho đá và sữa lạnh vào ly, rót hỗn hợp matcha lên trên cho thành lớp đẹp mắt.']},
    {h:'Bảo quản & hạn dùng'},
    {ul:['**Chưa mở bao**: để nơi mát, tối. **Sau khi mở**: đóng kín, cất ngăn mát, dùng trong khoảng **1–2 tháng** (đọc thêm hạn trên nhãn).','Matcha đã pha **dùng ngay**; để lâu bột lắng và mất mùi thơm.']},
    {tip:'Bột matcha tốt có **màu xanh tươi**. Ngả vàng, nâu xỉn nghĩa là đã oxy hóa, vị đắng cũ và nên thay.'},
    {warn:'Nước sôi 100 °C làm matcha **đắng gắt và ngả màu**. Không sàng thì sẽ ra **cục bột** nổi trên ly, rất mất điểm.'}],
   quiz:[
    {q:'Nhiệt độ nước pha matcha?',o:['40–50 °C','75–80 °C','100 °C','Nước đá'],a:1,why:'75–80 °C giữ vị ngọt dịu, tránh đắng.'},
    {q:'Mục đích của việc sàng matcha?',o:['Cho đẹp','Loại bỏ vón cục','Làm bột nặng hơn','Làm bột ngọt'],a:1,why:'Bột mịn dễ vón; sàng giúp hòa tan mượt.'},
    {q:'Dấu hiệu matcha đã cũ?',o:['Màu xanh tươi','Màu ngả vàng, nâu xỉn','Mịn','Có mùi trà'],a:1,why:'Oxy hóa làm bột đổi màu và đắng cũ.'}]},

  {id:'l5b',title:'Đá xay & smoothie',min:7,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><path d="M40 18 L140 18 L128 158 L52 158 Z" fill="#fff" stroke="#6b6a55" stroke-width="3"/><path d="M50 120 L130 120 L128 156 L52 156 Z" fill="#f2e6c4"/><path d="M46 80 L134 80 L130 120 L50 120 Z" fill="#c0392b" opacity="0.65"/><g fill="#b9dcf5" stroke="#3b82c4"><rect x="56" y="26" width="24" height="24" rx="3"/><rect x="84" y="28" width="24" height="24" rx="3"/><rect x="62" y="54" width="24" height="24" rx="3"/><rect x="90" y="56" width="24" height="24" rx="3"/></g><polygon points="70,160 110,160 90,176" fill="#6b6a55"/><rect x="60" y="176" width="60" height="14" rx="4" fill="#14532d"/><g fill="#14532d"><circle cx="170" cy="40" r="12"/><circle cx="170" cy="100" r="12"/><circle cx="170" cy="144" r="12"/></g><g fill="#fff" font-weight="bold" text-anchor="middle"><text x="170" y="44">3</text><text x="170" y="104">2</text><text x="170" y="148">1</text></g><g fill="#4a2c17"><text x="192" y="38" font-weight="bold">Đá, cho sau cùng</text><text x="192" y="54" font-size="11" fill="#6b6a55">150–200 g</text><text x="192" y="98" font-weight="bold">Mềm</text><text x="192" y="114" font-size="11" fill="#6b6a55">trái cây, mứt, topping</text><text x="192" y="142" font-weight="bold">Lỏng, cho trước</text><text x="192" y="158" font-size="11" fill="#6b6a55">sữa, nước, trà</text></g><text x="192" y="184" fill="#c0392b" font-size="11">Xay 20–30 giây, thấp rồi cao</text></svg>',
   body:[
    {h:'Thứ tự quyết định độ mịn'},
    {p:'Đá xay (frappe) và smoothie đều dựa trên một nguyên tắc: **lỏng trước, mềm giữa, đá cuối**. Chất lỏng ở đáy giúp lưỡi dao quay, kéo phần trên xuống và xay đều, đá nằm trên cùng đè xuống.'},
    {table:{head:['Món','Chất lỏng','Phần mềm','Đá'],rows:[
      ['Đá xay trà/cà phê','100–120 ml (sữa, trà, cà phê)','Mứt/siro 30–40 g','150–200 g'],
      ['Smoothie trái cây','100 ml sữa, nước hoặc sữa chua','Trái cây 100–120 g, mứt 20 g','100–150 g']]}},
    {ol:['Cân và đổ **chất lỏng** vào cối trước.','Cho **phần mềm** (trái cây, mứt, bột).','Cho **đá** lên trên.','Xay **tốc độ thấp 5 giây**, tăng cao xay 15–20 giây, **tổng 20–30 giây**.','Rót ra ly ngay, vì để lâu sẽ tách nước và tan.']},
    {tip:'Muốn đá xay **mịn, đặc lâu**, có thể dùng thêm một chút **bột đá xay (frappe base)** theo hướng dẫn nhà sản xuất, hoặc giảm bớt chất lỏng.'},
    {warn:'**Loãng** thường do quá nhiều chất lỏng hoặc xay quá lâu (nhiệt từ dao làm đá tan). **Vón cục, dao quay không** là do đá bỏ trước chất lỏng hoặc chất lỏng quá ít.'}],
   quiz:[
    {q:'Thứ tự cho nguyên liệu vào cối xay?',o:['Đá, mềm, lỏng','Lỏng, mềm, đá','Mềm, đá, lỏng','Tùy ý'],a:1,why:'Chất lỏng ở đáy giúp dao quay và xay đều.'},
    {q:'Thời gian xay phù hợp?',o:['5 giây','20–30 giây','2 phút','5 phút'],a:1,why:'Xay quá lâu làm đá tan, loãng.'},
    {q:'Đá xay bị loãng, nguyên nhân thường gặp?',o:['Thừa chất lỏng hoặc xay quá lâu','Quá nhiều đá','Cối bẩn','Màu mứt'],a:0,why:'Thừa lỏng và xay lâu làm đá tan.'}]},

  {id:'l5c',title:'Soda & mojito',min:6,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><path d="M34 16 L126 16 L116 184 L44 184 Z" fill="#fff" stroke="#3b82c4" stroke-width="3"/><path d="M39 56 L121 56 L116 182 L44 182 Z" fill="#e6f4d9"/><g fill="#7cc57f" stroke="#14532d"><ellipse cx="60" cy="150" rx="12" ry="7" transform="rotate(-25 60 150)"/><ellipse cx="90" cy="156" rx="12" ry="7" transform="rotate(20 90 156)"/><ellipse cx="76" cy="132" rx="12" ry="7" transform="rotate(-10 76 132)"/></g><g fill="#b9dcf5" stroke="#3b82c4"><rect x="52" y="68" width="22" height="22" rx="3"/><rect x="78" y="72" width="22" height="22" rx="3"/><rect x="60" y="96" width="22" height="22" rx="3"/></g><g fill="none" stroke="#3b82c4"><circle cx="100" cy="116" r="3"/><circle cx="52" cy="124" r="2"/><circle cx="94" cy="132" r="2"/><circle cx="66" cy="86" r="2"/></g><g fill="#14532d"><circle cx="160" cy="34" r="11"/><circle cx="160" cy="76" r="11"/><circle cx="160" cy="118" r="11"/><circle cx="160" cy="160" r="11"/></g><g fill="#fff" font-weight="bold" text-anchor="middle"><text x="160" y="38">1</text><text x="160" y="80">2</text><text x="160" y="122">3</text><text x="160" y="164">4</text></g><g fill="#4a2c17"><text x="180" y="32" font-weight="bold">Siro + chanh + bạc hà</text><text x="180" y="48" font-size="11" fill="#6b6a55">8–10 lá, 25 g siro, 20 ml chanh</text><text x="180" y="74" font-weight="bold">Dằm nhẹ 5–6 lần</text><text x="180" y="90" font-size="11" fill="#6b6a55">ép dầu thơm, không nghiền nát</text><text x="180" y="116" font-weight="bold">Thêm đá</text><text x="180" y="132" font-size="11" fill="#6b6a55">150 g, đầy tới gần miệng ly</text><text x="180" y="158" font-weight="bold">Soda cuối cùng</text><text x="180" y="174" font-size="11" fill="#6b6a55">120–150 ml, rót chậm sát thành</text></g></svg>',
   body:[
    {h:'Mojito và soda là món của độ tươi'},
    {p:'Hai món này **không có trà hay sữa che chắn**, nên một lỗi nhỏ ở lá bạc hà hay độ ga cũng làm ly kém. Ba điều quan trọng: **dằm đúng cách**, **đá đầy**, **soda cho sau cùng**.'},
    {kv:[['Lá bạc hà','8–10 lá'],['Siro','25 g'],['Nước cốt chanh','20 ml'],['Đá','150 g'],['Soda lạnh','120–150 ml']]},
    {ol:['Cho **siro, chanh và lá bạc hà** vào ly.','**Dằm nhẹ 5–6 lần** bằng chày, vừa đủ để lá thả tinh dầu.','Thêm **đá đầy**, khuấy nhẹ một vòng.','Rót **soda lạnh** cuối cùng, **chậm và dọc thành ly**.','Khuấy nhẹ **1 vòng từ dưới lên**, trang trí cành bạc hà.']},
    {h:'Vì sao đúng thứ tự?'},
    {ul:['**Dằm mạnh làm lá nát**, tiết chất diệp lục gây **đắng**, vụn xanh nổi lềnh bềnh.','Soda có **ga (CO2)**, rót mạnh, khuấy mạnh hoặc để lâu thì ga bay hết.','Soda **ướp lạnh** giữ ga lâu hơn soda nóng.']},
    {tip:'**Soda trái cây**: mứt/siro 30 g + chanh 10 ml + đá, rót soda cuối. Cùng nguyên tắc: nền trước, soda sau.'},
    {warn:'Không lắc soda trong shaker, vì ga đột ngột nở ra rất nguy hiểm và mất sạch ga. Chai soda đã mở nên dùng trong **ngày**.'}],
   quiz:[
    {q:'Khi nào cho soda vào ly mojito?',o:['Đầu tiên','Cuối cùng','Trước khi dằm','Cùng lúc với đá'],a:1,why:'Soda cho sau cùng để giữ ga tối đa.'},
    {q:'Vì sao không nên nghiền nát lá bạc hà?',o:['Lá nát gây đắng và vụn xanh','Lá nát đẹp hơn','Làm ly lạnh hơn','Không ảnh hưởng gì'],a:0,why:'Dằm mạnh làm tiết diệp lục, gây đắng.'},
    {q:'Soda nên rót thế nào?',o:['Rót mạnh từ trên cao','Rót chậm theo thành ly','Lắc trong shaker','Đổ rồi để bay ga'],a:1,why:'Rót nhẹ để ga không thoát.'}]},

  {id:'l5d',title:'Cân bằng hương vị & cách sửa ly',min:8,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><polygon points="110,30 176.6,78.4 151.1,156.6 68.9,156.6 43.4,78.4" fill="#fff" stroke="#6b6a55" stroke-width="2"/><polygon points="110,65 143.3,89.2 130.6,128.3 89.4,128.3 76.7,89.2" fill="none" stroke="#6b6a55" stroke-dasharray="3 3"/><g stroke="#6b6a55"><line x1="110" y1="100" x2="110" y2="30"/><line x1="110" y1="100" x2="176.6" y2="78.4"/><line x1="110" y1="100" x2="151.1" y2="156.6"/><line x1="110" y1="100" x2="68.9" y2="156.6"/><line x1="110" y1="100" x2="43.4" y2="78.4"/></g><polygon points="110,44 149.9,87 118.2,111.3 93.5,122.7 63.4,84.9" fill="#c99a2e" fill-opacity="0.55" stroke="#c99a2e" stroke-width="3"/><g font-weight="bold" fill="#14532d"><text x="110" y="22" text-anchor="middle">Ngọt</text><text x="184" y="80">Chua</text><text x="154" y="172">Đắng</text><text x="66" y="172" text-anchor="end">Béo</text><text x="36" y="80" text-anchor="end">Thơm</text></g><text x="215" y="34" font-weight="bold" fill="#c0392b">Sửa ly nhanh</text><g font-size="11" fill="#4a2c17"><text x="215" y="58">Quá ngọt: thêm chua</text><text x="215" y="80">Quá chua: thêm siro</text><text x="215" y="102">Nhạt: thêm cốt, bớt đá</text><text x="215" y="124">Đắng: thêm sữa, đường</text><text x="215" y="146">Ngấy: thêm chút chua</text></g><text x="215" y="176" font-size="11" fill="#6b6a55">Mỗi lần chỉ chỉnh 1 thứ</text></svg>',
   body:[
    {h:'Năm vị làm nên một ly nước'},
    {p:'Mọi ly nước đều là sự cân bằng của **ngọt, chua, đắng, béo và thơm**. Ly ngon không phải là ly nhiều vị nhất, mà là ly có **một vị chủ đạo** và các vị khác hỗ trợ.'},
    {table:{head:['Vị','Từ nguyên liệu','Vai trò'],rows:[
      ['Ngọt','Đường, siro, mứt, sữa đặc','Dễ uống, kéo vị lại'],
      ['Chua','Chanh, quất, mứt trái cây','Tươi, giải ngán, cân ngọt'],
      ['Đắng','Trà, cà phê, matcha','Chiều sâu, hậu vị'],
      ['Béo','Sữa, kem, cheese foam','Mượt, đầy miệng'],
      ['Thơm','Hương trà, trái cây, lá thơm','Ấn tượng đầu tiên']]}},
    {h:'Sửa ly khi vị lệch'},
    {table:{head:['Ly bị','Cách sửa'],rows:[
      ['Quá ngọt','Thêm 5 ml nước chanh hoặc thêm trà/nước, đá'],
      ['Quá chua','Thêm 5–10 g siro'],
      ['Nhạt','Thêm cốt trà hoặc mứt, giảm đá'],
      ['Đắng, chát','Thêm sữa hoặc 5–10 g siro; kiểm tra lại thời gian ủ'],
      ['Ngấy, béo quá','Thêm chút chua']]}},
    {tip:'Quy tắc vàng: **mỗi lần chỉ chỉnh một thứ, bước nhỏ** (khoảng 5 %), rồi nếm lại. Chỉnh nhiều thứ cùng lúc bạn sẽ không biết cái nào có tác dụng.'},
    {warn:'Nếm bằng **ly thử nhỏ, có đá như ly bán**. Nếm nóng sẽ đánh lừa vị giác, vì món lạnh cảm nhận ít ngọt hơn.'}],
   quiz:[
    {q:'Ly trà trái cây quá ngọt nên sửa bằng?',o:['Thêm đường','Thêm một chút chua','Thêm sữa đặc','Bỏ đá'],a:1,why:'Chua cân bằng ngọt, làm vị tươi.'},
    {q:'Quy tắc khi sửa ly?',o:['Chỉnh nhiều thứ cùng lúc','Mỗi lần chỉ chỉnh một thứ, bước nhỏ','Thêm thật nhiều','Không cần nếm lại'],a:1,why:'Chỉnh từng bước để biết yếu tố nào có tác dụng.'},
    {q:'Vì sao cần nếm bằng ly có đá?',o:['Vì ly cũ','Món lạnh cảm nhận kém ngọt hơn món nóng','Để đẹp','Không cần'],a:1,why:'Nhiệt độ ảnh hưởng cảm nhận vị.'}]}
  ],
  practice:['Pha một ly matcha latte đúng thông số (2 g, 75–80 °C, 35 ml nước, 160 ml sữa); thử thêm một ly không sàng để thấy khác biệt.','Làm một ly đá xay và một ly smoothie, thử đổ đá trước chất lỏng ở một ly để thấy lỗi.','Pha mojito đủ 4 bước; so sánh với ly dằm mạnh.','Chọn một ly cố tình pha lệch (quá ngọt, quá chua, nhạt); sửa lại theo bảng và ghi bước đã làm.'],
  exam:[
   {q:'Nước pha matcha nên ở?',o:['75–80 °C','100 °C','25 °C','50 °C'],a:0,why:'Tránh đắng, giữ vị.'},
   {q:'Đá xay nên cho nguyên liệu theo thứ tự?',o:['Lỏng, mềm, đá','Đá, lỏng, mềm','Mềm, đá, lỏng','Tùy hứng'],a:0,why:'Giúp dao xoay và xay đều.'},
   {q:'Mojito: soda cho vào lúc?',o:['Sau cùng','Đầu tiên','Trước siro','Khi dằm'],a:0,why:'Giữ ga.'},
   {q:'Ly trà quá chua cần?',o:['Thêm siro','Thêm chanh','Thêm nhiều đá','Thêm muối'],a:0,why:'Ngọt cân chua.'},
   {q:'Năm vị cơ bản gồm?',o:['Ngọt, chua, đắng, béo, thơm','Cay, mặn, ngọt, chua, đắng','Nóng, lạnh, ngọt, mặn, chua','Chỉ ngọt và chua'],a:0,why:'Đây là năm trục cân bằng của ly nước.'}]},
 {id:'l6',n:'Cấp 6',title:'Chuyên nghiệp',icon:'🏆',color:'#c0392b',time:'Tuần 11–12',
  goal:'Sau cấp này bạn tính được giá vốn và giá bán, viết công thức chuẩn cho cả quán, làm việc nhanh gọn giờ cao điểm và kiểm soát hao hụt bằng số liệu.',
  lessons:[
  {id:'l6a',title:'Tính giá vốn & định giá',min:8,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><text x="30" y="32" font-weight="bold" fill="#14532d">Giá bán 30.000 đ (100 %)</text><rect x="30" y="40" width="300" height="34" rx="5" fill="#14532d"/><text x="30" y="106" font-weight="bold" fill="#4a2c17">Chia giá bán thành</text><rect x="30" y="114" width="90" height="34" rx="5" fill="#c0392b"/><rect x="120" y="114" width="210" height="34" rx="5" fill="#7cc57f"/><g fill="#fff" font-size="12" font-weight="bold" text-anchor="middle"><text x="75" y="136">Vốn 9.000</text><text x="225" y="136" fill="#14532d">Lãi gộp 21.000</text></g><text x="75" y="164" text-anchor="middle" font-size="11" fill="#c0392b">30 %</text><text x="225" y="164" text-anchor="middle" font-size="11" fill="#14532d">70 %</text><text x="180" y="190" text-anchor="middle" fill="#4a2c17">Giá bán = giá vốn ÷ 0,30 = 9.000 ÷ 0,30</text></svg>',
   body:[
    {h:'Food cost: bạn bỏ ra bao nhiêu cho mỗi 100 đồng bán ra?'},
    {p:'**Giá vốn (cost)** là tổng tiền nguyên liệu và bao bì tạo nên một ly. **Food cost %** = giá vốn ÷ giá bán × 100. Quán nước thường đặt mục tiêu **25–35 %**; càng thấp thì lãi gộp càng cao.'},
    {p:'Công thức định giá: **Giá bán = giá vốn ÷ tỉ lệ cost mục tiêu**.'},
    {h:'Ví dụ tính 1 ly trà đào 500 ml'},
    {table:{head:['Thành phần','Số lượng','Giá vốn (ví dụ)'],rows:[
      ['Cốt trà','130 ml','1.000 đ'],['Mứt Berino','35 g','4.000 đ'],['Chanh','10 ml','500 đ'],['Đường/siro','25 g','500 đ'],['Đá, nước','170 g','500 đ'],['Ly, nắp, ống hút','1 bộ','2.500 đ'],['Tổng','','9.000 đ']]}},
    {p:'Với mục tiêu **30 %**: 9.000 ÷ 0,30 = **30.000 đ**, lãi gộp 21.000 đ. Mục tiêu 25 % cho giá 36.000 đ; 35 % cho khoảng 25.700 đ. Giá thật nên làm tròn số đẹp và xét thêm giá thị trường.'},
    {p:'Các con số trên chỉ là **ví dụ**; hãy dùng giá nhập thật của quán. Trong app, vào tab **Món** để xem **giá cost và lãi** của từng món rồi so với mục tiêu.'},
    {tip:'Món có food cost **trên 35 %**: thử giảm nhẹ mứt/topping 5 g, đổi loại ly rẻ hơn, hoặc nâng giá. Đừng cắt lượng đến mức hương vị yếu đi.'},
    {warn:'Quên tính **ly, nắp, ống hút, đá** hoặc hao hụt khiến giá vốn thật cao hơn bạn nghĩ. Nên cộng thêm một khoản nhỏ cho hao hụt.'}],
   quiz:[
    {q:'Giá vốn một ly là 9.000 đ, mục tiêu cost 30 %. Giá bán là?',o:['27.000 đ','30.000 đ','12.000 đ','45.000 đ'],a:1,why:'9.000 ÷ 0,30 = 30.000 đ.'},
    {q:'Food cost % tính bằng?',o:['Giá vốn ÷ giá bán × 100','Giá bán ÷ giá vốn','Lãi ÷ vốn','Giá vốn × 2'],a:0,why:'Đây là tỉ lệ giá vốn trong giá bán.'},
    {q:'Giá vốn của một ly nên gồm?',o:['Chỉ trà','Nguyên liệu và bao bì (ly, nắp, ống hút)','Chỉ mứt','Tiền thuê nhà'],a:1,why:'Giá vốn trực tiếp gồm mọi thứ đi cùng ly bán ra.'}]},

  {id:'l6b',title:'Chuẩn hóa công thức & SOP',min:7,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><rect x="14" y="12" width="200" height="176" rx="8" fill="#fff" stroke="#14532d" stroke-width="3"/><rect x="14" y="12" width="200" height="30" rx="8" fill="#14532d"/><text x="114" y="32" text-anchor="middle" fill="#fff" font-weight="bold">THẺ CÔNG THỨC: Trà đào</text><g font-size="11" fill="#4a2c17"><text x="26" y="62">Ly: 500 ml</text><text x="26" y="80">Mứt Berino: 35 g</text><text x="26" y="98">Cốt trà: 130 ml</text><text x="26" y="116">Chanh: 10 ml · Đá: 170 g</text><text x="26" y="134">B1 mứt + trà, B2 khuấy, B3 đá</text><text x="26" y="152" font-weight="bold" fill="#c0392b">Giá vốn: 9.000 đ</text></g><rect x="150" y="144" width="54" height="36" rx="4" fill="#e8e1c4" stroke="#6b6a55"/><text x="177" y="166" text-anchor="middle" font-size="11" fill="#6b6a55">ảnh ly</text><g font-size="11" font-weight="bold" text-anchor="middle"><rect x="232" y="22" width="116" height="30" rx="15" fill="#7cc57f"/><text x="290" y="41" fill="#14532d">Cân, không ước</text><rect x="232" y="64" width="116" height="30" rx="15" fill="#c99a2e"/><text x="290" y="83" fill="#fff">Có ảnh ly chuẩn</text><rect x="232" y="106" width="116" height="30" rx="15" fill="#3b82c4"/><text x="290" y="125" fill="#fff">Ca nào cũng 1 vị</text></g><text x="290" y="162" text-anchor="middle" font-size="11" fill="#14532d" font-weight="bold">Tab Kho → Chế biến</text><text x="290" y="178" text-anchor="middle" font-size="11" fill="#6b6a55">ghi mẻ cốt trà, siro</text></svg>',
   body:[
    {h:'SOP: để mọi ca cùng pha ra một ly'},
    {p:'**SOP** (Standard Operating Procedure) là quy trình chuẩn bằng văn bản. Khi công thức nằm trong **đầu một người**, quán chỉ ngon khi người đó làm ca. Khi nó nằm trong **thẻ công thức**, ai cũng làm được ly chuẩn.'},
    {h:'Một thẻ công thức cần có'},
    {kv:[['Tên món, cỡ ly','Kèm ảnh ly chuẩn'],['Nguyên liệu','g/ml, không dùng "một ít"'],['Các bước','Thứ tự, nhiệt độ, thời gian'],['Giá vốn','Và hạn dùng bán thành phẩm đi kèm'],['Cập nhật','Ngày và người phụ trách']]},
    {p:'Cốt trà, siro, thạch, trân châu là **bán thành phẩm** làm theo mẻ. Trong app, tab **Kho → Chế biến** là nơi ghi mỗi mẻ: dùng bao nhiêu nguyên liệu, ra bao nhiêu thành phẩm. Nhờ vậy kho và giá vốn khớp với thực tế.'},
    {h:'Huấn luyện nhân viên 4 bước'},
    {ol:['**Nói**: giải thích vì sao làm như vậy.','**Làm mẫu**: pha mẫu chậm trước mặt.','**Cho làm thử** dưới sự quan sát, cân từng bước.','**Kiểm tra** bằng ly chuẩn: nếm, so ảnh, chỉnh lỗi.']},
    {tip:'Dán thẻ công thức **ngay tại quầy**, bọc ép nhựa. Người mới nhìn thẻ làm được, không cần hỏi.'},
    {warn:'Thẻ công thức **không được cập nhật** khi đổi nguyên liệu sẽ gây ra ly sai, giá vốn sai. Mỗi lần đổi phải sửa thẻ và báo cả ca.'}],
   quiz:[
    {q:'Điều nào nên có trong thẻ công thức?',o:['Nguyên liệu tính bằng g/ml','Từ "một ít"','Tên khách','Số điện thoại'],a:0,why:'Số cụ thể giúp mọi người pha giống nhau.'},
    {q:'Tab Kho → Chế biến dùng để làm gì?',o:['Ghi các mẻ bán thành phẩm (cốt trà, siro...)','Đổi giá bán','Xem báo cáo thuế','Chấm công'],a:0,why:'Ghi mỗi mẻ chế biến giúp khớp kho và giá vốn.'},
    {q:'Bước đầu tiên khi huấn luyện nhân viên mới?',o:['Cho làm một mình','Giải thích vì sao rồi làm mẫu','Phạt lỗi','Cho nghỉ'],a:1,why:'Hiểu lý do giúp nhớ lâu và làm đúng.'}]},

  {id:'l6c',title:'Tốc độ phục vụ & sắp xếp quầy',min:7,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><text x="180" y="18" text-anchor="middle" font-weight="bold" font-size="14" fill="#14532d">Quầy nhìn từ trên: mọi thứ trong tầm tay</text><rect x="10" y="30" width="340" height="90" rx="8" fill="#fff" stroke="#4a2c17" stroke-width="3"/><rect x="14" y="34" width="106" height="82" rx="6" fill="#b9dcf5"/><rect x="124" y="34" width="112" height="82" rx="6" fill="#7cc57f" opacity="0.7"/><rect x="240" y="34" width="106" height="82" rx="6" fill="#e8c36a"/><g font-size="11" font-weight="bold" fill="#14532d" text-anchor="middle"><text x="67" y="54">Lạnh</text><text x="180" y="54">Làm việc</text><text x="293" y="54">Nóng / cà phê</text></g><g font-size="11" fill="#4a2c17" text-anchor="middle"><text x="67" y="76">tủ mát, đá</text><text x="67" y="92">sữa, kem</text><text x="180" y="76">cân, shaker</text><text x="180" y="92">mứt, siro</text><text x="293" y="76">phin, trà</text><text x="293" y="92">nước nóng</text></g><circle cx="180" cy="108" r="6" fill="#c0392b"/><g font-weight="bold" font-size="12" text-anchor="middle"><rect x="14" y="140" width="46" height="34" rx="5" fill="#fff" stroke="#c99a2e" stroke-width="2"/><text x="37" y="162" fill="#4a2c17">#1</text><rect x="68" y="140" width="46" height="34" rx="5" fill="#fff" stroke="#c99a2e" stroke-width="2"/><text x="91" y="162" fill="#4a2c17">#2</text><rect x="122" y="140" width="46" height="34" rx="5" fill="#fff" stroke="#c99a2e" stroke-width="2"/><text x="145" y="162" fill="#4a2c17">#3</text></g><g font-size="11" fill="#4a2c17"><text x="184" y="152">Gộp đơn cùng loại</text><text x="184" y="168">Món lâu làm trước</text><text x="184" y="184" fill="#c0392b">Dọn khi rảnh tay</text></g></svg>',
   body:[
    {h:'Nhanh là nhờ chuẩn bị, không phải vì vội'},
    {p:'Pha chế nhanh là **ít di chuyển, ít suy nghĩ, ít làm lại**. Người giỏi di chuyển ít hơn, tay không dừng. Điều đó đến từ **mise en place**, tiếng Pháp nghĩa là "mọi thứ vào đúng chỗ".'},
    {h:'Mise en place trước ca'},
    {ul:['Cốt trà, siro, topping đã làm, **dán nhãn** và để đúng vị trí.','Ly, nắp, ống hút, đá, khăn lau **đầy đủ tầm tay**.','Nguyên liệu dùng nhiều đặt **gần tay thuận**; ít dùng để xa hơn.','Mỗi thứ **một chỗ cố định**, không đổi vị trí tùy hứng.']},
    {h:'Giờ cao điểm: làm nhiều đơn'},
    {ol:['Đọc **toàn bộ đơn** trước khi làm.','**Gộp ly cùng loại** (3 trà đào làm cùng lúc: xếp 3 ly, cho mứt 3 ly, rót trà 3 ly).','Làm **món lâu trước** (phin, đá xay, matcha) rồi các món nhanh.','**Dọn tới đâu sạch tới đó**, đừng để dồn cuối giờ.']},
    {kv:[['Ly trà/nước đơn giản','≤ 90 giây (tham khảo)'],['Đá xay','2–3 phút'],['Phin','chờ 4–5 phút, làm song song']]},
    {tip:'Gọi to tên món khi nhận đơn, để cả quầy cùng biết, nhất là khi có hai người làm. Bắt đầu bằng ly **mất thời gian nhất**.'},
    {warn:'Vội mà **bỏ cân, bỏ nếm** là nguồn lỗi lớn nhất giờ cao điểm. Nhanh nhưng sai thì phải làm lại, mất nhiều thời gian hơn.'}],
   quiz:[
    {q:'Mise en place nghĩa là gì?',o:['Mọi thứ vào đúng chỗ, chuẩn bị sẵn','Bán nhanh','Pha ít','Tiêu chuẩn giá'],a:0,why:'Chuẩn bị mọi thứ đúng vị trí trước khi bán.'},
    {q:'Khi có nhiều đơn, nên làm thế nào?',o:['Làm ngẫu nhiên','Gộp ly cùng loại và làm món lâu trước','Làm món nhanh nhất rồi quên món lâu','Dừng hết đơn'],a:1,why:'Gộp và ưu tiên món lâu giúp tiết kiệm thời gian.'},
    {q:'Nguyên liệu dùng nhiều nên đặt ở đâu?',o:['Gần tay thuận','Xa quầy','Trong kho','Trên cao'],a:0,why:'Giảm di chuyển, tăng tốc.'}]},

  {id:'l6d',title:'Kiểm soát hao hụt & phát triển tiếp',min:9,
   svg:'<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><rect width="360" height="200" fill="#f6f4e4"/><text x="180" y="18" text-anchor="middle" font-weight="bold" font-size="14" fill="#14532d">Ví dụ kiểm kho một nguyên liệu</text><g font-size="11" fill="#4a2c17"><text x="10" y="46">Tồn đầu + nhập</text><text x="10" y="80">Dùng theo công thức</text><text x="10" y="114">Tồn lý thuyết</text><text x="10" y="148">Tồn thực tế (kiểm)</text></g><rect x="130" y="32" width="210" height="20" rx="4" fill="#3b82c4"/><rect x="130" y="66" width="168" height="20" rx="4" fill="#c99a2e"/><rect x="130" y="100" width="42" height="20" rx="4" fill="#7cc57f"/><rect x="130" y="134" width="37.8" height="20" rx="4" fill="#7cc57f"/><rect x="167.8" y="134" width="4.2" height="20" fill="#c0392b"/><g font-size="11" font-weight="bold" fill="#fff"><text x="136" y="47">150</text><text x="136" y="81">120</text></g><g font-size="11" font-weight="bold" fill="#14532d"><text x="180" y="115">30</text><text x="180" y="149">27</text></g><text x="212" y="149" font-size="11" fill="#c0392b" font-weight="bold">thiếu 3</text><text x="180" y="186" text-anchor="middle" font-weight="bold" fill="#c0392b">Hao hụt = 3 ÷ 150 = 2 %</text></svg>',
   body:[
    {h:'Hao hụt là lợi nhuận bị rò rỉ âm thầm'},
    {p:'Dù công thức và giá bán đã chuẩn, **hao hụt** vẫn có thể ăn mất lãi mà bạn không thấy. Cách phát hiện duy nhất là **kiểm kho định kỳ** và so sánh số thực tế với số lý thuyết.'},
    {kv:[['Hao hụt %','(Tồn lý thuyết − tồn thực tế) ÷ (tồn đầu + nhập) × 100'],['Ví dụ','(30 − 27) ÷ 150 = 2 %'],['Tần suất gợi ý','Nguyên liệu tươi: mỗi tuần; hàng khô: mỗi tháng']]},
    {p:'Trong app, vào **Kho → Kiểm kho**, đếm hàng thực tế và so với số tồn hệ thống để thấy chênh lệch. Mục tiêu tham khảo cho nguyên liệu thông thường là **vài phần trăm**; chênh lệch bất thường cần tìm nguyên nhân ngay.'},
    {table:{head:['Nguyên nhân','Cách giảm'],rows:[
      ['Đong ước, đổ dư','Cân đúng theo thẻ công thức'],
      ['Hết hạn, bỏ hàng','FIFO, làm mẻ nhỏ, dán nhãn'],
      ['Ly pha hỏng, làm lại','Huấn luyện, ghi lại lý do ly hỏng'],
      ['Quên ghi nhập/xuất','Ghi ngay khi nhập, chế biến']]}},
    {tip:'Ghi **mọi ly hỏng và hàng bỏ** vào sổ cùng lý do. Sau vài tuần bạn sẽ thấy rõ điểm rò rỉ lớn nhất để sửa trước.'},
    {warn:'Chỉ tìm người sai mà không sửa quy trình sẽ không giảm được hao hụt. Hãy sửa **hệ thống** (cân, nhãn, FIFO) trước khi trách người.'},
    {h:'Hướng phát triển tiếp'},
    {ul:['**Menu theo mùa**: mỗi quý thử 1–2 món mới theo mùa (trái cây, dịp lễ), giữ menu gọn.','**Thương hiệu**: kể câu chuyện về nguyên liệu (trà lài Tam Mã, mứt Berino), thống nhất ly, nhãn, cách phục vụ.','**Học từ dữ liệu**: xem món bán chạy, món lãi cao ở tab Món và nhân rộng.']}],
   quiz:[
    {q:'Tồn lý thuyết 30, thực tế 27, tồn đầu + nhập 150. Hao hụt là?',o:['1 %','2 %','10 %','20 %'],a:1,why:'(30 − 27) ÷ 150 = 2 %.'},
    {q:'Tab nào dùng để so tồn thực tế với tồn hệ thống?',o:['Kho → Kiểm kho','Món','Bán hàng','Báo cáo thuế'],a:0,why:'Kiểm kho đếm thực tế và đối chiếu.'},
    {q:'Cách giảm hao hụt do hết hạn?',o:['FIFO và làm mẻ nhỏ','Mua thật nhiều','Bỏ nhãn','Để ngoài bàn'],a:0,why:'Dùng hàng cũ trước và làm vừa đủ.'}]}
  ],
  practice:['Tính giá vốn cho 3 món bán chạy của quán bằng giá nhập thật; đối chiếu với tab Món.','Viết thẻ công thức hoàn chỉnh (g/ml, bước, ảnh, giá vốn) cho 3 món và dán tại quầy.','Sắp xếp lại quầy theo ba vùng lạnh, làm việc, nóng; bấm giờ làm 5 ly liên tiếp trước và sau khi sắp xếp.','Kiểm kho 5 nguyên liệu chính trong tuần, tính % hao hụt từng loại, tìm nguyên nhân và đề xuất 1 cách giảm.'],
  exam:[
   {q:'Giá vốn 12.000 đ, mục tiêu cost 30 %. Giá bán là?',o:['40.000 đ','36.000 đ','25.000 đ','42.000 đ'],a:0,why:'12.000 ÷ 0,30 = 40.000 đ.'},
   {q:'Food cost mục tiêu thường gặp ở quán nước?',o:['5–10 %','25–35 %','60–70 %','90 %'],a:1,why:'Khoảng 25–35 % là mức phổ biến.'},
   {q:'SOP là gì?',o:['Quy trình chuẩn bằng văn bản','Tên món','Loại máy','Giá bán'],a:0,why:'Standard Operating Procedure.'},
   {q:'Mise en place giúp gì?',o:['Làm nhanh, ít làm lại','Tăng giá','Giảm lương','Bán ít'],a:0,why:'Chuẩn bị sẵn giúp làm nhanh.'},
   {q:'Hao hụt được phát hiện chủ yếu bằng cách nào?',o:['Kiểm kho định kỳ','Đoán','Chờ khách phàn nàn','Giảm giá'],a:0,why:'So sánh tồn thực tế với lý thuyết.'}]}
 ],
roadmap:[
 {week:'Tuần 1',title:'Làm quen quầy bar',tasks:['Học tên và công dụng 7 dụng cụ, tập dùng cân và bấm tare','Học quy tắc rửa tay, FIFO, dán nhãn ngày giờ','Đầu ca kiểm tra nhiệt độ tủ mát và ghi sổ']},
 {week:'Tuần 2',title:'Đơn vị đo, đá và nước',tasks:['Tập cân 30 g đường 5 lần, sai số ≤ 1 g','Học quy đổi oz, ml, g','So sánh các loại đá và tỉ lệ đá trong ly','Làm bài kiểm tra cuối Cấp 1']},
 {week:'Tuần 3',title:'Trà và nhiệt độ ủ',tasks:['Nếm và phân biệt trà xanh, lài, ô long, đen','Tập đo nhiệt độ nước bằng nhiệt kế','Pha cốt trà lài đúng công thức, ghi lại giờ pha']},
 {week:'Tuần 4',title:'Siro và trà trái cây',tasks:['Nấu siro 1:1 và 2:1, dán nhãn','Làm khung trà trái cây với mứt Berino','Tập nếm và sửa ly ngọt, chua','Làm bài kiểm tra cuối Cấp 2']},
 {week:'Tuần 5',title:'Trà sữa',tasks:['Pha trà sữa theo khung 6 : 2 : 1 : 6','So sánh bột kem, sữa tươi, sữa đặc','Điều chỉnh độ đậm trà cho đúng khẩu vị quán']},
 {week:'Tuần 6',title:'Topping, cheese foam, kem muối',tasks:['Nấu trân châu: 30 phút nấu, 20 phút ủ, ngâm đường đen','Làm pudding, thạch, hạt é và bảo quản đúng hạn','Đánh cheese foam và kem muối','Làm bài kiểm tra cuối Cấp 3']},
 {week:'Tuần 7',title:'Cà phê và phin',tasks:['Phân biệt Robusta, Arabica, độ rang và độ xay','Pha phin chuẩn: 20 g, ủ 30 giây, 4–5 phút','Thử nén lỏng, vừa, chặt để hiểu lỗi chảy nhanh/chậm']},
 {week:'Tuần 8',title:'Cold brew và cà phê sữa',tasks:['Ủ cold brew 1 : 9 trong 12–18 giờ','Pha cà phê sữa, bạc xỉu, cà phê muối','Làm quen thông số espresso','Làm bài kiểm tra cuối Cấp 4']},
 {week:'Tuần 9',title:'Matcha và đá xay',tasks:['Pha matcha: sàng, 75–80 °C, đánh chữ W','Xay đá xay và smoothie đúng thứ tự lỏng, mềm, đá','Tìm ra tỉ lệ đá xay mịn, không loãng']},
 {week:'Tuần 10',title:'Soda, mojito, cân bằng vị',tasks:['Pha mojito: dằm nhẹ, soda cuối','Làm soda trái cây giữ ga','Luyện sửa ly quá ngọt, chua, nhạt','Làm bài kiểm tra cuối Cấp 5']},
 {week:'Tuần 11',title:'Giá vốn và công thức chuẩn',tasks:['Tính giá vốn 5 món bán chạy, đối chiếu tab Món','Viết thẻ công thức chuẩn và dán tại quầy','Ghi các mẻ cốt trà, siro ở tab Kho → Chế biến']},
 {week:'Tuần 12',title:'Tốc độ, kiểm kho, tốt nghiệp',tasks:['Sắp xếp quầy theo mise en place, luyện làm nhiều đơn','Kiểm kho và tính % hao hụt ở tab Kho → Kiểm kho','Đề xuất 1 món theo mùa mới','Làm bài kiểm tra cuối Cấp 6 và tự đánh giá']}
 ]
};
