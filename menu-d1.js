/* SauCop — 50 món gợi ý đợt 1 (d001–d050): Trà trái cây, Trà sữa, Trà nguyên chất, Cà phê, Matcha & Cacao */
(function(){
const D=window.MENU.D;
const END='Đậy nắp, cắm ống hút, ghi nhãn tên món và giờ làm rồi giao khách.';
const PK=[['ly',1],['nap',1],['ong',1]];

/* ================= TRÀ TRÁI CÂY ================= */
D('d001','Trà lài đác thơm','Trà trái cây',['Giải nhiệt','Bán chạy'],32000,
 [['cot_tra_lai',180],['mut_thom',30],['dac',30],['da',200],...PK],
 ['Cân {30 g} mứt thơm Berino và {30 g} hạt đác ngâm (để ráo), cho vào ly {1 cái}.','Cho {200 g} đá viên vào ly.','Rót {180 ml} cốt trà lài (đã lạnh 0–4 °C) vào shaker hoặc ca đong.',{t:'Cho mứt vào shaker cùng trà, lắc mạnh bằng tay cho mứt tan đều.',min:0.25},'Rót hỗn hợp vào ly, thìa bar khuấy 1 vòng cho đác nổi lên.',END],
 'Hương lài kết hợp thơm ngọt thanh, màu đẹp, rất hợp thời tiết nóng; nguyên liệu rẻ, ra ly nhanh nên biên lãi tốt cho quán nhỏ.',{});
D('d002','Trà đào cam','Trà trái cây',['Bán chạy','Giải nhiệt'],35000,
 [['cot_tra_den',150],['siro_dao',25],['siro_duong',15],['dao_ngam',40],['cam',30],['da',200],...PK],
 ['Cân {40 g} đào ngâm (cắt miếng nhỏ 1 cm) và {30 g} cam, vắt lấy nước cam bỏ hạt.','Cho đào và nước cam vào shaker, thêm {25 ml} siro đào Berino và {15 ml} siro đường.','Rót {150 ml} cốt trà đen Hoàng Gia lạnh vào shaker, thêm {200 g} đá viên.',{t:'Đậy nắp, lắc mạnh cho lạnh và hòa đều.',min:0.3},'Rót cả đá vào ly {1 cái}, ưu tiên cho miếng đào lên mặt.',END],
 'Trà đào cam luôn nằm trong nhóm món bán chạy của hầu hết quán trà; trà đen Hoàng Gia đậm vị cân bằng độ ngọt của đào, dễ làm hàng loạt.',{});
D('d003','Trà vải lài','Trà trái cây',['Giải nhiệt','Bán chạy'],35000,
 [['cot_tra_lai',170],['siro_vai',20],['vai_ngam',50],['da',200],...PK],
 ['Vớt {50 g} vải ngâm (khoảng 3 trái) để ráo nhẹ.','Cho {20 ml} siro vải Berino vào shaker, thêm {200 g} đá viên.','Rót {170 ml} cốt trà lài lạnh vào shaker.',{t:'Đậy nắp, lắc mạnh cho trà lạnh và thơm.',min:0.3},'Đặt vải vào ly {1 cái}, rót trà cả đá vào, khuấy nhẹ 1 vòng.',END],
 'Vị vải thơm ngọt, hợp khẩu vị nữ giới và học sinh sinh viên; mua nguyên liệu dễ, vải ngâm làm điểm nhấn bán giá cao hơn trà thường.',{});
D('d004','Trà dâu tây lài','Trà trái cây',['Trending','Cao cấp'],38000,
 [['cot_tra_lai',160],['mut_dau',30],['dau_tay',30],['da',200],...PK],
 ['Rửa {30 g} dâu tây tươi, bỏ cuống, cắt đôi.','Cho dâu và {30 g} mứt dâu Berino vào shaker, dằm nhẹ bằng muỗng dằm 5 lần.','Thêm {160 ml} cốt trà lài lạnh và {200 g} đá viên.',{t:'Đậy nắp, lắc mạnh.',min:0.3},'Rót vào ly {1 cái}, lót vài lát dâu lên trên.',END],
 'Dâu tươi Đà Lạt tạo cảm giác cao cấp, ảnh chụp đẹp để đăng mạng xã hội; phù hợp khung giá cao hơn trà trái cây thông thường.',{});
D('d005','Trà chanh dây hạt é','Trà trái cây',['Giải nhiệt','Lãi cao'],32000,
 [['cot_tra_lai',150],['chanh_day',40],['siro_chanh_day',20],['hat_e',5],['da',200],...PK],
 ['Ngâm {5 g} hạt é trong nước lạnh 10 phút cho nở (dùng sẵn khi vào ca).','Cắt đôi chanh dây, nạo {40 g} cùi hạt vào shaker.','Thêm {20 ml} siro chanh dây Berino, {150 ml} cốt trà lài lạnh và {200 g} đá viên.',{t:'Đậy nắp, lắc mạnh cho cùi chanh dây tách ra.',min:0.3},'Cho hạt é đã nở vào ly {1 cái}, rót trà cả đá vào, khuấy nhẹ.',END],
 'Chanh dây chua thơm, rất được ưa chuộng; hạt é rẻ nhưng tạo cảm giác "đầy đặn" và healthy, giúp biên lãi cao.',{});
D('d006','Trà ổi hồng lài','Trà trái cây',['Trending','Giải nhiệt'],35000,
 [['cot_tra_lai',160],['mut_oi_hong',35],['oi_hong',40],['da',200],...PK],
 ['Rửa {40 g} ổi hồng, bỏ hạt, cắt hạt lựu 1 cm.','Cho ổi và {35 g} mứt ổi hồng Berino vào shaker, dằm nhẹ.','Thêm {160 ml} cốt trà lài lạnh và {200 g} đá viên.',{t:'Đậy nắp, lắc mạnh.',min:0.3},'Rót vào ly {1 cái}, khuấy nhẹ cho hỗn hợp hòa đều.',END],
 'Ổi hồng đang là xu hướng nhờ màu hồng đẹp và hương thơm nhẹ; ổi rẻ, mứt Berino sẵn có nên giá vốn hợp lý.',{});
D('d007','Trà dưa hấu bạc hà','Trà trái cây',['Giải nhiệt','Lãi cao'],30000,
 [['cot_tra_xanh',130],['siro_duong',20],['dua_hau',120],['siro_dua_hau',15],['bac_ha',3],['da',150],...PK],
 ['Gọt vỏ {120 g} dưa hấu, cắt khối, bỏ hạt; rửa {3 g} lá bạc hà.','Cho dưa hấu, bạc hà vào shaker, dằm nhẹ cho ra nước nhưng không nát lá.','Thêm {20 ml} siro đường, {15 ml} siro dưa hấu Berino và {130 ml} cốt trà xanh lạnh.','Cho {150 g} đá viên vào shaker.',{t:'Đậy nắp, lắc mạnh.',min:0.3},'Rót vào ly {1 cái} (không lọc), cắm thêm 1 lá bạc hà làm trang trí.',END],
 'Dưa hấu rẻ và rất giải nhiệt mùa nắng; giá vốn thấp, biên lãi cao, nhìn tươi mát thu hút khách đi ngang.',{});
D('d008','Trà atiso đỏ vải','Trà trái cây',['Healthy','Giải nhiệt'],35000,
 [['cot_hibiscus',150],['siro_vai',20],['siro_duong',15],['vai_ngam',40],['da',200],...PK],
 ['Vớt {40 g} vải ngâm để ráo, bóp nhẹ cho nứt thịt.','Cho vải vào shaker cùng {20 ml} siro vải Berino và {15 ml} siro đường.','Rót {150 ml} cốt atiso đỏ lạnh và thêm {200 g} đá viên.',{t:'Đậy nắp, lắc mạnh.',min:0.3},'Rót cả đá vào ly {1 cái}; màu đỏ ruby nổi bật.',END],
 'Atiso đỏ chua nhẹ, màu đỏ ruby đẹp, giàu vitamin C nên dễ quảng bá là món tốt cho sức khỏe; vải ngâm làm món thêm ngọt thơm.',{});
D('d009','Trà đào gừng nóng','Trà trái cây',['Uống nóng','Healthy'],35000,
 [['cot_tra_den',200],['siro_dao',20],['siro_gung',15],['siro_duong',10],['dao_ngam',40],['ly',1],['nap',1]],
 ['Rót {200 ml} cốt trà đen vào ca inox, đun cho nóng đến 85 °C (không sôi).','Cho {40 g} đào ngâm cắt miếng vào ly nhựa chịu nhiệt hoặc ly giấy {1 cái}.','Thêm {20 ml} siro đào Berino, {15 ml} siro gừng và {10 ml} siro đường vào ly.','Rót trà nóng vào ly, thìa bar khuấy đều.',{t:'Để yên cho gừng và đào thấm vị.',min:1},'Đậy nắp {1 cái}, ghi nhãn "NÓNG" rồi giao khách, nhắc khách cẩn thận bỏng.'],
 'Món nóng cho mùa mưa và máy lạnh; gừng ấm bụng, đào thơm ngọt, giữ doanh thu vào những ngày lạnh khi trà đá chậm bán.',{hot:true});
D('d010','Trà xoài lài','Trà trái cây',['Trending','Giải nhiệt'],35000,
 [['cot_tra_lai',150],['mut_xoai',30],['xoai',50],['da',200],...PK],
 ['Gọt {50 g} xoài chín, cắt hạt lựu 1 cm.','Cho xoài và {30 g} mứt xoài Berino vào shaker, dằm nhẹ 5 lần.','Thêm {150 ml} cốt trà lài lạnh và {200 g} đá viên.',{t:'Đậy nắp, lắc mạnh.',min:0.3},'Rót vào ly {1 cái}, khuấy nhẹ.',END],
 'Xoài chín thơm ngọt, rất hợp khẩu vị người Việt vào mùa hè; mứt xoài Berino giúp giữ vị ổn định cả khi xoài tươi trái mùa.',{});

/* ================= TRÀ SỮA ================= */
D('d011','Trà sữa trân châu truyền thống','Trà sữa',['Bán chạy','Lãi cao'],28000,
 [['cot_tra_den',150],['sua_beo_pha_san',80],['siro_duong',15],['tran_chau_nau',60],['da',150],...PK],
 ['Múc {60 g} trân châu đen đã nấu (còn ấm 50–60 °C) vào ly {1 cái}.','Cho {150 g} đá viên vào shaker.','Rót {150 ml} cốt trà đen, {80 ml} hỗn hợp sữa béo pha sẵn và {15 ml} siro đường vào shaker.',{t:'Đậy nắp, lắc mạnh cho tạo bọt mịn.',min:0.5},'Rót trà sữa cả đá vào ly, cắm ống hút to.',END],
 'Món kinh điển luôn có lượng khách ổn định; giá vốn thấp, thao tác nhanh nên là món chủ lực tạo doanh thu và lợi nhuận.',{});
D('d012','Trà sữa đường đen trân châu','Trà sữa',['Trending','Bán chạy'],35000,
 [['cot_tra_den',120],['sua_tuoi',100],['sot_duong_den',30],['tran_chau_nau',80],['da',120],...PK],
 ['Cho {30 ml} sốt đường đen vào ly {1 cái}, xoay ly cho sốt chảy thành vệt dọc thành ly.','Cho {80 g} trân châu đã nấu vào đáy ly.','Thêm {120 g} đá viên.','Rót từ từ {100 ml} sữa tươi vào ly.',{t:'Rót chậm {120 ml} cốt trà đen lên trên, để tạo lớp loang đẹp.',min:0.5},END],
 'Phong cách đường đen vẫn là xu hướng bán rất tốt nhờ ly nhìn bắt mắt; sữa tươi tạo cảm giác cao cấp hơn trà sữa bột nên bán giá cao hơn.',{});
D('d013','Trà sữa ô long pudding','Trà sữa',['Cao cấp','Bán chạy'],32000,
 [['cot_tra_olong',150],['sua_beo_pha_san',80],['siro_duong',10],['pudding_trung',50],['da',150],...PK],
 ['Cắt hoặc múc {50 g} pudding trứng cho vào ly {1 cái}.','Cho {150 g} đá viên vào shaker.','Rót {150 ml} cốt trà ô long, {80 ml} hỗn hợp sữa béo pha sẵn và {10 ml} siro đường vào shaker.',{t:'Đậy nắp, lắc mạnh.',min:0.5},'Rót trà sữa cả đá vào ly, dùng thìa bar khuấy nhẹ.',END],
 'Ô long hậu ngọt thanh khác biệt với trà sữa truyền thống, thu hút khách trung niên và công sở; pudding tự làm giá vốn rất rẻ.',{});
D('d014','Trà sữa Thái đỏ','Trà sữa',['Bán chạy','Lãi cao'],30000,
 [['cot_tra_thai',130],['sua_beo_pha_san',60],['sua_tuoi',30],['siro_duong',10],['da',180],...PK],
 ['Cho {180 g} đá viên vào shaker.','Rót {130 ml} cốt trà Thái đỏ vào shaker.','Thêm {60 ml} hỗn hợp sữa béo pha sẵn, {30 ml} sữa tươi và {10 ml} siro đường.',{t:'Đậy nắp, lắc mạnh cho bọt mịn.',min:0.5},'Rót vào ly {1 cái}, màu cam đặc trưng.',END],
 'Màu cam bắt mắt và vị thơm đặc trưng của trà Thái luôn có khách quen; mẻ cốt pha sẵn làm một lần dùng cả ngày.',{});
D('d015','Trà sữa khoai môn','Trà sữa',['Trending','Cao cấp'],38000,
 [['bot_khoai_mon',25],['nuoc',60],['cot_tra_lai',80],['sua_beo_pha_san',70],['tran_chau_nau',50],['da',150],...PK],
 ['Cân {25 g} bột khoai môn, hòa với {60 ml} nước ấm 60 °C, khuấy tan không vón.','Cho {50 g} trân châu đã nấu vào ly {1 cái}.','Cho hỗn hợp khoai, {80 ml} cốt trà lài và {70 ml} hỗn hợp sữa béo pha sẵn vào shaker.','Thêm {150 g} đá viên.',{t:'Đậy nắp, lắc mạnh.',min:0.5},'Rót vào ly, khuấy nhẹ.',END],
 'Màu tím nhạt dễ thương, vị khoai béo thơm được giới trẻ yêu thích; giá bán cao hơn trà sữa thường nên bù lại chi phí bột khoai.',{});
D('d016','Trà sữa trà xanh pudding','Trà sữa',['Dễ làm','Lãi cao'],30000,
 [['cot_tra_xanh',140],['sua_beo_pha_san',80],['siro_duong',10],['pudding_trung',60],['da',150],...PK],
 ['Cho {60 g} pudding trứng cắt hạt lựu vào ly {1 cái}.','Cho {150 g} đá viên vào shaker.','Rót {140 ml} cốt trà xanh, {80 ml} hỗn hợp sữa béo pha sẵn và {10 ml} siro đường.',{t:'Đậy nắp, lắc mạnh.',min:0.5},'Rót vào ly, khuấy nhẹ 1 vòng.',END],
 'Trà xanh nhẹ vị kết hợp béo của sữa và pudding mềm, dễ uống, hợp nhiều lứa tuổi; chỉ dùng nguyên liệu pha sẵn nên thao tác nhanh.',{});
D('d017','Trà sữa lài thạch dừa','Trà sữa',['Dễ làm','Lãi cao'],28000,
 [['cot_tra_lai',150],['sua_beo_pha_san',80],['thach_dua',40],['da',150],...PK],
 ['Cho {40 g} thạch dừa đã ráo vào ly {1 cái}.','Cho {150 g} đá viên vào shaker.','Rót {150 ml} cốt trà lài (đã có đường) và {80 ml} hỗn hợp sữa béo pha sẵn vào shaker.',{t:'Đậy nắp, lắc mạnh.',min:0.5},'Rót vào ly, cắm ống hút lớn.',END],
 'Trà lài thơm nhẹ, thạch dừa giòn mát; thạch dừa rất rẻ nên lãi cao và ly trông đầy đặn.',{});
D('d018','Trà sữa kem cheese','Trà sữa',['Cao cấp','Trending'],40000,
 [['cot_tra_den',160],['sua_beo_pha_san',60],['siro_duong',15],['kem_cheese',50],['da',150],...PK],
 ['Cho {150 g} đá viên vào ly {1 cái}.','Rót {160 ml} cốt trà đen, {60 ml} hỗn hợp sữa béo pha sẵn và {15 ml} siro đường vào shaker.',{t:'Lắc nhẹ với vài viên đá cho hòa.',min:0.3},'Rót trà sữa vào ly, chừa 2 cm miệng ly.','Múc {50 g} kem cheese, nhẹ nhàng tráng lên mặt ly bằng thìa.',END],
 'Lớp kem cheese béo mặn mang lại trải nghiệm khác biệt và cho phép bán giá cao; kem làm sẵn 1 lần dùng trong 48 giờ.',{});
D('d019','Trà sữa hạt phỉ trân châu','Trà sữa',['Cao cấp','Bán chạy'],35000,
 [['cot_tra_den',140],['sua_beo_pha_san',80],['siro_hazelnut',20],['tran_chau_nau',60],['da',150],...PK],
 ['Cho {60 g} trân châu đã nấu vào ly {1 cái}.','Cho {150 g} đá viên vào shaker.','Rót {140 ml} cốt trà đen, {80 ml} hỗn hợp sữa béo pha sẵn và {20 ml} siro hạt phỉ Berino.',{t:'Đậy nắp, lắc mạnh.',min:0.5},'Rót vào ly, khuấy nhẹ.',END],
 'Hương hạt phỉ thơm bùi tạo khác biệt cho thực đơn mà chỉ cần thêm một loại siro Berino; dễ làm, giá bán cao hơn trà sữa truyền thống.',{});
D('d020','Trà sữa caramel pudding','Trà sữa',['Cao cấp','Trending'],38000,
 [['cot_tra_den',130],['sua_tuoi',80],['siro_caramel',25],['pudding_trung',60],['da',150],...PK],
 ['Cho {25 ml} siro caramel Berino vào ly {1 cái}, xoay ly cho siro dính thành ly.','Cho {60 g} pudding trứng vào ly.','Thêm {150 g} đá viên.','Rót {80 ml} sữa tươi vào ly.',{t:'Rót chậm {130 ml} cốt trà đen lên trên, để tạo lớp loang.',min:0.5},END],
 'Vị caramel thơm béo kết hợp pudding mềm giống bánh flan uống, rất hợp giới trẻ; sữa tươi giữ cảm giác cao cấp cho ly giá cao.',{});

/* ================= TRÀ NGUYÊN CHẤT ================= */
D('d021','Trà lài đá','Trà nguyên chất',['Dễ làm','Lãi cao'],20000,
 [['cot_tra_lai',300],['da',200],...PK],
 ['Lấy {200 g} đá viên cho vào ly {1 cái}.','Lấy cốt trà lài từ bình đã làm lạnh 0–4 °C.','Đong {300 ml} cốt trà lài vào ca đong.','Rót vào ly, khuấy nhẹ 1 vòng bằng thìa bar.',END],
 'Món rẻ nhất thực đơn, thao tác chỉ vài giây, hợp khách đi làm uống hàng ngày và làm món khai vị khi quán đông; lãi cao vì chi phí chỉ vài nghìn đồng.',{});
D('d022','Trà đen chanh tươi','Trà nguyên chất',['Giải nhiệt','Bán chạy'],22000,
 [['cot_tra_den',200],['chanh',40],['siro_duong',30],['da',200],...PK],
 ['Cắt {40 g} chanh (khoảng nửa quả), vắt lấy nước vào shaker, bỏ hạt.','Thêm {30 ml} siro đường vào shaker.','Rót {200 ml} cốt trà đen Hoàng Gia lạnh và {200 g} đá viên.',{t:'Đậy nắp, lắc mạnh.',min:0.3},'Rót cả đá vào ly {1 cái}, thả 1 lát chanh lên mặt.',END],
 'Trà chanh là món phổ thông, giá mềm, dễ bán số lượng lớn; chanh tươi rẻ và quán pha được rất nhanh.',{});
D('d023','Trà xanh mật ong','Trà nguyên chất',['Healthy','Giải nhiệt'],28000,
 [['cot_tra_xanh',220],['mat_ong',15],['siro_duong',10],['da',200],...PK],
 ['Cho {15 ml} mật ong và {10 ml} siro đường vào shaker.','Rót {220 ml} cốt trà xanh lạnh vào shaker.','Thêm {200 g} đá viên.',{t:'Đậy nắp, lắc mạnh cho mật ong tan.',min:0.3},'Rót vào ly {1 cái}.',END],
 'Mật ong và trà xanh hướng tới nhóm khách chuộng thức uống lành mạnh; có thể bán giá cao hơn trà thường mà chi phí vẫn thấp.',{});
D('d024','Trà hoa đậu biếc chanh','Trà nguyên chất',['Trending','Healthy'],25000,
 [['cot_dau_biec',200],['chanh',40],['siro_duong',25],['mat_ong',10],['da',200],...PK],
 ['Cho {200 g} đá viên vào ly {1 cái}.','Vắt {40 g} chanh lấy nước vào ca đong, thêm {25 ml} siro đường và {10 ml} mật ong, khuấy tan.','Rót hỗn hợp chanh vào ly trên đá.',{t:'Rót chậm {200 ml} cốt hoa đậu biếc lên trên, để tạo lớp màu xanh tím chuyển hồng.',min:0.5},END],
 'Hiệu ứng đổi màu từ xanh sang tím hồng khi gặp chanh rất bắt mắt để chụp ảnh; nguyên liệu rẻ, chi phí thấp, ly có giá trị tạo sự khác biệt.',{});
D('d025','Trà ô long mật ong','Trà nguyên chất',['Cao cấp','Healthy'],28000,
 [['cot_tra_olong',250],['mat_ong',10],['siro_duong',20],['da',200],...PK],
 ['Cho {10 ml} mật ong và {20 ml} siro đường vào shaker.','Rót {250 ml} cốt trà ô long lạnh vào shaker.','Thêm {200 g} đá viên.',{t:'Đậy nắp, lắc nhẹ cho tan mật ong.',min:0.3},'Rót vào ly {1 cái}.',END],
 'Ô long hậu ngọt thanh hợp khách công sở và người lớn tuổi; giá bán cao hơn trà lài nhưng vẫn dễ làm.',{});
D('d026','Trà tắc lài','Trà nguyên chất',['Giải nhiệt','Dễ làm'],22000,
 [['cot_tra_lai',180],['tac',40],['da',200],...PK],
 ['Cắt đôi {40 g} tắc, vắt lấy nước vào shaker, bỏ hạt.','Cho vỏ tắc đã vắt vào shaker, dằm nhẹ 3 lần cho ra tinh dầu.','Rót {180 ml} cốt trà lài lạnh và thêm {200 g} đá viên.',{t:'Đậy nắp, lắc mạnh.',min:0.3},'Rót vào ly {1 cái}, vớt bớt hạt.',END],
 'Tắc dễ mua quanh năm, thơm chua nhẹ đặc trưng; trà lài đã ngọt sẵn nên chỉ cần thêm tắc, thao tác rất nhanh.',{});
D('d027','Trà gừng mật ong nóng','Trà nguyên chất',['Uống nóng','Healthy'],28000,
 [['cot_tra_xanh',200],['siro_gung',25],['mat_ong',15],['chanh',15],['ly',1],['nap',1]],
 ['Rót {200 ml} cốt trà xanh vào ca inox, đun nóng đến 80 °C (không sôi).','Cho {25 ml} siro gừng và {15 ml} mật ong vào ly {1 cái}.','Vắt {15 g} chanh vào ly.','Rót trà nóng vào ly, thìa bar khuấy cho mật ong tan.',{t:'Để yên cho hương gừng thấm.',min:1},'Đậy nắp {1 cái}, ghi nhãn "NÓNG" rồi giao khách.'],
 'Món ấm cho ngày mưa, người bị lạnh bụng hoặc cảm nhẹ; gừng và mật ong dễ mua, giữ doanh thu mùa lạnh.',{hot:true});
D('d028','Trà atiso đỏ chanh hạt é','Trà nguyên chất',['Healthy','Giải nhiệt'],25000,
 [['cot_hibiscus',220],['siro_duong',25],['chanh',30],['hat_e',5],['da',200],...PK],
 ['Ngâm {5 g} hạt é trong nước lạnh 10 phút cho nở.','Vắt {30 g} chanh lấy nước vào shaker, thêm {25 ml} siro đường.','Rót {220 ml} cốt atiso đỏ lạnh và thêm {200 g} đá viên.',{t:'Đậy nắp, lắc mạnh.',min:0.3},'Cho hạt é vào ly {1 cái}, rót trà cả đá vào.',END],
 'Màu đỏ ruby và vị chua thanh làm nổi bật thực đơn trà; hợp khách muốn món ít ngọt, giàu vitamin C.',{});
D('d029','Trà lài nha đam','Trà nguyên chất',['Healthy','Dễ làm'],25000,
 [['cot_tra_lai',200],['nha_dam',50],['da',200],...PK],
 ['Vớt {50 g} nha đam ngâm, để ráo.','Cho nha đam vào ly {1 cái}.','Thêm {200 g} đá viên.',{t:'Rót chậm {200 ml} cốt trà lài lạnh, khuấy nhẹ 1 vòng.',min:0.3},END],
 'Nha đam mát và giòn giúp ly trà lài đơn giản hấp dẫn hơn; giá vốn thấp, thao tác nhanh, hợp khách muốn món thanh nhẹ.',{});
D('d030','Trà xanh nước dừa','Trà nguyên chất',['Giải nhiệt','Healthy'],28000,
 [['cot_tra_xanh',130],['nuoc_dua',100],['siro_duong',15],['thach_dua',30],['da',150],...PK],
 ['Cho {30 g} thạch dừa đã ráo vào ly {1 cái}.','Thêm {150 g} đá viên.','Đong {130 ml} cốt trà xanh, {100 ml} nước dừa tươi và {15 ml} siro đường vào ca đong, khuấy đều.',{t:'Rót hỗn hợp vào ly, khuấy nhẹ.',min:0.3},END],
 'Nước dừa tươi kết hợp trà xanh tạo vị thanh mát tự nhiên rất hợp miền nam nóng; nhìn lành mạnh nên dễ định giá cao hơn trà thường.',{});

/* ================= CÀ PHÊ ================= */
D('d031','Cà phê đen đá','Cà phê',['Dễ làm','Lãi cao'],18000,
 [['cot_ca_phe_phin',100],['nuoc',60],['siro_duong',20],['da',200],...PK],
 ['Lấy cốt cà phê phin lạnh {100 ml} (đã pha sẵn, 0–4 °C) cho vào ly.','Thêm {60 ml} nước lọc và {20 ml} siro đường.','Khuấy đều bằng thìa bar cho tan.','Thêm {200 g} đá viên vào ly {1 cái}.',END],
 'Món bán chạy buổi sáng cho khách trung niên và công sở, giá vốn rất thấp, pha mất vài giây khi đã có sẵn cốt phin.',{});
D('d032','Cà phê sữa đá','Cà phê',['Bán chạy','Lãi cao'],22000,
 [['cot_ca_phe_phin',100],['sua_dac',40],['da',200],...PK],
 ['Cho {40 g} sữa đặc vào ly {1 cái}.','Rót {100 ml} cốt cà phê phin đậm vào ly.',{t:'Khuấy cho sữa đặc tan hoàn toàn, không còn lắng đáy.',min:0.5},'Thêm {200 g} đá viên.','Khuấy nhẹ lần cuối cho lạnh đều.',END],
 'Cà phê sữa đá là món quốc dân, bán đều quanh năm; đây thường là món chủ lực kéo doanh thu cho quán cà phê.',{});
D('d033','Bạc xỉu','Cà phê',['Bán chạy','Dễ làm'],28000,
 [['cot_ca_phe_phin',60],['sua_dac',35],['sua_tuoi',100],['da',180],...PK],
 ['Cho {35 g} sữa đặc vào ly {1 cái}.','Rót {100 ml} sữa tươi vào ly, khuấy cho sữa đặc tan.','Thêm {180 g} đá viên.',{t:'Rót từ từ {60 ml} cốt cà phê phin lên trên để tạo lớp.',min:0.3},END],
 'Vị béo ngọt, nhiều sữa hơn cà phê, hợp khách trẻ và người ít uống cà phê; sữa tươi cho cảm giác thơm béo cao cấp hơn.',{});
D('d034','Cold brew cam vàng','Cà phê',['Trending','Cao cấp'],32000,
 [['cot_cold_brew',150],['cam',80],['siro_duong',15],['da',150],...PK],
 ['Cắt {80 g} cam, vắt lấy nước vào ca đong, bỏ hạt.','Thêm {15 ml} siro đường vào nước cam, khuấy đều.','Cho {150 g} đá viên vào ly {1 cái}.','Rót nước cam vào ly.',{t:'Rót chậm {150 ml} cold brew (đã ủ 12 giờ) lên trên để tạo lớp.',min:0.3},END],
 'Kết hợp cold brew và cam là xu hướng cà phê trái cây dễ ghi điểm với khách trẻ; cold brew ủ sẵn nên ra ly nhanh.',{});
D('d035','Cà phê muối','Cà phê',['Trending','Cao cấp'],35000,
 [['cot_ca_phe_phin',100],['sua_dac',25],['kem_muoi',50],['da',180],...PK],
 ['Cho {25 g} sữa đặc vào ly {1 cái}.','Rót {100 ml} cốt cà phê phin, khuấy cho tan.','Thêm {180 g} đá viên.','Múc {50 g} kem muối.',{t:'Phủ nhẹ kem muối lên mặt ly, không khuấy, nhắc khách uống kèm lớp kem.',min:0.3},END],
 'Cà phê muối là món đặc trưng được nhiều quán áp dụng; lớp kem muối béo mặn giúp bán được giá cao hơn cà phê sữa thường.',{});
D('d036','Cold brew nước dừa','Cà phê',['Trending','Giải nhiệt'],32000,
 [['cot_cold_brew',120],['nuoc_dua',120],['siro_duong',15],['thach_dua',30],['da',150],...PK],
 ['Cho {30 g} thạch dừa đã ráo vào ly {1 cái}.','Thêm {150 g} đá viên.','Rót {120 ml} nước dừa tươi và {15 ml} siro đường vào ly, khuấy tan.',{t:'Rót chậm {120 ml} cold brew lên trên để tạo lớp.',min:0.3},END],
 'Cà phê kết hợp nước dừa tươi là món giải nhiệt độc đáo, hợp vùng khí hậu nóng; nước dừa dễ mua và ít ngọt hơn so với sữa.',{});
D('d037','Cà phê cheese macchiato','Cà phê',['Cao cấp','Trending'],38000,
 [['cot_ca_phe_phin',100],['sua_dac',30],['kem_cheese',45],['da',180],...PK],
 ['Cho {30 g} sữa đặc vào ly {1 cái}.','Rót {100 ml} cốt cà phê phin, khuấy cho tan.','Thêm {180 g} đá viên.',{t:'Nhẹ nhàng phủ {45 g} kem cheese lên mặt ly.',min:0.3},'Có thể rắc một ít bột cacao lên mặt cho đẹp.',END],
 'Lớp kem cheese béo kết hợp cà phê đắng tạo hương vị phong phú, thích hợp nâng giá bán; kem cheese làm sẵn 1 lần dùng 48 giờ.',{});
D('d038','Latte caramel đá','Cà phê',['Cao cấp','Bán chạy'],35000,
 [['cot_ca_phe_phin',80],['sua_tuoi',150],['siro_caramel',20],['da',150],...PK],
 ['Cho {20 ml} siro caramel Berino vào ly {1 cái}.','Thêm {150 ml} sữa tươi lạnh, khuấy cho siro tan.','Thêm {150 g} đá viên.',{t:'Rót chậm {80 ml} cốt cà phê phin lên trên để tạo lớp.',min:0.3},END],
 'Latte caramel béo thơm, vị cà phê nhẹ hợp khách nữ và khách trẻ; chỉ cần siro Berino và cốt phin sẵn có.',{});
D('d039','Mocha đá','Cà phê',['Cao cấp','Dễ làm'],35000,
 [['cot_ca_phe_phin',80],['sua_tuoi',120],['sua_dac',15],['sot_cacao',30],['da',150],...PK],
 ['Cho {30 ml} sốt cacao tự pha và {15 g} sữa đặc vào ly {1 cái}.','Rót {120 ml} sữa tươi lạnh, khuấy cho tan.','Thêm {150 g} đá viên.',{t:'Rót chậm {80 ml} cốt cà phê phin lên trên.',min:0.3},END],
 'Sự kết hợp cà phê và cacao quen thuộc, giá bán cao hơn cà phê sữa; sốt cacao tự pha giá vốn thấp.',{});
D('d040','Cà phê sữa nóng','Cà phê',['Uống nóng','Dễ làm'],20000,
 [['cot_ca_phe_phin',100],['sua_dac',30],['ly',1],['nap',1]],
 ['Rót {100 ml} cốt cà phê phin vào ca inox, đun nóng đến 85 °C.','Cho {30 g} sữa đặc vào ly {1 cái}.','Rót cà phê nóng vào ly.',{t:'Khuấy đều cho sữa tan hoàn toàn.',min:0.5},'Đậy nắp {1 cái}, ghi nhãn "NÓNG" rồi giao khách.'],
 'Món truyền thống cho buổi sáng sớm và ngày mưa; giá vốn thấp, thao tác nhanh.',{hot:true});

/* ================= MATCHA & CACAO ================= */
D('d041','Matcha latte đá','Matcha & Cacao',['Bán chạy','Healthy'],38000,
 [['matcha_pha_san',80],['sua_tuoi',150],['siro_duong',15],['da',150],...PK],
 ['Đánh lại {80 ml} matcha pha sẵn cho mịn (chưa dùng bị lắng).','Cho {15 ml} siro đường vào ly {1 cái}.','Rót {150 ml} sữa tươi lạnh vào ly, khuấy tan siro.','Thêm {150 g} đá viên.',{t:'Rót chậm matcha lên trên để tạo lớp xanh.',min:0.3},END],
 'Matcha latte là món cao cấp có giá bán tốt và nhóm khách trung thành; dùng matcha đánh sẵn để ra ly nhanh và đồng đều.',{});
D('d042','Matcha nước dừa','Matcha & Cacao',['Trending','Giải nhiệt'],38000,
 [['matcha_pha_san',70],['nuoc_dua',150],['siro_duong',20],['da',150],...PK],
 ['Đánh lại {70 ml} matcha pha sẵn.','Cho {20 ml} siro đường và {150 ml} nước dừa tươi vào ly {1 cái}, khuấy đều.','Thêm {150 g} đá viên.',{t:'Rót chậm matcha lên trên.',min:0.3},END],
 'Matcha kết hợp nước dừa là xu hướng mới, nhẹ nhàng, ít béo, hợp khách ăn kiêng; nước dừa dễ mua tại địa phương.',{});
D('d043','Matcha dâu','Matcha & Cacao',['Trending','Cao cấp'],42000,
 [['matcha_pha_san',70],['sua_tuoi',100],['mut_dau',30],['da',150],...PK],
 ['Cho {30 g} mứt dâu Berino vào đáy ly {1 cái}.','Rót {100 ml} sữa tươi lạnh vào ly.','Thêm {150 g} đá viên.','Đánh lại {70 ml} matcha pha sẵn.',{t:'Rót chậm matcha lên trên để tạo ba lớp màu hồng, trắng, xanh.',min:0.3},END],
 'Ly ba lớp hồng trắng xanh rất bắt mắt, thích hợp quảng bá trên mạng; giá bán cao nhờ matcha.',{});
D('d044','Matcha kem muối','Matcha & Cacao',['Cao cấp','Trending'],45000,
 [['matcha_pha_san',80],['sua_tuoi',120],['siro_duong',15],['kem_muoi',40],['da',150],...PK],
 ['Đánh lại {80 ml} matcha pha sẵn.','Cho {15 ml} siro đường và {120 ml} sữa tươi vào ly {1 cái}, khuấy tan.','Thêm {150 g} đá viên.','Rót chậm matcha lên trên.',{t:'Phủ nhẹ {40 g} kem muối lên mặt ly.',min:0.3},END],
 'Lớp kem muối béo mặn cân bằng vị đắng của matcha, tạo món signature giá cao; kem làm sẵn dùng trong 48 giờ.',{});
D('d045','Matcha trân châu đường đen','Matcha & Cacao',['Bán chạy','Trending'],42000,
 [['matcha_pha_san',70],['sua_tuoi',120],['sot_duong_den',20],['tran_chau_nau',60],['da',130],...PK],
 ['Cho {20 ml} sốt đường đen vào ly {1 cái}, xoay cho sốt chảy dọc thành ly.','Cho {60 g} trân châu đã nấu vào đáy ly.','Thêm {130 g} đá viên và rót {120 ml} sữa tươi lạnh.','Đánh lại {70 ml} matcha pha sẵn.',{t:'Rót chậm matcha lên trên.',min:0.3},END],
 'Kết hợp hai món hot (matcha và đường đen trân châu), thu hút khách muốn đổi vị; giá bán cao nên biên lãi ổn.',{});
D('d046','Cacao đá','Matcha & Cacao',['Dễ làm','Bán chạy'],30000,
 [['sot_cacao',50],['sua_tuoi',150],['sua_dac',20],['da',180],...PK],
 ['Cho {50 ml} sốt cacao tự pha và {20 g} sữa đặc vào ly {1 cái}.','Rót {150 ml} sữa tươi lạnh vào ly.',{t:'Khuấy đều cho sốt cacao tan hết.',min:0.5},'Thêm {180 g} đá viên.',END],
 'Món cho trẻ em và học sinh sinh viên không uống cà phê; làm nhanh với sốt cacao pha sẵn, giá vốn hợp lý.',{});
D('d047','Cacao kem cheese','Matcha & Cacao',['Cao cấp','Trending'],42000,
 [['sot_cacao',50],['sua_tuoi',120],['kem_cheese',50],['da',150],...PK],
 ['Cho {50 ml} sốt cacao tự pha vào ly {1 cái}.','Rót {120 ml} sữa tươi lạnh, khuấy cho tan.','Thêm {150 g} đá viên.',{t:'Phủ {50 g} kem cheese lên mặt ly.',min:0.3},'Rắc một ít bột cacao lên mặt kem.',END],
 'Cacao đậm kết hợp kem cheese béo mặn tạo món signature dành cho người thích vị ngọt; phù hợp nâng giá bán.',{});
D('d048','Socola bạc hà','Matcha & Cacao',['Trending','Giải nhiệt'],38000,
 [['sot_socola',25],['sua_tuoi',150],['siro_bac_ha',15],['bac_ha',2],['da',150],...PK],
 ['Bóp {25 g} sốt socola vào đáy ly {1 cái}.','Thêm {15 ml} siro bạc hà Berino và {150 ml} sữa tươi lạnh, khuấy tan.','Thêm {150 g} đá viên.','Rửa {2 g} lá bạc hà tươi.',{t:'Vỗ nhẹ lá bạc hà cho thơm rồi đặt lên mặt ly.',min:0.2},END],
 'Vị mát lạnh của bạc hà và socola hợp thời tiết nóng, ít quán làm nên dễ tạo điểm khác biệt; nguyên liệu ít, ra ly nhanh.',{});
D('d049','Cacao nóng kem tươi','Matcha & Cacao',['Uống nóng','Cao cấp'],35000,
 [['sot_cacao',40],['sua_tuoi',200],['sua_dac',15],['whipping',20],['ly',1],['nap',1]],
 ['Cho {200 ml} sữa tươi vào ca inox, đun nóng đến 65 °C, không để sôi.','Cho {40 ml} sốt cacao và {15 g} sữa đặc vào ly {1 cái}.','Rót sữa nóng vào ly, khuấy cho sốt tan.',{t:'Khuấy đều bằng thìa bar.',min:0.5},'Phun hoặc đánh bông {20 ml} whipping cream, phủ lên mặt.','Đậy nắp {1 cái}, ghi nhãn "NÓNG" rồi giao khách.'],
 'Món nóng thích hợp mùa mưa lạnh và khách trẻ em, cho phép bán giá cao nhờ kem tươi.',{hot:true});
D('d050','Matcha xoài','Matcha & Cacao',['Trending','Cao cấp'],42000,
 [['matcha_pha_san',60],['sua_tuoi',100],['mut_xoai',30],['xoai',40],['da',150],...PK],
 ['Gọt {40 g} xoài chín, cắt hạt lựu.','Cho xoài và {30 g} mứt xoài Berino vào đáy ly {1 cái}, dằm nhẹ.','Rót {100 ml} sữa tươi lạnh vào ly.','Thêm {150 g} đá viên và đánh lại {60 ml} matcha pha sẵn.',{t:'Rót chậm matcha lên trên.',min:0.3},END],
 'Matcha xoài mới lạ, ly nhiều lớp vàng, trắng và xanh nổi bật; xoài mùa hè rẻ, giá bán cao nên biên lãi tốt.',{});
})();
