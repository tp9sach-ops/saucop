/* SauCop — DANH MỤC MẪU: nguyên liệu thô (nhãn hiệu, quy cách, giá tham khảo) + nguyên liệu chế biến chuẩn.
   Giá chỉ mang tính THAM KHẢO (thị trường VN, lệch theo khu vực/nhà phân phối) — sau khi thêm vào hệ thống có thể sửa giá trong tab Kho.
   Đơn vị gốc: g, ml, cái. Số lượng trong công thức luôn tính theo đơn vị gốc. */
(function(){
const M=window.MENU={raw:{},prep:{},drinks:[],tags:['Bán chạy','Lãi cao','Giải nhiệt','Healthy','Cao cấp','Dễ làm','Trending','Uống nóng'],
  cats:[['Trà trái cây','🍑','#f08a4b','#e4572e'],['Trà sữa','🧋','#c9a27a','#8d5a2b'],['Trà nguyên chất','🍵','#9bc16b','#4f7f2f'],['Cà phê','☕','#8a5a3b','#4a2c17'],['Matcha & Cacao','🍃','#8fc46e','#3e7a2a'],['Soda & Mojito','🥤','#5fd0d9','#1f9cae'],['Sữa chua & Smoothie','🥭','#f7c34b','#e08a1e'],['Đá xay','🧊','#b6a4e6','#7a5fc0'],['Nước ép & Detox','🍊','#f7a542','#e0661a'],['Đặc biệt & Cheese','🧀','#e3b27a','#b9722f']]};
/* R(id, tên, phân loại kho, nhãn hiệu, đơn vị gốc, cỡ gói, tên gói, giá 1 gói, ghi chú, [tên khác]) */
const R=(id,n,cat,brand,unit,ps,pk,price,note,al)=>{M.raw[id]={id,n,cat,brand,unit,ps,pk,price,note:note||'',al:al||[]}};
/* P(id, tên, phân loại, đơn vị, thu được 1 mẻ, [[id NL, lượng]…], [các bước: chuỗi hoặc {t,min}], ghi chú, [tên khác]) — số trong {…} tự nhân theo số mẻ */
const P=(id,n,cat,unit,y,rc,steps,note,al)=>{M.prep[id]={id,n,cat,unit,y,rc,steps,note:note||'',al:al||[]}};

/* ---- TRÀ & CÀ PHÊ ---- */
R('tra_lai','Trà lài Tam Mã','Trà','Tam Mã','g',500,'gói',95000,'Trà lài lá khô, thơm hoa nhài — cho trà lài, trà trái cây.',['trà lài','tra lai tam ma','tra lai']);
R('tra_den','Trà đen Hoàng Gia','Trà','Hoàng Gia','g',500,'gói',105000,'Trà đen đậm vị, chát vừa — nền cho trà sữa, trà đào, trà chanh.',['trà đen','tra den hoang gia']);
R('tra_olong','Trà ô long','Trà','Bảo Lộc / Cầu Đất','g',500,'gói',160000,'Ô long nhẹ, hậu ngọt.',['ô long','olong']);
R('tra_xanh','Trà xanh Thái Nguyên','Trà','Thái Nguyên','g',500,'gói',140000,'Trà xanh nhẹ.',['trà xanh']);
R('tra_thai','Trà Thái đỏ','Trà','ChaTraMue','g',200,'gói',65000,'Trà Thái đỏ cam đặc trưng.',['trà thái','thai tea']);
R('tra_hibiscus','Hoa atiso đỏ (hibiscus) khô','Trà','Loại phổ thông','g',500,'gói',150000,'Màu đỏ ruby, chua nhẹ.',['hibiscus','atiso đỏ']);
R('tra_dau_biec','Hoa đậu biếc khô','Trà','Loại phổ thông','g',100,'gói',45000,'Màu xanh tím, đổi màu khi gặp chanh.',['đậu biếc']);
R('matcha','Bột matcha pha chế','Trà','Matcha Nhật (loại pha chế)','g',500,'gói',380000,'Xanh tươi, ít đắng.',['bột matcha']);
R('bot_cacao','Bột cacao nguyên chất','Khác','Loại phổ thông','g',500,'gói',95000,'Cacao không đường.',['cacao']);
R('ca_phe_phin','Cà phê Phin Đậm','Cà phê','Cà phê rang xay phin','g',500,'gói',46000,'Rang xay đậm, pha phin / cold brew.',['cà phê phin đậm','cà phê phin','cà phê']);
R('ca_phe_espresso','Cà phê hạt Espresso (Robusta–Arabica)','Cà phê','Blend rang vừa-đậm','g',1000,'gói',230000,'Cho máy espresso.',['espresso']);

/* ---- SỮA & KEM ---- */
R('sua_dac','Sữa đặc có đường','Sữa & kem','Ông Thọ / Ngôi Sao Phương Nam','g',380,'lon',26000,'Lon 380 g.',['sữa đặc']);
R('sua_tuoi','Sữa tươi tiệt trùng không đường','Sữa & kem','TH true MILK / Vinamilk','ml',1000,'hộp',33000,'Hộp 1 lít.',['sữa tươi']);
R('bot_kem','Bột kem béo (creamer)','Sữa & kem','Indo / Foremost','g',1000,'bịch',70000,'Tạo độ béo, màu trà sữa.',['bột sữa','creamer']);
R('whipping','Kem tươi whipping cream','Sữa & kem','Anchor / Rich\'s','ml',1000,'hộp',125000,'Đánh bông làm kem cheese, kem muối.',['whipping cream','kem tươi']);
R('cream_cheese','Cream cheese','Sữa & kem','Anchor / Philadelphia','g',1000,'khối',230000,'Làm kem cheese macchiato.',['kem phô mai']);
R('sua_chua','Sữa chua có đường','Sữa & kem','Vinamilk','g',400,'lốc',25000,'Lốc 4 hũ × 100 g.',['sữa chua']);

/* ---- ĐƯỜNG & SIRO & MỨT ---- */
R('duong','Đường cát trắng','Đường & siro','Biên Hòa','g',1000,'túi',25000,'',['đường','đường cát']);
R('duong_den','Đường đen (đường nâu)','Đường & siro','Loại phổ thông','g',1000,'túi',40000,'Làm trân châu đường đen.',['đường nâu']);
R('mat_ong','Mật ong','Đường & siro','Mật ong hoa','ml',500,'chai',90000,'',['mật ong']);
R('muoi','Muối tinh','Khác','Loại phổ thông','g',500,'gói',6000,'',['muối']);
const BS='Berino',BN='Siro Berino (chai 760 ml) — giá tham khảo, kiểm tra lại với nhà phân phối.';
[['siro_vani','Siro vani',90000],['siro_caramel','Siro caramel',95000],['siro_hazelnut','Siro hạt phỉ (hazelnut)',95000],['siro_bac_ha','Siro bạc hà',90000],['siro_dau','Siro dâu',90000],['siro_dao','Siro đào',90000],['siro_vai','Siro vải',90000],['siro_chanh_day','Siro chanh dây',90000],['siro_xoai','Siro xoài',90000],['siro_viet_quat','Siro việt quất',95000],['siro_kiwi','Siro kiwi',90000],['siro_dua_hau','Siro dưa hấu',90000],['siro_cam','Siro cam',90000],['siro_oi_hong','Siro ổi hồng',90000]].forEach(a=>R(a[0],a[1]+' Berino','Đường & siro',BS,'ml',760,'chai',a[2],BN,[a[1]]));
const BM='Mứt / sốt trái cây Berino (hũ 1 kg) — giá tham khảo, kiểm tra lại với nhà phân phối.';
[['mut_dau','Mứt dâu',110000],['mut_xoai','Mứt xoài',110000],['mut_dao','Mứt đào',110000],['mut_chanh_day','Mứt chanh dây',115000],['mut_viet_quat','Mứt việt quất',130000],['mut_kiwi','Mứt kiwi',115000],['mut_thom','Mứt thơm (dứa)',100000],['mut_vai','Mứt vải',110000],['mut_oi_hong','Mứt ổi hồng',110000]].forEach(a=>R(a[0],a[1]+' Berino','Đường & siro',BS,'g',1000,'hũ',a[2],BM,[a[1]]));
R('sot_socola','Sốt socola','Đường & siro','Hershey\'s / Monin','g',680,'chai',110000,'Sốt chocolate dạng chai bóp.',['sốt chocolate']);

/* ---- TOPPING ---- */
R('tran_chau_den','Trân châu đen Đài Loan (sống)','Trái cây & topping','Loại phổ thông','g',1000,'gói',60000,'Nấu 30 phút + ủ 20 phút.',['trân châu đen','trân châu']);
R('tran_chau_trang','Trân châu trắng (sống)','Trái cây & topping','Loại phổ thông','g',1000,'gói',65000,'',['trân châu trắng']);
R('thach_dua','Thạch dừa (nata de coco)','Trái cây & topping','Loại phổ thông','g',1000,'hũ',35000,'Cắt sẵn, ngâm đường.',['thạch dừa']);
R('bot_pudding','Bột pudding trứng','Trái cây & topping','Loại phổ thông','g',500,'gói',70000,'',['pudding']);
R('nha_dam','Nha đam ngâm','Trái cây & topping','Loại phổ thông','g',1000,'hũ',38000,'',['nha đam']);
R('hat_e','Hạt é','Trái cây & topping','Loại phổ thông','g',100,'gói',25000,'Ngâm nước 10 phút nở ra.',['hạt é']);
R('dao_ngam','Đào ngâm (lon)','Trái cây & topping','Loại phổ thông','g',850,'lon',55000,'Lon 850 g (cả nước).',['đào ngâm']);
R('vai_ngam','Vải ngâm (lon)','Trái cây & topping','Loại phổ thông','g',565,'lon',45000,'Lon 565 g (cả nước).',['vải ngâm']);
R('dac','Hạt đác ngâm','Trái cây & topping','Loại phổ thông','g',500,'hũ',30000,'',['đác']);
R('bot_khoai_mon','Bột khoai môn','Khác','Loại phổ thông','g',500,'gói',120000,'',['khoai môn']);

/* ---- TRÁI CÂY & RAU THƠM TƯƠI ---- */
R('chanh','Chanh tươi (không hạt)','Trái cây & topping','Chợ / siêu thị','g',1000,'kg',40000,'≈ 30–35 ml nước cốt / quả (≈ 70 g).',['chanh']);
R('tac','Tắc (quất)','Trái cây & topping','Chợ / siêu thị','g',1000,'kg',45000,'',['quất','tắc']);
R('cam','Cam vàng / cam sành','Trái cây & topping','Chợ / siêu thị','g',1000,'kg',40000,'',['cam']);
R('chanh_day','Chanh dây tươi','Trái cây & topping','Chợ / siêu thị','g',1000,'kg',55000,'',['chanh dây']);
R('dau_tay','Dâu tây Đà Lạt','Trái cây & topping','Đà Lạt','g',500,'hộp',90000,'',['dâu tây']);
R('xoai','Xoài chín','Trái cây & topping','Cát Hòa Lộc / xoài Úc','g',1000,'kg',45000,'',['xoài']);
R('thom','Thơm (dứa) chín','Trái cây & topping','Chợ / siêu thị','g',1000,'kg',20000,'',['thơm','dứa']);
R('dua_hau','Dưa hấu','Trái cây & topping','Chợ / siêu thị','g',1000,'kg',14000,'',['dưa hấu']);
R('bo','Bơ sáp','Trái cây & topping','Chợ / siêu thị','g',1000,'kg',60000,'',['bơ']);
R('chuoi','Chuối','Trái cây & topping','Chợ / siêu thị','g',1000,'kg',25000,'',['chuối']);
R('oi_hong','Ổi hồng','Trái cây & topping','Chợ / siêu thị','g',1000,'kg',35000,'',['ổi hồng','ổi']);
R('bac_ha','Bạc hà tươi (lá)','Trái cây & topping','Chợ / siêu thị','g',100,'bó',12000,'',['bạc hà']);
R('gung','Gừng tươi','Trái cây & topping','Chợ / siêu thị','g',1000,'kg',40000,'',['gừng']);
R('nuoc_dua','Nước dừa tươi','Nước & đá','Dừa xiêm','ml',1000,'lít',30000,'',['nước dừa']);

/* ---- NỀN ĐỒ UỐNG & NƯỚC ĐÁ ---- */
R('soda','Nước soda','Nước & đá','Schweppes / Soda Number 1','ml',330,'lon',11000,'Lon 330 ml.',['soda']);
R('nuoc_ngot','Nước chanh có ga (Sprite / 7Up)','Nước & đá','Sprite / 7Up','ml',330,'lon',11000,'Lon 330 ml.',['sprite','7up']);
R('nuoc','Nước lọc','Nước & đá','Nước tinh khiết','ml',1000,'lít',3000,'',['nước lọc']);
R('da','Đá viên tinh khiết','Nước & đá','Đá viên','g',1000,'kg',2000,'',['nước đá','đá viên','đá']);

/* ---- BAO BÌ ---- */
R('ly','Ly nhựa PET 500 ml','Bao bì','Loại phổ thông','cái',50,'cây',16850,'Ly 16 oz, miệng 95 mm.',['ly nhựa','ly']);
R('nap','Nắp ly (nắp cầu / nắp phẳng)','Bao bì','Loại phổ thông','cái',100,'lốc',14700,'',['nắp']);
R('ong','Ống hút','Bao bì','Loại phổ thông','cái',100,'bịch',12000,'Ống 8–12 mm tùy món (ống to cho trân châu).',['ống hút']);

/* ================= NGUYÊN LIỆU CHẾ BIẾN CHUẨN ================= */
P('cot_tra_lai','Cốt trà lài (đã ngọt)','Trà','ml',2000,[['tra_lai',50],['nuoc',1500],['duong',400],['da',500]],[
 'Cân {50 g} trà lài Tam Mã.',
 'Đun sôi {1500 ml} nước lọc.',
 'Cân {400 g} đường cát trắng.',
 'Đo nhiệt độ nước, chờ nguội bớt còn khoảng 85 °C (nước 100 °C làm trà lài chát, mất hương).',
 'Ngâm trà: cho {50 g} trà vào, rót nước 85 °C ngập hết lá trà.',
 {t:'Ủ trà: đậy nắp kín, để yên.',min:8},
 'Lọc bỏ bã trà, cho {400 g} đường vào, quậy đều đến khi tan hết.',
 'Sốc nhiệt: cho {500 g} nước đá viên vào, khuấy cho đá tan để cốt trà nguội nhanh, giữ hương thơm.',
 'Đổ vào bình có nắp, dán nhãn ngày giờ, bảo quản ngăn mát 0–4 °C, dùng trong 24 giờ.'],
 '1 mẻ ≈ 2 lít cốt trà ngọt, đủ khoảng 9–11 ly.',['cốt trà lài']);
P('cot_tra_den','Cốt trà đen Hoàng Gia (chưa đường)','Trà','ml',1900,[['tra_den',70],['nuoc',1500],['da',500]],[
 'Cân {70 g} trà đen Hoàng Gia.','Đun sôi {1500 ml} nước lọc, để nước còn khoảng 95 °C.',
 'Cho trà vào, rót nước ngập lá trà, khuấy nhẹ 1 vòng.',{t:'Ủ trà đậy kín nắp.',min:10},
 'Lọc bỏ bã trà (không ngâm lâu hơn vì trà sẽ đắng chát).','Sốc nhiệt: cho {500 g} nước đá viên, khuấy cho tan.',
 'Đổ vào bình, dán nhãn, bảo quản 0–4 °C, dùng trong 24 giờ.'],'Nền cho trà sữa, trà đào, trà chanh. Chưa có đường.',['cốt trà đen']);
P('cot_tra_olong','Cốt trà ô long (chưa đường)','Trà','ml',1900,[['tra_olong',60],['nuoc',1500],['da',500]],[
 'Cân {60 g} trà ô long.','Đun sôi {1500 ml} nước, để nguội còn khoảng 90 °C.',
 'Tráng trà: rót ít nước nóng vào trà, đổ bỏ sau 10 giây để đánh thức lá trà.','Rót nước 90 °C ngập lá trà.',
 {t:'Ủ trà đậy nắp.',min:7},'Lọc bỏ bã trà, sốc nhiệt với {500 g} nước đá viên.','Đổ vào bình, dán nhãn, bảo quản 0–4 °C, dùng trong 24 giờ.'],'Hậu ngọt thanh, hợp trà sữa ô long.',['cốt trà ô long']);
P('cot_tra_xanh','Cốt trà xanh (chưa đường)','Trà','ml',1900,[['tra_xanh',50],['nuoc',1500],['da',500]],[
 'Cân {50 g} trà xanh.','Đun sôi {1500 ml} nước, để nguội còn khoảng 80 °C (nước quá nóng làm trà xanh đắng).',
 'Cho trà vào, rót nước 80 °C ngập lá.',{t:'Ủ trà đậy nắp.',min:4},'Lọc bỏ bã, sốc nhiệt với {500 g} nước đá viên.','Đổ vào bình, dán nhãn, bảo quản 0–4 °C, dùng trong 24 giờ.'],'',['cốt trà xanh']);
P('cot_tra_thai','Cốt trà Thái đỏ','Trà','ml',1300,[['tra_thai',100],['nuoc',1500]],[
 'Cân {100 g} trà Thái đỏ.','Đun sôi {1500 ml} nước (100 °C).','Cho trà vào nước sôi, tắt bếp, khuấy đều.',
 {t:'Ủ trà đậy nắp.',min:10},'Lọc kỹ qua túi vải 2 lần cho trà trong, không cặn.','Để nguội tự nhiên, đổ vào bình, dán nhãn, bảo quản 0–4 °C, dùng trong 24 giờ.'],'Trà Thái hấp thụ nước nên thu ≈ 1,3 lít.',['cốt trà thái']);
P('cot_hibiscus','Cốt trà atiso đỏ (hibiscus)','Trà','ml',1900,[['tra_hibiscus',30],['nuoc',1500],['da',500]],[
 'Cân {30 g} hoa hibiscus khô, rửa nhanh bằng nước lạnh.','Đun sôi {1500 ml} nước, cho hoa vào.',{t:'Ủ đậy nắp (nước 95 °C).',min:10},
 'Lọc bỏ hoa, sốc nhiệt với {500 g} nước đá viên.','Đổ vào bình, dán nhãn, bảo quản 0–4 °C, dùng trong 24 giờ.'],'Màu đỏ ruby, vị chua nhẹ.',['cốt atiso đỏ']);
P('cot_dau_biec','Cốt hoa đậu biếc','Trà','ml',1400,[['tra_dau_biec',15],['nuoc',1500]],[
 'Cân {15 g} hoa đậu biếc khô.','Đun sôi {1500 ml} nước, để còn khoảng 90 °C.','Cho hoa vào, đậy nắp.',{t:'Ủ cho ra màu xanh đậm.',min:5},
 'Lọc bỏ hoa, để nguội tự nhiên, bảo quản 0–4 °C, dùng trong 24 giờ.'],'Gặp chanh sẽ đổi sang màu tím hồng.',['cốt đậu biếc']);
P('cot_ca_phe_phin','Cốt cà phê phin','Cà phê','ml',750,[['ca_phe_phin',140],['nuoc',1000]],[
 'Cân {140 g} cà phê chia đều vào 7 phin (mỗi phin 20 g).','Tráng phin bằng nước nóng để phin ấm và sạch.',
 'Cho cà phê vào phin, lắc phẳng mặt, nhấn nhẹ tấm nén.','Ủ bánh cà phê: rót khoảng {70 ml} nước 92–95 °C vào mỗi phin, đợi cà phê nở.',
 'Sau ủ, rót thêm nước 92–95 °C cho đủ tổng {1000 ml} nước cho cả 7 phin.',{t:'Chờ cà phê nhỏ giọt hết.',min:5},
 'Gộp cà phê vào bình, khuấy đều, bảo quản 0–4 °C, dùng trong 12 giờ.'],'Mỗi phin 20 g cho khoảng 100–110 ml cà phê đậm.',['cà phê phin pha sẵn']);
P('cot_cold_brew','Cà phê cold brew','Cà phê','ml',800,[['ca_phe_phin',100],['nuoc',1000]],[
 'Cân {100 g} cà phê xay vừa (hơi thô hơn phin).','Cho cà phê vào bình, rót {1000 ml} nước lọc lạnh, khuấy cho thấm đều.',
 {t:'Đậy kín, ủ trong ngăn mát 0–4 °C (12 giờ).',min:720},'Lọc qua giấy lọc hoặc túi vải 2 lần cho trong.','Đổ vào chai, dán nhãn, bảo quản 0–4 °C, dùng trong 3 ngày.'],'Tỉ lệ 1:10, vị êm ít chua, ít đắng.',['cold brew']);
P('siro_duong','Siro đường 1:1','Đường & siro','ml',1500,[['duong',1000],['nuoc',1000]],[
 'Cân {1000 g} đường cát trắng, đong {1000 ml} nước lọc.','Cho đường và nước vào nồi, đun lửa nhỏ, khuấy đến khi đường tan hết.',
 {t:'Giữ lửa nhỏ, không để sôi mạnh.',min:5},'Tắt bếp, để nguội, đổ vào chai có nắp, dán nhãn.','Bảo quản ngăn mát 0–4 °C, dùng trong 2 tuần.'],'Độ ngọt chuẩn dùng cho mọi loại trà & soda.',['siro đường']);
P('sot_duong_den','Sốt đường đen','Đường & siro','ml',600,[['duong_den',500],['nuoc',250]],[
 'Cân {500 g} đường đen, đong {250 ml} nước.','Cho vào nồi, đun lửa vừa, khuấy đều cho tan.',{t:'Hạ lửa nhỏ, cô đặc đến khi sốt sánh như mật.',min:10},
 'Tắt bếp, để nguội, đổ vào chai.'],'Dùng cho trân châu đường đen và vẽ thành ly.',['sốt đường đen']);
P('tran_chau_nau','Trân châu đen nấu chín','Trái cây & topping','g',1200,[['tran_chau_den',500],['nuoc',4000],['duong_den',100]],[
 'Đun sôi {4000 ml} nước trong nồi lớn.','Cho {500 g} trân châu vào, khuấy nhẹ cho khỏi dính.',
 {t:'Đậy nắp, nấu lửa vừa (trân châu nổi lên thì khuấy nhẹ).',min:30},{t:'Tắt bếp, đậy nắp ủ cho trân châu chín trong.',min:20},
 'Vớt ra, rửa nhanh bằng nước lạnh, để ráo.','Cho trân châu vào {100 g} đường đen đã hòa tan nước ấm, trộn đều.','Giữ ấm 50–60 °C, dùng trong 4 giờ.'],'Nấu nhiều lần trong ngày, mỗi lần ít, để trân châu luôn dẻo.',['trân châu nấu']);
P('kem_cheese','Kem cheese (macchiato foam)','Đặc biệt','g',350,[['cream_cheese',100],['whipping',150],['sua_tuoi',80],['duong',30],['muoi',2]],[
 'Để {100 g} cream cheese ở nhiệt độ phòng 15 phút cho mềm.','Đánh cream cheese với {30 g} đường cho mịn.',
 'Thêm {80 ml} sữa tươi và {2 g} muối, khuấy đều cho mịn.','Thêm {150 ml} whipping cream lạnh, đánh đến khi bông mềm, chạm đỉnh (khoảng 2–3 phút).',
 'Cho vào bình có nắp, bảo quản 0–4 °C, dùng trong 48 giờ.'],'Rót nhẹ lên mặt trà tạo lớp kem béo mặn.',['kem cheese','macchiato']);
P('kem_muoi','Kem muối (sea salt cream)','Đặc biệt','g',240,[['whipping',200],['sua_dac',40],['muoi',2]],[
 'Làm lạnh {200 ml} whipping cream.','Cho whipping, {40 g} sữa đặc và {2 g} muối vào tô.','Đánh đến khi kem sệt, rơi thành dải mềm (không đánh quá bông).','Bảo quản 0–4 °C, dùng trong 48 giờ.'],'',['kem muối']);
P('sua_beo_pha_san','Hỗn hợp sữa béo pha sẵn','Sữa & kem','ml',1300,[['sua_dac',380],['bot_kem',150],['nuoc',800]],[
 'Đun {800 ml} nước đến khoảng 60 °C.','Cho {150 g} bột kem béo vào, khuấy tan.','Thêm {380 g} sữa đặc, khuấy đều đến khi mịn, không vón cục.','Để nguội, đổ vào bình, bảo quản 0–4 °C, dùng trong 48 giờ.'],'Dùng làm trà sữa nhanh, đồng đều hương vị.',['sữa béo pha sẵn']);
P('pudding_trung','Pudding trứng','Trái cây & topping','g',1100,[['bot_pudding',200],['sua_tuoi',500],['nuoc',500],['duong',80]],[
 'Trộn {200 g} bột pudding với {80 g} đường.','Cho {500 ml} sữa tươi và {500 ml} nước vào nồi, rót hỗn hợp bột vào, khuấy tan.',
 {t:'Đun lửa nhỏ đến 85 °C, khuấy liên tục đến khi sệt nhẹ.',min:5},'Rót vào khuôn, để nguội.',{t:'Để trong ngăn mát cho đông.',min:120},'Cắt hạt lựu, dùng trong 3 ngày.'],'',['pudding']);
P('matcha_pha_san','Matcha đánh sẵn','Trà','ml',300,[['matcha',30],['nuoc',300]],[
 'Sàng {30 g} bột matcha qua rây cho mịn, tránh vón.','Đun nước, để nguội còn khoảng 80 °C (nước sôi làm matcha đắng).','Rót ít nước 80 °C vào matcha, đánh bằng cây đánh trà hình chữ W đến khi tan mịn, sau đó thêm đủ {300 ml} nước.',
 {t:'Đánh nhẹ tay.',min:0.5},'Đổ vào bình, bảo quản 0–4 °C, dùng trong 4 giờ (đánh lại trước khi dùng).'],'',['matcha pha sẵn']);
P('sot_cacao','Sốt cacao tự pha','Khác','ml',400,[['bot_cacao',100],['duong',120],['nuoc',250]],[
 'Trộn {100 g} bột cacao với {120 g} đường.','Rót dần {250 ml} nước vào, khuấy cho mịn không vón.',{t:'Đun lửa nhỏ, khuấy liên tục.',min:5},'Để nguội, đổ chai, bảo quản 0–4 °C, dùng trong 7 ngày.'],'',['sốt cacao']);
P('siro_gung','Siro gừng','Đường & siro','ml',500,[['gung',200],['duong',300],['nuoc',400]],[
 'Rửa sạch, nạo vỏ, xay nhuyễn {200 g} gừng với một ít nước.','Cho gừng, {300 g} đường và {400 ml} nước vào nồi.',{t:'Đun lửa nhỏ đến khi hơi sệt.',min:20},'Lọc bỏ xác, để nguội, đổ chai, bảo quản 0–4 °C, dùng trong 2 tuần.'],'',['siro gừng']);

/* ================= HÀM TÍNH GIÁ ================= */
M.unitCost=id=>{const r=M.raw[id];if(r)return r.price/r.ps;const p=M.prep[id];if(p)return M.cost(p.rc)/p.y;return 0};
M.cost=rc=>rc.reduce((s,x)=>s+(M.unitCost(x[0])*x[1]),0);
/* D(id,tên,nhóm,[tag],giá bán gợi ý,[[id,lượng]],[bước],lý do,{hot,note,size}) */
M.D=(id,n,cat,tags,price,rc,steps,why,o)=>{o=o||{};const c=M.cats.find(x=>x[0]==cat)||M.cats[0];
  M.drinks.push({id,n,cat,tags:tags||[],price,rc,steps:steps||[],why:why||'',size:o.size||'500 ml (ly 16 oz)',col:o.col||c[2],fr:o.fr||c[3],hot:!!o.hot,note:o.note||''})};
/* T: dựng bước pha 1 ly — "@id" trong chuỗi tự thay bằng lượng trong công thức, vd 'Cho {@da g} đá' → 'Cho {150 g} đá' */
M.T=(id,n,cat,tags,price,rc,steps,why,o)=>{const sub=s=>String(s).replace(/@([a-z_0-9]+)/g,(a,k)=>{const x=rc.find(r=>r[0]==k);return x?x[1]:a});
  const hot=o&&o.hot,CUP=hot?'Chuẩn bị {1 cái} ly chịu nhiệt, kiểm tra ly sạch, không nứt.':'Chuẩn bị {1 cái} ly nhựa 500 ml (16 oz), kiểm tra ly sạch, không nứt.',
  END=hot?'Đậy {1 cái} nắp ly, dán nhãn tên món và giờ làm, giao khách khi còn nóng.':'Đậy {1 cái} nắp ly, cắm {1 cái} ống hút, dán nhãn tên món và giờ làm, giao khách trong vòng 2 phút.';
  M.D(id,n,cat,tags,price,rc,[CUP].concat(steps.map(s=>typeof s=='string'?sub(s):{t:sub(s.t),min:s.min}),[END]),why,o)};
})();