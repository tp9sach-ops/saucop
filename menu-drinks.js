/* SauCop — 100 MÓN GỢI Ý (d001–d100). Cần menu-catalog.js nạp trước. "@id" trong bước = lượng của NL đó trong công thức. */
(function(){
const T=window.MENU.T,ICE='Cho {@da g} đá viên vào ly.',STIR={t:'Dùng thìa bar khuấy từ đáy lên cho đều.',min:0.17},LIGHT={t:'Nâng nhẹ từ đáy lên bằng thìa bar, không khuấy mạnh để giữ ga.',min:0.17};
const B=['Bán chạy'],L=['Lãi cao'],GN=['Giải nhiệt'],HL=['Healthy'],CC=['Cao cấp'],DL=['Dễ làm'],TR=['Trending'];
const tag=(...a)=>[].concat(...a);
const PK=[['ly',1],['nap',1],['ong',1]];

/* ===== TRÀ TRÁI CÂY (d001–d010) ===== */
T('d001','Trà đào','Trà trái cây',tag(B,GN,DL),35000,[['cot_tra_lai',220],['dao_ngam',60],['siro_dao',20],['da',150]].concat(PK),
 ['Cắt {@dao_ngam g} đào ngâm thành miếng vừa ăn, cho vào đáy ly.','Rót {@siro_dao ml} siro đào Berino vào ly.',ICE,'Rót {@cot_tra_lai ml} cốt trà lài đã ngọt (lạnh) lên đá.',STIR],
 'Trà đào là món bán chạy nhất ở hầu hết quán trà; nền trà lài Tam Mã sẵn có nên chỉ cần thêm đào ngâm và siro Berino.');
T('d002','Trà vải','Trà trái cây',tag(B,GN),36000,[['cot_tra_lai',220],['vai_ngam',60],['siro_vai',20],['da',150]].concat(PK),
 ['Cho {@vai_ngam g} vải ngâm (bỏ hạt) vào đáy ly, dằm nhẹ 1–2 lần.','Rót {@siro_vai ml} siro vải Berino vào ly.',ICE,'Rót {@cot_tra_lai ml} cốt trà lài đã ngọt (lạnh).',STIR],
 'Vải kết hợp hương lài rất hợp khẩu vị khách nữ; vải ngâm lon giữ giá ổn định quanh năm.');
T('d003','Trà dâu tây','Trà trái cây',tag(TR,CC),38000,[['cot_tra_lai',200],['dau_tay',30],['siro_dau',20],['da',150]].concat(PK),
 ['Rửa {@dau_tay g} dâu tây, bỏ cuống, cắt đôi cho vào ly.','Rót {@siro_dau ml} siro dâu Berino, dằm nhẹ cho dâu ra nước hồng.',ICE,'Rót {@cot_tra_lai ml} cốt trà lài đã ngọt (lạnh).',STIR],
 'Màu hồng dễ chụp ảnh, có dâu tươi nên khách thấy đáng giá; siro Berino giữ vị đồng đều khi dâu trái mùa.');
T('d004','Trà chanh dây','Trà trái cây',tag(B,GN),36000,[['cot_tra_lai',220],['chanh_day',40],['siro_chanh_day',20],['da',150]].concat(PK),
 ['Bổ đôi {@chanh_day g} chanh dây, nạo ruột và hạt vào ly.','Rót {@siro_chanh_day ml} siro chanh dây Berino.',ICE,'Rót {@cot_tra_lai ml} cốt trà lài đã ngọt (lạnh).',STIR],
 'Chua thơm, ít ngọt gắt; chanh dây giá mềm nên biên lợi nhuận tốt.');
T('d005','Trà xoài','Trà trái cây',tag(GN,B),38000,[['cot_tra_lai',220],['xoai',70],['siro_xoai',20],['da',150]].concat(PK),
 ['Gọt vỏ, cắt {@xoai g} xoài chín thành hạt lựu cho vào ly.','Rót {@siro_xoai ml} siro xoài Berino.',ICE,'Rót {@cot_tra_lai ml} cốt trà lài đã ngọt (lạnh).',STIR],
 'Xoài ngọt thơm hợp mùa nóng, có miếng xoài thật nên cảm giác đáng tiền.');
T('d006','Trà việt quất','Trà trái cây',tag(CC,TR),40000,[['cot_tra_lai',200],['mut_viet_quat',40],['chanh',15],['da',150]].concat(PK),
 ['Cho {@mut_viet_quat g} mứt việt quất Berino vào đáy ly.','Vắt {@chanh g} chanh vào ly, khuấy cho mứt tan.',ICE,'Rót {@cot_tra_lai ml} cốt trà lài đã ngọt (lạnh).',STIR],
 'Màu tím sâu, vị chua nhẹ; hợp học sinh – sinh viên và bán được giá cao hơn trà thường.');
T('d007','Trà thơm','Trà trái cây',tag(L,GN,DL),32000,[['cot_tra_lai',220],['mut_thom',30],['thom',50],['da',150]].concat(PK),
 ['Cắt {@thom g} thơm chín thành miếng nhỏ cho vào ly.','Cho {@mut_thom g} mứt thơm Berino vào ly.',ICE,'Rót {@cot_tra_lai ml} cốt trà lài đã ngọt (lạnh).',STIR],
 'Thơm là trái cây rẻ nhất trong năm, vị chua ngọt dễ uống nên lãi cao.');
T('d008','Trà ổi hồng','Trà trái cây',tag(TR,HL),36000,[['cot_tra_lai',220],['oi_hong',70],['siro_oi_hong',20],['da',150]].concat(PK),
 ['Cắt {@oi_hong g} ổi hồng thành miếng nhỏ, bỏ bớt hạt cứng, cho vào ly.','Rót {@siro_oi_hong ml} siro ổi hồng Berino, dằm nhẹ.',ICE,'Rót {@cot_tra_lai ml} cốt trà lài đã ngọt (lạnh).',STIR],
 'Ổi hồng đang là hương vị được ưa chuộng, màu đẹp, nguyên liệu rẻ.');
T('d009','Trà cam','Trà trái cây',tag(HL,GN,DL),35000,[['cot_tra_den',220],['cam',80],['siro_cam',20],['siro_duong',10],['da',150]].concat(PK),
 ['Vắt {@cam g} cam lấy nước, lọc hạt, cho vào ly.','Rót {@siro_cam ml} siro cam Berino và {@siro_duong ml} siro đường.',ICE,'Rót {@cot_tra_den ml} cốt trà đen Hoàng Gia (lạnh).',STIR],
 'Trà đen đậm đi cùng cam tươi cho vị chua chát cân bằng, giàu vitamin C nên khách dễ chọn.');
T('d010','Trà kiwi','Trà trái cây',tag(TR,GN),38000,[['cot_tra_lai',200],['mut_kiwi',40],['siro_kiwi',15],['da',150]].concat(PK),
 ['Cho {@mut_kiwi g} mứt kiwi Berino vào đáy ly.','Rót {@siro_kiwi ml} siro kiwi Berino.',ICE,'Rót {@cot_tra_lai ml} cốt trà lài đã ngọt (lạnh).',STIR],
 'Màu xanh tươi lạ mắt, mứt có hạt kiwi tạo cảm giác như trái cây thật mà không cần mua kiwi tươi đắt tiền.');

/* ===== TRÀ SỮA (d011–d020) ===== */
T('d011','Trà sữa truyền thống','Trà sữa',tag(B,DL),28000,[['cot_tra_den',180],['sua_beo_pha_san',80],['siro_duong',20],['da',120]].concat(PK),
 ['Cho {@da g} đá viên vào ly.','Rót {@siro_duong ml} siro đường và {@cot_tra_den ml} cốt trà đen Hoàng Gia (lạnh).','Rót {@sua_beo_pha_san ml} hỗn hợp sữa béo pha sẵn vào ly.',{t:'Đổ qua lại với bình lắc 10 giây cho sữa hòa đều trà.',min:0.17}],
 'Món nền tảng của mọi quán trà sữa, nguyên liệu rẻ, ổn định vị; dùng sữa béo pha sẵn nên ly nào cũng như ly nào.');
T('d012','Trà sữa trân châu đường đen','Trà sữa',tag(B,TR),38000,[['cot_tra_den',180],['sua_beo_pha_san',80],['tran_chau_nau',60],['sot_duong_den',20],['da',100]].concat(PK),
 ['Cho {@tran_chau_nau g} trân châu đen đã nấu vào đáy ly.','Rưới {@sot_duong_den ml} sốt đường đen quanh thành ly, xoay ly cho sốt chảy thành vệt.',ICE,'Rót {@cot_tra_den ml} cốt trà đen và {@sua_beo_pha_san ml} sữa béo pha sẵn, khuấy nhẹ.'],
 'Combo trân châu đường đen luôn nằm trong top bán chạy, khách sẵn lòng trả giá cao hơn trà sữa thường.');
T('d013','Trà sữa ô long','Trà sữa',tag(CC,HL),36000,[['cot_tra_olong',180],['sua_beo_pha_san',80],['siro_duong',15],['da',120]].concat(PK),
 [ICE,'Rót {@siro_duong ml} siro đường và {@cot_tra_olong ml} cốt trà ô long (lạnh).','Rót {@sua_beo_pha_san ml} sữa béo pha sẵn, lắc nhẹ 10 giây.'],
 'Ô long hậu ngọt thanh, ít ngấy, thu hút khách trung niên và dân văn phòng.');
T('d014','Trà sữa Thái đỏ','Trà sữa',tag(B,CC),35000,[['cot_tra_thai',180],['sua_beo_pha_san',80],['da',120]].concat(PK),
 [ICE,'Rót {@cot_tra_thai ml} cốt trà Thái đỏ (lạnh) vào ly.','Rót {@sua_beo_pha_san ml} sữa béo pha sẵn từ từ để tạo lớp màu cam – trắng.'],
 'Màu cam đặc trưng, vị béo thơm; dễ nhận diện trên menu và đồ uống ngoài trời.');
T('d015','Trà sữa matcha','Trà sữa',tag(TR,CC),38000,[['matcha_pha_san',100],['sua_beo_pha_san',100],['siro_duong',20],['da',120]].concat(PK),
 [ICE,'Rót {@siro_duong ml} siro đường và {@sua_beo_pha_san ml} sữa béo pha sẵn.','Khuấy lại {@matcha_pha_san ml} matcha đánh sẵn, rót nhẹ qua mặt thìa lên trên để tạo 2 lớp màu.'],
 'Matcha là xu hướng bền vững; dùng matcha pha sẵn nên làm nhanh, đồng đều vị.');
T('d016','Trà sữa khoai môn','Trà sữa',tag(B,TR),38000,[['cot_tra_den',150],['sua_beo_pha_san',80],['bot_khoai_mon',30],['da',120]].concat(PK),
 ['Hòa {@bot_khoai_mon g} bột khoai môn với ít sữa cho tan, không vón cục.',ICE,'Rót {@cot_tra_den ml} cốt trà đen, {@sua_beo_pha_san ml} sữa béo pha sẵn và bột khoai môn đã hòa, lắc 10 giây.'],
 'Khoai môn béo thơm màu tím nhạt, rất được học sinh – sinh viên ưa chuộng.');
T('d017','Trà sữa pudding','Trà sữa',tag(DL,B),36000,[['cot_tra_den',180],['sua_beo_pha_san',80],['pudding_trung',60],['da',100]].concat(PK),
 ['Cho {@pudding_trung g} pudding trứng (hạt lựu) vào đáy ly.',ICE,'Rót {@cot_tra_den ml} cốt trà đen và {@sua_beo_pha_san ml} sữa béo pha sẵn, khuấy nhẹ.'],
 'Pudding mềm béo tạo cảm giác "ăn chơi"; pudding tự làm giá vốn rất thấp.');
T('d018','Trà sữa thạch dừa','Trà sữa',tag(L,DL),32000,[['cot_tra_den',180],['sua_beo_pha_san',80],['thach_dua',40],['da',120]].concat(PK),
 ['Cho {@thach_dua g} thạch dừa vào đáy ly.',ICE,'Rót {@cot_tra_den ml} cốt trà đen và {@sua_beo_pha_san ml} sữa béo pha sẵn, khuấy nhẹ.'],
 'Thạch dừa giòn dai, giá rẻ, giúp tăng giá bán mà ít tốn vốn.');
T('d019','Trà sữa socola','Trà sữa',tag(B,DL),36000,[['cot_tra_den',150],['sot_cacao',30],['sua_beo_pha_san',80],['da',120]].concat(PK),
 ['Rót {@sot_cacao ml} sốt cacao tự pha vào đáy ly.',ICE,'Rót {@cot_tra_den ml} cốt trà đen và {@sua_beo_pha_san ml} sữa béo pha sẵn, khuấy từ đáy lên.'],
 'Cacao kết hợp trà đen cho vị đậm đà, trẻ em và người lớn đều thích.');
T('d020','Hồng trà sữa nóng','Trà sữa',tag(['Uống nóng'],DL),28000,[['cot_tra_den',150],['sua_beo_pha_san',80],['siro_duong',15],['ly',1],['nap',1]],
 ['Hâm {@cot_tra_den ml} cốt trà đen đến 80 °C bằng vòi hơi hoặc bếp.','Cho {@siro_duong ml} siro đường vào ly, rót cốt trà nóng.','Hâm {@sua_beo_pha_san ml} sữa béo pha sẵn đến 65 °C (không để sôi), rót vào ly, khuấy nhẹ.'],
 'Món nóng cho ngày mưa và buổi sáng, nguyên liệu dùng chung với trà sữa lạnh nên không phát sinh thêm kho.',{hot:true});

/* ===== TRÀ NGUYÊN CHẤT (d021–d030) ===== */
T('d021','Trà lài đá','Trà nguyên chất',tag(L,DL),20000,[['cot_tra_lai',300],['da',150]].concat(PK),
 [ICE,'Rót {@cot_tra_lai ml} cốt trà lài đã ngọt (lạnh) lên đá.',STIR],'Giá vốn thấp nhất menu, dùng làm món combo hoặc tặng kèm; hương lài Tam Mã dễ nhớ.');
T('d022','Trà đen đá','Trà nguyên chất',tag(L,DL),20000,[['cot_tra_den',280],['siro_duong',30],['da',150]].concat(PK),
 [ICE,'Rót {@siro_duong ml} siro đường vào ly.','Rót {@cot_tra_den ml} cốt trà đen Hoàng Gia (lạnh), khuấy cho đều.'],'Trà đen đậm vị, hợp khách thích uống ít ngọt; chỉnh được độ ngọt theo yêu cầu.');
T('d023','Trà ô long đá','Trà nguyên chất',tag(HL,CC),22000,[['cot_tra_olong',280],['siro_duong',25],['da',150]].concat(PK),
 [ICE,'Rót {@siro_duong ml} siro đường vào ly.','Rót {@cot_tra_olong ml} cốt trà ô long (lạnh), khuấy cho đều.'],'Ô long hậu ngọt tự nhiên, giá bán cao hơn trà thường dù giá vốn vẫn thấp.');
T('d024','Trà xanh đá','Trà nguyên chất',tag(HL,L),20000,[['cot_tra_xanh',280],['siro_duong',25],['da',150]].concat(PK),
 [ICE,'Rót {@siro_duong ml} siro đường vào ly.','Rót {@cot_tra_xanh ml} cốt trà xanh (lạnh), khuấy cho đều.'],'Trà xanh thanh mát, hình ảnh tốt cho sức khỏe nên dễ bán cho dân văn phòng.');
T('d025','Trà chanh','Trà nguyên chất',tag(B,GN,L),25000,[['cot_tra_den',220],['chanh',40],['siro_duong',30],['da',150]].concat(PK),
 ['Vắt {@chanh g} chanh vào ly, thêm {@siro_duong ml} siro đường.',ICE,'Rót {@cot_tra_den ml} cốt trà đen (lạnh), khuấy từ đáy lên.'],'Món giải khát kinh điển, chanh rẻ, bán chạy nhất buổi trưa.');
T('d026','Trà tắc','Trà nguyên chất',tag(B,GN,L),25000,[['cot_tra_lai',220],['tac',40],['siro_duong',25],['da',150]].concat(PK),
 ['Vắt {@tac g} tắc (bỏ hạt) vào ly, thêm {@siro_duong ml} siro đường.',ICE,'Rót {@cot_tra_lai ml} cốt trà lài (lạnh), khuấy đều.'],'Tắc thơm đặc trưng, giá vốn thấp, rất hợp thói quen uống của khách Việt.');
T('d027','Trà gừng mật ong nóng','Trà nguyên chất',tag(['Uống nóng'],HL),28000,[['cot_tra_den',220],['siro_gung',30],['mat_ong',15],['ly',1],['nap',1]],
 ['Hâm {@cot_tra_den ml} cốt trà đen đến 85 °C.','Cho {@siro_gung ml} siro gừng và {@mat_ong ml} mật ong vào ly.','Rót trà nóng vào, khuấy cho mật ong tan hoàn toàn.'],'Ấm bụng, hợp ngày mưa và mùa lạnh, tận dụng siro gừng tự làm.',{hot:true});
T('d028','Trà atiso đỏ','Trà nguyên chất',tag(HL,L),20000,[['cot_hibiscus',250],['siro_duong',30],['da',150]].concat(PK),
 [ICE,'Rót {@siro_duong ml} siro đường vào ly.','Rót {@cot_hibiscus ml} cốt atiso đỏ (lạnh), khuấy cho đều.'],'Màu đỏ ruby bắt mắt, vị chua nhẹ, được xem là tốt cho sức khỏe, giá vốn cực thấp.');
T('d029','Trà đậu biếc','Trà nguyên chất',tag(TR,L),25000,[['cot_dau_biec',250],['siro_duong',30],['chanh',10],['da',150]].concat(PK),
 [ICE,'Rót {@siro_duong ml} siro đường vào ly.','Rót {@cot_dau_biec ml} cốt đậu biếc (lạnh) lên đá.',{t:'Vắt {@chanh g} chanh lên mặt, chờ màu đổi từ xanh sang tím.',min:0.25}],'Hiệu ứng đổi màu khi vắt chanh rất dễ gây chú ý trên mạng xã hội.');
T('d030','Trà ô long chanh mật ong','Trà nguyên chất',tag(HL,CC),30000,[['cot_tra_olong',220],['chanh',30],['mat_ong',15],['da',150]].concat(PK),
 ['Vắt {@chanh g} chanh vào ly, thêm {@mat_ong ml} mật ong.',ICE,'Rót {@cot_tra_olong ml} cốt trà ô long (lạnh), khuấy cho mật ong tan.'],'Thanh nhẹ, ít ngọt, hợp khách ăn kiêng và người lớn tuổi.');

/* ===== CÀ PHÊ (d031–d040) ===== */
T('d031','Cà phê đen đá','Cà phê',tag(L,DL),20000,[['cot_ca_phe_phin',90],['siro_duong',20],['da',150]].concat(PK),
 ['Rót {@siro_duong ml} siro đường vào ly.','Rót {@cot_ca_phe_phin ml} cốt cà phê phin, khuấy tan.',ICE],'Món cơ bản của quán cà phê Việt, giá vốn rất thấp, khách quen gọi mỗi ngày.');
T('d032','Cà phê sữa đá','Cà phê',tag(B,DL),22000,[['cot_ca_phe_phin',90],['sua_dac',30],['da',150]].concat(PK),
 ['Cho {@sua_dac g} sữa đặc vào ly.','Rót {@cot_ca_phe_phin ml} cốt cà phê phin, khuấy cho sữa đặc tan.',ICE],'Linh hồn của menu cà phê Việt, bán chạy nhất buổi sáng; công thức đơn giản, ổn định.');
T('d033','Bạc xỉu','Cà phê',tag(B,DL),25000,[['cot_ca_phe_phin',50],['sua_dac',40],['sua_tuoi',100],['da',150]].concat(PK),
 ['Cho {@sua_dac g} sữa đặc vào ly, rót {@sua_tuoi ml} sữa tươi, khuấy tan.',ICE,'Rót nhẹ {@cot_ca_phe_phin ml} cốt cà phê phin lên mặt để tạo lớp màu.'],'Ít cà phê, nhiều sữa nên dễ uống, tệp khách rộng (học sinh, nữ).');
T('d034','Cà phê nước dừa','Cà phê',tag(TR,CC),32000,[['cot_ca_phe_phin',80],['nuoc_dua',120],['sua_dac',20],['da',150]].concat(PK),
 ['Cho {@sua_dac g} sữa đặc vào ly, rót {@nuoc_dua ml} nước dừa tươi, khuấy tan.',ICE,'Rót nhẹ {@cot_ca_phe_phin ml} cốt cà phê phin lên trên, không khuấy.'],'Kết hợp lạ miệng đang là xu hướng, vị thanh mát hơn cà phê sữa.');
T('d035','Cold brew','Cà phê',tag(CC,HL),26000,[['cot_cold_brew',200],['siro_duong',15],['da',150]].concat(PK),
 [ICE,'Rót {@siro_duong ml} siro đường vào ly.','Rót {@cot_cold_brew ml} cà phê cold brew (lạnh) từ từ lên đá.'],'Vị êm, ít chua đắng; pha sẵn 12 giờ nên lên món rất nhanh vào giờ cao điểm.');
T('d036','Cold brew cam','Cà phê',tag(TR,GN),38000,[['cot_cold_brew',150],['cam',60],['siro_duong',15],['da',150]].concat(PK),
 ['Vắt {@cam g} cam lấy nước, lọc hạt, cho vào ly cùng {@siro_duong ml} siro đường.',ICE,'Rót nhẹ {@cot_cold_brew ml} cold brew lên mặt để tạo 2 lớp màu.'],'Cà phê kết hợp cam là món "sáng tạo" nổi bật, giá bán cao, nguyên liệu dễ mua.');
T('d037','Cà phê caramel','Cà phê',tag(B,CC),35000,[['cot_ca_phe_phin',70],['siro_caramel',20],['sua_tuoi',100],['sua_dac',15],['da',150]].concat(PK),
 ['Rót {@siro_caramel ml} siro caramel Berino và {@sua_dac g} sữa đặc vào ly.','Rót {@sua_tuoi ml} sữa tươi, khuấy tan.',ICE,'Rót nhẹ {@cot_ca_phe_phin ml} cốt cà phê phin lên mặt.'],'Vị ngọt béo dễ uống, mở rộng được tệp khách ít uống cà phê đắng.');
T('d038','Cà phê hạt phỉ','Cà phê',tag(CC),35000,[['cot_ca_phe_phin',70],['siro_hazelnut',20],['sua_tuoi',100],['sua_dac',15],['da',150]].concat(PK),
 ['Rót {@siro_hazelnut ml} siro hạt phỉ Berino và {@sua_dac g} sữa đặc vào ly.','Rót {@sua_tuoi ml} sữa tươi, khuấy tan.',ICE,'Rót nhẹ {@cot_ca_phe_phin ml} cốt cà phê phin lên mặt.'],'Mùi hạt phỉ thơm đặc trưng kiểu cà phê phương Tây, giá bán cao hơn cà phê sữa thường.');
T('d039','Mocha đá','Cà phê',tag(B,CC),35000,[['cot_ca_phe_phin',70],['sot_cacao',30],['sua_tuoi',100],['da',150]].concat(PK),
 ['Rót {@sot_cacao ml} sốt cacao tự pha vào đáy ly.','Rót {@sua_tuoi ml} sữa tươi, khuấy cho đều.',ICE,'Rót nhẹ {@cot_ca_phe_phin ml} cốt cà phê phin lên mặt.'],'Cà phê – socola là cặp được cả khách trẻ và người lớn thích; dùng sốt cacao tự pha giá vốn thấp.');
T('d040','Latte vani đá','Cà phê',tag(TR,CC),35000,[['cot_ca_phe_phin',70],['siro_vani',20],['sua_tuoi',120],['da',150]].concat(PK),
 ['Rót {@siro_vani ml} siro vani Berino và {@sua_tuoi ml} sữa tươi vào ly, khuấy đều.',ICE,'Rót nhẹ {@cot_ca_phe_phin ml} cốt cà phê phin lên mặt.'],'Vị vani thơm nhẹ, ít đắng, hợp khách thích kiểu latte.');

/* ===== MATCHA & CACAO (d041–d050) ===== */
T('d041','Matcha latte đá','Matcha & Cacao',tag(TR,CC),38000,[['matcha_pha_san',80],['sua_tuoi',150],['siro_duong',20],['da',150]].concat(PK),
 ['Rót {@siro_duong ml} siro đường và {@sua_tuoi ml} sữa tươi vào ly, khuấy đều.',ICE,'Khuấy lại {@matcha_pha_san ml} matcha đánh sẵn, rót nhẹ qua mặt thìa lên trên để tạo lớp xanh.'],'Matcha latte luôn nằm trong nhóm món cao cấp bán giá tốt, matcha pha sẵn giúp làm nhanh và đều vị.');
T('d042','Matcha trân châu','Matcha & Cacao',tag(B,TR),42000,[['matcha_pha_san',80],['sua_beo_pha_san',100],['tran_chau_nau',60],['da',120]].concat(PK),
 ['Cho {@tran_chau_nau g} trân châu đen đã nấu vào đáy ly.',ICE,'Rót {@sua_beo_pha_san ml} sữa béo pha sẵn, sau đó rót nhẹ {@matcha_pha_san ml} matcha đánh sẵn lên trên.'],'Trân châu dẻo kết hợp matcha béo thơm là combo được giới trẻ yêu thích.');
T('d043','Matcha dâu','Matcha & Cacao',tag(TR,CC),42000,[['matcha_pha_san',80],['sua_tuoi',130],['mut_dau',40],['da',150]].concat(PK),
 ['Cho {@mut_dau g} mứt dâu Berino vào đáy ly.',ICE,'Rót {@sua_tuoi ml} sữa tươi, rồi rót nhẹ {@matcha_pha_san ml} matcha đánh sẵn lên trên để tạo 3 lớp hồng – trắng – xanh.'],'Ba lớp màu rất đẹp để chụp ảnh, phù hợp đẩy trend trên mạng xã hội.');
T('d044','Matcha kem muối','Matcha & Cacao',tag(CC,TR),45000,[['matcha_pha_san',80],['sua_tuoi',120],['kem_muoi',50],['siro_duong',15],['da',150]].concat(PK),
 ['Rót {@siro_duong ml} siro đường và {@sua_tuoi ml} sữa tươi vào ly.',ICE,'Rót nhẹ {@matcha_pha_san ml} matcha đánh sẵn lên trên.','Múc {@kem_muoi g} kem muối phủ lên mặt.'],'Vị béo mặn của kem muối làm nổi bật matcha, giá bán cao nhất nhóm.');
T('d045','Matcha latte nóng','Matcha & Cacao',tag(['Uống nóng'],CC),38000,[['matcha_pha_san',80],['sua_tuoi',150],['siro_duong',15],['ly',1],['nap',1]],
 ['Cho {@siro_duong ml} siro đường và {@matcha_pha_san ml} matcha đánh sẵn (đã hâm 70 °C) vào ly.','Hấp {@sua_tuoi ml} sữa tươi đến 65 °C bằng vòi hơi, không để sôi.',{t:'Rót sữa vào ly, khuấy nhẹ cho đều.',min:0.17}],'Món nóng cao cấp cho ngày mát, nguyên liệu dùng chung với matcha đá.',{hot:true});
T('d046','Cacao đá','Matcha & Cacao',tag(DL,B),32000,[['sot_cacao',40],['sua_tuoi',160],['sua_dac',15],['da',150]].concat(PK),
 ['Rót {@sot_cacao ml} sốt cacao tự pha, {@sua_dac g} sữa đặc vào ly.','Rót {@sua_tuoi ml} sữa tươi, khuấy tan.',ICE],'Món quen thuộc với trẻ em và học sinh, giá vốn thấp.');
T('d047','Socola nóng','Matcha & Cacao',tag(['Uống nóng'],B),35000,[['sot_cacao',40],['sot_socola',10],['sua_tuoi',200],['ly',1],['nap',1]],
 ['Cho {@sot_cacao ml} sốt cacao và {@sot_socola g} sốt socola vào ly.','Hấp {@sua_tuoi ml} sữa tươi đến 65 °C bằng vòi hơi.',{t:'Rót sữa nóng vào ly, khuấy đều cho tan.',min:0.25}],'Món nóng béo đậm cho ngày mưa, thao tác nhanh.',{hot:true});
T('d048','Cacao bạc hà','Matcha & Cacao',tag(TR,GN),36000,[['sot_cacao',40],['siro_bac_ha',15],['sua_tuoi',160],['da',150]].concat(PK),
 ['Rót {@sot_cacao ml} sốt cacao và {@siro_bac_ha ml} siro bạc hà Berino vào ly.','Rót {@sua_tuoi ml} sữa tươi, khuấy đều.',ICE],'Socola bạc hà mát lạnh, tạo khác biệt so với cacao thường.');
T('d049','Cacao trân châu','Matcha & Cacao',tag(B,TR),38000,[['sot_cacao',40],['sua_tuoi',150],['tran_chau_nau',60],['sot_duong_den',15],['da',100]].concat(PK),
 ['Cho {@tran_chau_nau g} trân châu đen vào đáy ly, rưới {@sot_duong_den ml} sốt đường đen quanh thành ly.',ICE,'Rót {@sot_cacao ml} sốt cacao và {@sua_tuoi ml} sữa tươi, khuấy nhẹ.'],'Trân châu thêm độ dai cho cacao, tăng giá bán rõ rệt.');
T('d050','Cacao caramel kem tươi','Matcha & Cacao',tag(CC,B),38000,[['sot_cacao',40],['siro_caramel',20],['sua_tuoi',150],['whipping',20],['da',150]].concat(PK),
 ['Rót {@sot_cacao ml} sốt cacao và {@siro_caramel ml} siro caramel Berino vào ly.','Rót {@sua_tuoi ml} sữa tươi, khuấy đều.',ICE,'Đánh bông {@whipping ml} whipping cream, phủ lên mặt.'],'Cacao + caramel + kem tươi là món "dessert" bán giá cao cho khách thích ngọt.');

/* ===== SODA & MOJITO (d051–d060) ===== */
T('d051','Soda chanh dây','Soda & Mojito',tag(GN,DL,B),40000,[['siro_chanh_day',30],['chanh_day',40],['soda',250],['da',150]].concat(PK),
 ['Bổ đôi {@chanh_day g} chanh dây, nạo ruột và hạt vào ly.','Rót {@siro_chanh_day ml} siro chanh dây Berino.',{t:'Dùng chày dằm ấn nhẹ cho ruột chanh dây tách nước, không giã nát hạt.',min:0.17},ICE,'Rót từ từ {@soda ml} soda lạnh dọc thành ly để giữ ga (soda luôn cho sau cùng).',LIGHT],'Chanh dây là vị chua thơm được khách trẻ ưa chuộng, siro Berino có sẵn nên pha chưa tới 1 phút.');
T('d052','Mojito truyền thống','Soda & Mojito',tag(GN,B,DL),35000,[['chanh',60],['bac_ha',8],['siro_duong',30],['soda',250],['da',180]].concat(PK),
 ['Rửa {@bac_ha g} lá bạc hà, cắt {@chanh g} chanh (bỏ hạt) thành 6 miếng nhỏ, cho vào ly cùng {@siro_duong ml} siro đường.',{t:'Dằm nhẹ chanh và vỗ bạc hà; ép vừa phải để không ra vị đắng.',min:0.25},ICE,'Rót từ từ {@soda ml} soda lạnh dọc thành ly.',LIGHT],'Món kinh điển, nguyên liệu rẻ và dễ mua ở chợ; lãi ổn, khách quen mặt hàng.');
T('d053','Mojito dâu tây','Soda & Mojito',tag(GN,TR,CC),45000,[['dau_tay',20],['siro_dau',20],['chanh',40],['bac_ha',8],['soda',220],['da',170]].concat(PK),
 ['Rửa {@dau_tay g} dâu tây (bỏ cuống, cắt đôi), {@bac_ha g} bạc hà, cắt {@chanh g} chanh; cho vào ly cùng {@siro_dau ml} siro dâu.',{t:'Dằm nhẹ cho dâu ra nước hồng, chanh ra tinh dầu vừa đủ.',min:0.25},ICE,'Rót từ từ {@soda ml} soda lạnh dọc thành ly.',LIGHT],'Màu hồng đẹp, hợp chụp ảnh; dâu tươi + siro Berino giữ giá vốn thấp nhưng nhìn cao cấp.');
T('d054','Mojito đào','Soda & Mojito',tag(GN,B),46000,[['dao_ngam',60],['siro_dao',25],['chanh',40],['bac_ha',8],['soda',230],['da',170]].concat(PK),
 ['Cắt {@dao_ngam g} đào ngâm thành hạt lựu; cắt {@chanh g} chanh, rửa {@bac_ha g} bạc hà; cho vào ly cùng {@siro_dao ml} siro đào.',{t:'Dằm nhẹ cho chanh và bạc hà ra mùi thơm.',min:0.25},ICE,'Rót từ từ {@soda ml} soda lạnh dọc thành ly.',LIGHT],'Đào là hương vị quen thuộc nhất với khách Việt; miếng đào thật nên cảm giác đáng tiền.');
T('d055','Soda việt quất','Soda & Mojito',tag(GN,TR,CC),43000,[['siro_viet_quat',25],['mut_viet_quat',25],['chanh',25],['soda',250],['da',150]].concat(PK),
 ['Cho {@mut_viet_quat g} mứt việt quất vào đáy ly, vắt {@chanh g} chanh và rót {@siro_viet_quat ml} siro việt quất.',{t:'Khuấy cho mứt tan thành hỗn hợp tím đậm.',min:0.25},ICE,'Rót từ từ {@soda ml} soda lạnh dọc thành ly.',LIGHT],'Màu tím sâu bắt mắt, vị chua ngọt hợp khách nữ và học sinh – sinh viên.');
T('d056','Soda hibiscus chanh','Soda & Mojito',tag(GN,HL,L),35000,[['cot_hibiscus',100],['siro_duong',30],['chanh',25],['soda',250],['da',150]].concat(PK),
 ['Vắt {@chanh g} chanh vào ly, thêm {@siro_duong ml} siro đường.',ICE,'Rót {@cot_hibiscus ml} cốt atiso đỏ lên đá, màu đỏ ruby sẽ loang dần.','Rót từ từ {@soda ml} soda lạnh lên trên.',LIGHT],'Cốt atiso rất rẻ nên lãi cao, màu đẹp, hình ảnh tốt cho sức khỏe.');
T('d057','Soda dưa hấu bạc hà','Soda & Mojito',tag(GN,HL,DL),39000,[['dua_hau',100],['siro_dua_hau',25],['bac_ha',5],['chanh',15],['soda',230],['da',150]].concat(PK),
 ['Cắt {@dua_hau g} dưa hấu bỏ hạt, rửa {@bac_ha g} bạc hà, vắt {@chanh g} chanh; cho vào ly cùng {@siro_dua_hau ml} siro dưa hấu.',{t:'Dằm cho dưa hấu ra nước, vỗ nhẹ bạc hà.',min:0.25},ICE,'Rót từ từ {@soda ml} soda lạnh dọc thành ly.',LIGHT],'Dưa hấu rẻ và rất hợp mùa nóng; bạc hà làm vị mát sâu hơn.');
T('d058','Soda kiwi chanh','Soda & Mojito',tag(GN,TR),43000,[['siro_kiwi',25],['mut_kiwi',30],['chanh',20],['soda',250],['da',150]].concat(PK),
 ['Cho {@mut_kiwi g} mứt kiwi vào đáy ly, vắt {@chanh g} chanh và rót {@siro_kiwi ml} siro kiwi.',{t:'Khuấy cho mứt tan trong nước chanh và siro.',min:0.25},ICE,'Rót từ từ {@soda ml} soda lạnh dọc thành ly.',LIGHT],'Màu xanh lá tươi mát, mứt kiwi có hạt như quả thật.');
T('d059','Soda cam mật ong','Soda & Mojito',tag(GN,HL),40000,[['cam',70],['mat_ong',15],['chanh',10],['soda',250],['da',150]].concat(PK),
 ['Vắt {@cam g} cam lấy nước, lọc hạt; vắt {@chanh g} chanh; cho vào ly cùng {@mat_ong ml} mật ong.',{t:'Khuấy cho mật ong tan hoàn toàn trước khi thêm đá.',min:0.25},ICE,'Rót từ từ {@soda ml} soda lạnh dọc thành ly.',LIGHT],'Cam và mật ong là cặp quen thuộc, vị thanh, ít ngọt gắt.');
T('d060','Soda đậu biếc chanh','Soda & Mojito',tag(TR,GN,L),35000,[['cot_dau_biec',100],['siro_duong',25],['chanh',30],['soda',250],['da',150]].concat(PK),
 ['Vắt {@chanh g} chanh vào ly, thêm {@siro_duong ml} siro đường, khuấy đều.',ICE,'Rót từ từ {@soda ml} soda lạnh lên đá, dừng khi cách miệng ly khoảng 2 cm.','Rót thật chậm {@cot_dau_biec ml} cốt đậu biếc qua mặt thìa để tạo lớp xanh tím nổi lên trên.',{t:'Chờ cho màu chuyển dần: phần gặp chanh đổi sang hồng tím. Không khuấy.',min:0.25}],'Hiệu ứng đổi màu dễ gây chú ý trên mạng xã hội; cốt đậu biếc cực rẻ nên biên lợi nhuận cao.');

/* ===== SỮA CHUA & SMOOTHIE (d061–d070) ===== */
const BL=(l)=>['Cho vào cối theo thứ tự lỏng đến đặc: '+l+'.','Thêm {@da g} đá viên lên trên cùng.'];
T('d061','Sữa chua dâu','Sữa chua & Smoothie',tag(B,GN,DL),42000,[['sua_chua',150],['mut_dau',35],['sua_tuoi',50],['da',150]].concat(PK),
 BL('{@sua_tuoi ml} sữa tươi, {@sua_chua g} sữa chua, {@mut_dau g} mứt dâu Berino').concat([{t:'Xay tốc độ thấp 5 giây rồi cao 20 giây đến khi mịn.',min:0.5},'Rót ra ly.']),'Chua ngọt béo nhẹ, dễ bán cho học sinh và khách nữ; làm rất nhanh.');
T('d062','Sữa chua xoài','Sữa chua & Smoothie',tag(B,GN),45000,[['sua_chua',150],['xoai',80],['siro_xoai',15],['sua_tuoi',50],['da',150]].concat(PK),
 ['Gọt vỏ, cắt miếng {@xoai g} xoài chín.'].concat(BL('{@sua_tuoi ml} sữa tươi, {@sua_chua g} sữa chua, xoài đã cắt, {@siro_xoai ml} siro xoài Berino'),[{t:'Xay tốc độ thấp 5 giây rồi cao 20 giây đến khi mịn, màu vàng đều.',min:0.5},'Rót ra ly.']),'Xoài + sữa chua là cặp rất được ưa chuộng; mùa xoài giá thấp, biên lợi nhuận tốt.');
T('d063','Sữa chua trân châu đường đen','Sữa chua & Smoothie',tag(TR,B),42000,[['sua_chua',150],['sua_tuoi',80],['tran_chau_nau',60],['sot_duong_den',25],['da',100]].concat(PK),
 ['Cho {@tran_chau_nau g} trân châu đen đã nấu vào đáy ly.','Rưới {@sot_duong_den ml} sốt đường đen quanh thành ly.',ICE,'Đánh {@sua_chua g} sữa chua với {@sua_tuoi ml} sữa tươi đến khi mịn, rót vào ly.',{t:'Khuấy nhẹ cho thấm sốt.',min:0.1}],'Vị chua nhẹ giúp bớt ngọt ngấy của trân châu đường đen, tạo món khác biệt.');
T('d064','Smoothie bơ','Sữa chua & Smoothie',tag(HL,B,L),38000,[['bo',100],['sua_dac',30],['sua_tuoi',100],['da',120]].concat(PK),
 ['Bổ bơ chín, lấy {@bo g} thịt bơ (bỏ hạt và vỏ), cắt miếng.'].concat(BL('{@sua_tuoi ml} sữa tươi, {@sua_dac g} sữa đặc, thịt bơ'),[{t:'Xay tốc độ thấp 5 giây rồi cao 30 giây đến khi sánh mịn như kem.',min:0.5},'Rót ra ly.']),'Sinh tố bơ béo thơm, khách ăn kiêng cũng chọn; cần chọn bơ chín đều.');
T('d065','Smoothie chuối sữa chua mật ong','Sữa chua & Smoothie',tag(HL,DL),38000,[['chuoi',100],['sua_chua',100],['sua_tuoi',100],['mat_ong',10],['da',100]].concat(PK),
 ['Bóc {@chuoi g} chuối chín, cắt khúc nhỏ.'].concat(BL('{@sua_tuoi ml} sữa tươi, {@sua_chua g} sữa chua, {@mat_ong ml} mật ong, chuối'),[{t:'Xay tốc độ thấp 5 giây rồi cao 25 giây đến khi mịn.',min:0.5},'Rót ra ly.']),'Chuối rẻ quanh năm, giàu năng lượng, hợp khách ăn sáng và tập thể thao.');
T('d066','Smoothie xoài thơm','Sữa chua & Smoothie',tag(GN,HL,TR),40000,[['xoai',100],['thom',60],['sua_chua',80],['nuoc_dua',100],['da',120]].concat(PK),
 ['Gọt, cắt {@xoai g} xoài chín và {@thom g} thơm.'].concat(BL('{@nuoc_dua ml} nước dừa tươi, {@sua_chua g} sữa chua, thơm, xoài'),[{t:'Xay tốc độ thấp 5 giây rồi cao 30 giây đến khi mịn.',min:0.5},'Rót ra ly.']),'Vị nhiệt đới chua ngọt mát, nước dừa tạo điểm khác biệt.');
T('d067','Smoothie dâu chuối','Sữa chua & Smoothie',tag(B,TR),46000,[['dau_tay',20],['mut_dau',40],['chuoi',80],['sua_chua',80],['sua_tuoi',60],['da',120]].concat(PK),
 ['Rửa {@dau_tay g} dâu tây, bóc {@chuoi g} chuối, cắt khúc.'].concat(BL('{@sua_tuoi ml} sữa tươi, {@sua_chua g} sữa chua, {@mut_dau g} mứt dâu Berino, chuối, dâu'),[{t:'Xay tốc độ thấp 5 giây rồi cao 30 giây đến khi mịn.',min:0.5},'Rót ra ly.']),'Dâu chuối là hương vị kinh điển, trẻ em và người lớn đều thích.');
T('d068','Smoothie việt quất sữa chua','Sữa chua & Smoothie',tag(HL,CC,TR),46000,[['mut_viet_quat',50],['sua_chua',100],['sua_tuoi',80],['chuoi',40],['da',120]].concat(PK),
 ['Bóc {@chuoi g} chuối, cắt khúc nhỏ.'].concat(BL('{@sua_tuoi ml} sữa tươi, {@sua_chua g} sữa chua, {@mut_viet_quat g} mứt việt quất Berino, chuối'),[{t:'Xay tốc độ thấp 5 giây rồi cao 30 giây đến khi tím mịn.',min:0.5},'Rót ra ly.']),'Việt quất gắn hình ảnh tốt cho sức khỏe, bán giá cao hơn mặt bằng.');
T('d069','Smoothie ổi hồng sữa chua','Sữa chua & Smoothie',tag(HL,L,GN),36000,[['oi_hong',120],['siro_oi_hong',20],['sua_chua',80],['nuoc',50],['da',120]].concat(PK),
 ['Rửa {@oi_hong g} ổi hồng, bỏ hạt nhiều, cắt miếng nhỏ.'].concat(BL('{@nuoc ml} nước lọc, {@sua_chua g} sữa chua, {@siro_oi_hong ml} siro ổi hồng Berino, ổi'),[{t:'Xay tốc độ cao 30 giây đến khi mịn.',min:0.5},'Lọc qua rây nếu còn nhiều hạt, rót ra ly.']),'Ổi hồng màu đẹp vị thơm, giá rẻ nên lãi cao.');
T('d070','Sữa chua chanh dây','Sữa chua & Smoothie',tag(GN,B),38000,[['sua_chua',120],['chanh_day',50],['siro_chanh_day',20],['nuoc',50],['da',120]].concat(PK),
 ['Bổ đôi {@chanh_day g} chanh dây, nạo ruột và hạt vào ly (giữ lại một ít để trang trí).'].concat(BL('{@nuoc ml} nước lọc, {@sua_chua g} sữa chua, {@siro_chanh_day ml} siro chanh dây Berino'),[{t:'Xay tốc độ thấp 15 giây (không xay lâu để hạt không vỡ nát).',min:0.25},'Rót vào ly cùng phần chanh dây, khuấy nhẹ.']),'Chanh dây + sữa chua không ngấy, chạy đều buổi trưa và chiều.');

/* ===== ĐÁ XAY (d071–d080) ===== */
const BX=(l)=>['Cho vào cối theo thứ tự lỏng đến đặc: '+l+'.','Thêm {@da g} đá viên lên trên.',{t:'Xay tốc độ thấp 5 giây rồi cao 25 giây đến khi mịn, không còn hạt đá.',min:0.5},'Rót vào ly, chừa 2 cm miệng ly.'];
T('d071','Cà phê đá xay','Đá xay',tag(B,DL),35000,[['cot_ca_phe_phin',80],['sua_beo_pha_san',100],['siro_caramel',20],['da',220],['whipping',20]].concat(PK),
 BX('{@cot_ca_phe_phin ml} cốt cà phê phin, {@sua_beo_pha_san ml} sữa béo pha sẵn, {@siro_caramel ml} siro caramel Berino').concat(['Phủ {@whipping ml} whipping cream đã đánh bông lên mặt.']),'Món chủ lực mùa nóng, giá vốn thấp, vị đồng nhất nhờ cà phê phin đậm của quán.');
T('d072','Matcha đá xay','Đá xay',tag(TR,CC),42000,[['matcha_pha_san',100],['sua_beo_pha_san',100],['siro_duong',20],['da',220],['whipping',20]].concat(PK),
 BX('{@matcha_pha_san ml} matcha đánh sẵn (khuấy lại cho đều), {@sua_beo_pha_san ml} sữa béo pha sẵn, {@siro_duong ml} siro đường').concat(['Phủ {@whipping ml} whipping cream đã đánh bông lên mặt.']),'Matcha là xu hướng bền vững, bán giá cao hơn món thường.');
T('d073','Socola đá xay','Đá xay',tag(B,DL),40000,[['sot_cacao',50],['sot_socola',15],['sua_tuoi',100],['sua_dac',20],['da',220],['whipping',20]].concat(PK),
 ['Rưới {@sot_socola g} sốt socola quanh thành ly để trang trí.'].concat(BX('{@sua_tuoi ml} sữa tươi, {@sua_dac g} sữa đặc, {@sot_cacao ml} sốt cacao tự pha'),['Phủ {@whipping ml} whipping cream đã đánh bông lên mặt.']),'Trẻ em và người lớn đều thích, nguyên liệu đơn giản.');
T('d074','Dâu đá xay','Đá xay',tag(GN,B),42000,[['mut_dau',50],['dau_tay',30],['sua_tuoi',80],['siro_duong',20],['da',220]].concat(PK),
 ['Rửa {@dau_tay g} dâu tây, bỏ cuống, cắt đôi.'].concat(BX('{@sua_tuoi ml} sữa tươi, {@siro_duong ml} siro đường, {@mut_dau g} mứt dâu Berino, dâu tây')),'Màu hồng ngọt dịu, hợp khách nữ và nhóm trẻ.');
T('d075','Xoài đá xay','Đá xay',tag(GN,L),35000,[['xoai',120],['siro_xoai',20],['sua_dac',15],['nuoc',50],['da',220]].concat(PK),
 ['Gọt vỏ và cắt {@xoai g} xoài chín.'].concat(BX('{@nuoc ml} nước lọc, {@sua_dac g} sữa đặc, {@siro_xoai ml} siro xoài Berino, xoài')),'Vị ngọt thơm quen thuộc, mùa xoài giá thấp nên lãi cao.');
T('d076','Caramel macchiato đá xay','Đá xay',tag(CC,TR),42000,[['cot_ca_phe_phin',50],['siro_caramel',30],['sua_tuoi',100],['sua_dac',15],['da',220],['whipping',25]].concat(PK),
 BX('{@sua_tuoi ml} sữa tươi, {@sua_dac g} sữa đặc, {@cot_ca_phe_phin ml} cốt cà phê phin, {@siro_caramel ml} siro caramel Berino').concat(['Phủ {@whipping ml} whipping cream đã đánh bông, rưới thêm chút siro caramel.']),'Vị caramel béo ngọt dễ uống hơn cà phê thường, mở rộng tệp khách ít uống cà phê.');
T('d077','Chanh dây đá xay','Đá xay',tag(GN,L,DL),32000,[['chanh_day',50],['siro_chanh_day',30],['mut_chanh_day',20],['nuoc',60],['da',230]].concat(PK),
 ['Bổ đôi {@chanh_day g} chanh dây, nạo ruột và hạt vào cối.','Cho vào cối: {@nuoc ml} nước lọc, {@siro_chanh_day ml} siro chanh dây, {@mut_chanh_day g} mứt chanh dây.','Thêm {@da g} đá viên lên trên.',{t:'Xay tốc độ thấp 15 giây (để hạt không vỡ nhiều), rồi cao 10 giây.',min:0.5},'Rót vào ly, chừa 2 cm miệng ly.'],'Chua ngọt thơm, giá vốn rất thấp nên lãi cao.');
T('d078','Việt quất đá xay','Đá xay',tag(CC,TR),42000,[['mut_viet_quat',50],['siro_viet_quat',20],['sua_chua',60],['sua_tuoi',50],['da',220]].concat(PK),
 BX('{@sua_tuoi ml} sữa tươi, {@sua_chua g} sữa chua, {@siro_viet_quat ml} siro việt quất, {@mut_viet_quat g} mứt việt quất'),'Màu tím đẹp, chua nhẹ nhờ sữa chua; hợp khách thích món "healthy".');
T('d079','Khoai môn đá xay','Đá xay',tag(TR,B),40000,[['bot_khoai_mon',30],['sua_beo_pha_san',100],['siro_vani',15],['da',220],['whipping',20]].concat(PK),
 ['Hòa {@bot_khoai_mon g} bột khoai môn với chút sữa để không vón cục.'].concat(BX('{@sua_beo_pha_san ml} sữa béo pha sẵn, {@siro_vani ml} siro vani Berino, bột khoai môn đã hòa'),['Phủ {@whipping ml} whipping cream đã đánh bông lên mặt.']),'Khoai môn béo thơm rất được ưa chuộng ở nhóm trà sữa và đá xay.');
T('d080','Kiwi đá xay','Đá xay',tag(GN,TR),33000,[['mut_kiwi',50],['siro_kiwi',25],['chanh',10],['nuoc',80],['da',230]].concat(PK),
 ['Vắt {@chanh g} chanh lấy nước.'].concat(BX('{@nuoc ml} nước lọc, nước chanh, {@siro_kiwi ml} siro kiwi, {@mut_kiwi g} mứt kiwi')),'Màu xanh lạ mắt, dùng mứt Berino nên không cần mua kiwi tươi đắt.');

/* ===== NƯỚC ÉP & DETOX (d081–d090) ===== */
T('d081','Nước ép cam','Nước ép & Detox',tag(HL,B),38000,[['cam',300],['nuoc',60],['siro_duong',15],['da',100]].concat(PK),
 ['Cắt đôi {@cam g} cam, bỏ hạt.',{t:'Vắt bằng máy vắt hoặc ép tay lấy nước cốt, tránh ép tới phần vỏ trắng gây đắng.',min:1},'Lọc nước cam qua rây, cho vào ly cùng {@nuoc ml} nước lọc và {@siro_duong ml} siro đường, khuấy đều.',ICE],'Dễ hiểu, mọi lứa tuổi đều gọi; cần chọn cam ngọt đều và vắt mỗi ly mới.');
T('d082','Nước ép dưa hấu','Nước ép & Detox',tag(GN,L,DL),28000,[['dua_hau',350],['chanh',20],['siro_duong',10],['da',150]].concat(PK),
 ['Cắt {@dua_hau g} dưa hấu bỏ vỏ và hạt, vắt {@chanh g} chanh.','Cho dưa hấu, nước chanh và {@siro_duong ml} siro đường vào cối.',{t:'Xay tốc độ cao 20 giây đến khi nhuyễn, lọc qua rây nếu thích nước trong.',min:0.5},ICE,'Rót nước ép vào ly.'],'Dưa hấu rất rẻ, lãi cao, bán chạy mùa hè.');
T('d083','Nước ép ổi hồng','Nước ép & Detox',tag(HL,TR,L),32000,[['oi_hong',200],['nuoc',100],['siro_duong',20],['chanh',10],['da',120]].concat(PK),
 ['Rửa {@oi_hong g} ổi hồng, cắt miếng, bỏ bớt hạt cứng; vắt {@chanh g} chanh.','Cho vào cối: {@nuoc ml} nước lọc, {@siro_duong ml} siro đường, nước chanh, ổi.',{t:'Xay tốc độ cao 30 giây, lọc qua rây để bỏ hạt.',min:0.5},ICE,'Rót nước ép vào ly.'],'Màu đẹp, vị thơm nhẹ, nguyên liệu rẻ nên lãi tốt.');
T('d084','Nước ép thơm gừng','Nước ép & Detox',tag(HL,L),28000,[['thom',250],['siro_gung',20],['nuoc',100],['chanh',10],['da',120]].concat(PK),
 ['Gọt vỏ, bỏ mắt, cắt {@thom g} thơm; vắt {@chanh g} chanh.','Cho vào cối: {@nuoc ml} nước lọc, {@siro_gung ml} siro gừng, nước chanh, thơm.',{t:'Xay tốc độ cao 30 giây rồi lọc qua rây.',min:0.5},ICE,'Rót nước ép vào ly, khuấy nhẹ.'],'Thơm rất rẻ, gừng tạo vị ấm và hỗ trợ tiêu hóa.');
T('d085','Tắc mật ong','Nước ép & Detox',tag(HL,GN,DL),30000,[['tac',80],['mat_ong',30],['nuoc',200],['da',150]].concat(PK),
 ['Rửa {@tac g} tắc (khoảng 8–10 trái), cắt đôi, vắt vào ly, bỏ hạt.','Cho {@mat_ong ml} mật ong vào ly.',{t:'Rót {@nuoc ml} nước lọc, khuấy cho mật ong tan đều.',min:0.5},ICE],'Món truyền thống dễ uống; mật ong đắt nên cần định lượng chính xác để giữ biên lợi nhuận.');
T('d086','Nước dừa thạch dừa','Nước ép & Detox',tag(HL,GN),38000,[['nuoc_dua',350],['thach_dua',30],['da',100]].concat(PK),
 ['Cho {@thach_dua g} thạch dừa vào đáy ly.',ICE,'Rót nhẹ {@nuoc_dua ml} nước dừa tươi (giữ lạnh 4 °C) vào ly.',{t:'Khuấy nhẹ để thạch phân bố đều.',min:0.17}],'Thức uống thiên nhiên quen thuộc, thạch dừa tăng cảm giác đáng tiền.');
T('d087','Detox nha đam chanh mật ong','Nước ép & Detox',tag(HL,GN,L),30000,[['nha_dam',60],['chanh',30],['mat_ong',15],['nuoc',250],['da',150]].concat(PK),
 ['Cho {@nha_dam g} nha đam ngâm (đã ráo) vào ly.','Vắt {@chanh g} chanh vào ly, thêm {@mat_ong ml} mật ong.',{t:'Rót {@nuoc ml} nước lọc, khuấy kỹ cho mật ong tan.',min:0.25},ICE],'Thanh mát, hợp khách ưa đồ uống lành mạnh; giá vốn thấp, làm nhanh.');
T('d088','Nước ép cam chanh dây','Nước ép & Detox',tag(HL,TR),38000,[['cam',200],['chanh_day',40],['mat_ong',10],['nuoc',80],['da',130]].concat(PK),
 ['Vắt {@cam g} cam lấy nước, lọc hạt; nạo {@chanh_day g} chanh dây vào ly.','Cho nước cam, {@mat_ong ml} mật ong và {@nuoc ml} nước lọc vào ly.',{t:'Khuấy đều cho mật ong tan và hòa lẫn ruột chanh dây.',min:0.25},ICE],'Chua thơm nhiều tầng hơn cam thường, giá bán cao hơn mà công thức đơn giản.');
T('d089','Nước ép thơm dưa hấu','Nước ép & Detox',tag(GN,HL,L),30000,[['thom',150],['dua_hau',200],['chanh',15],['da',120]].concat(PK),
 ['Gọt vỏ, bỏ mắt, cắt {@thom g} thơm; cắt {@dua_hau g} dưa hấu bỏ hạt; vắt {@chanh g} chanh.','Cho vào cối: nước chanh, dưa hấu, thơm.',{t:'Xay tốc độ cao 25 giây rồi lọc qua rây.',min:0.5},ICE,'Rót nước ép vào ly.'],'Hai nguyên liệu rẻ nhất mùa hè kết hợp thành vị mới, biên lợi nhuận rất tốt.');
T('d090','Detox hibiscus nha đam','Nước ép & Detox',tag(HL,TR,L),30000,[['cot_hibiscus',200],['nha_dam',50],['mat_ong',15],['chanh',20],['da',130]].concat(PK),
 ['Cho {@nha_dam g} nha đam ngâm (đã ráo) vào đáy ly.','Vắt {@chanh g} chanh vào ly, thêm {@mat_ong ml} mật ong.','Rót {@cot_hibiscus ml} cốt atiso đỏ vào ly.',{t:'Khuấy kỹ cho mật ong tan.',min:0.25},ICE],'Màu đỏ ruby bắt mắt, vị chua nhẹ; cốt hibiscus rất rẻ nên lãi cao.');

/* ===== ĐẶC BIỆT & CHEESE (d091–d100) ===== */
const FOAM=(k)=>['Rót nhẹ {@'+k+' g} lên mặt theo thành ly để tạo lớp kem dày khoảng 2 cm.',{t:'Để yên cho lớp kem ổn định, không khuấy.',min:0.17}];
T('d091','Trà lài cheese foam','Đặc biệt & Cheese',tag(B,CC,L),38000,[['cot_tra_lai',250],['kem_cheese',50],['da',150]].concat(PK),
 [ICE,'Rót {@cot_tra_lai ml} cốt trà lài đã ngọt (lạnh), chừa 3 cm miệng ly.'].concat(FOAM('kem_cheese')),'Biên lợi nhuận tốt, tạo khác biệt so với trà thường; dùng cốt trà lài Tam Mã sẵn có.');
T('d092','Hồng trà cheese foam','Đặc biệt & Cheese',tag(CC,B),35000,[['cot_tra_den',220],['siro_duong',25],['kem_cheese',50],['da',150]].concat(PK),
 [ICE,'Rót {@siro_duong ml} siro đường và {@cot_tra_den ml} cốt trà đen Hoàng Gia, khuấy nhẹ 5 giây.'].concat(FOAM('kem_cheese')),'Trà đen đậm vị đi với kem cheese béo mặn rất hợp khẩu vị khách.');
T('d093','Trà đào cheese foam','Đặc biệt & Cheese',tag(CC,B,TR),45000,[['cot_tra_lai',200],['dao_ngam',60],['siro_dao',20],['kem_cheese',50],['da',150]].concat(PK),
 ['Cho {@dao_ngam g} đào ngâm (cắt miếng) vào đáy ly, rót {@siro_dao ml} siro đào Berino.',ICE,'Rót {@cot_tra_lai ml} cốt trà lài đã ngọt (lạnh).'].concat(FOAM('kem_cheese')),'Trà đào bán chạy nhất nhiều quán, thêm kem cheese giúp tăng giá bán rõ rệt.');
T('d094','Ô long kem muối','Đặc biệt & Cheese',tag(CC,TR,HL),38000,[['cot_tra_olong',230],['siro_duong',25],['kem_muoi',50],['da',150]].concat(PK),
 [ICE,'Rót {@siro_duong ml} siro đường và {@cot_tra_olong ml} cốt trà ô long, khuấy nhẹ 5 giây.'].concat(FOAM('kem_muoi')),'Ô long hậu ngọt + kem muối béo mặn nhẹ là xu hướng đang được ưa chuộng.');
T('d095','Sữa tươi trân châu đường đen','Đặc biệt & Cheese',tag(B,TR),35000,[['sua_tuoi',200],['tran_chau_nau',80],['sot_duong_den',30],['da',100]].concat(PK),
 ['Cho {@tran_chau_nau g} trân châu đen đã nấu (giữ ấm) vào đáy ly.','Rưới {@sot_duong_den ml} sốt đường đen quanh thành ly, xoay cho sốt chảy thành vệt.',ICE,'Rót từ từ {@sua_tuoi ml} sữa tươi lạnh vào ly.'],'Béo ngọt đậm, làm nhanh nếu có trân châu nấu sẵn, bán quanh năm.');
T('d096','Cà phê muối','Đặc biệt & Cheese',tag(TR,B,CC),35000,[['cot_ca_phe_phin',90],['sua_dac',30],['sua_tuoi',60],['kem_muoi',50],['da',150]].concat(PK),
 ['Cho {@sua_dac g} sữa đặc vào ly, rót {@cot_ca_phe_phin ml} cốt cà phê phin, khuấy tan.',ICE,'Rót {@sua_tuoi ml} sữa tươi.','Phủ {@kem_muoi g} kem muối lên mặt.'],'Món đặc trưng Việt Nam, béo mặn hậu ngọt, dùng cà phê phin đậm của quán nên có bản sắc riêng.');
T('d097','Matcha cheese foam','Đặc biệt & Cheese',tag(CC,TR),49000,[['matcha_pha_san',100],['sua_tuoi',120],['siro_duong',20],['kem_cheese',40],['da',130]].concat(PK),
 [ICE,'Rót {@siro_duong ml} siro đường và {@sua_tuoi ml} sữa tươi lạnh.','Khuấy lại {@matcha_pha_san ml} matcha đánh sẵn, rót nhẹ qua mặt thìa để tạo 2 lớp màu.'].concat(FOAM('kem_cheese')),'Matcha + cheese foam là combo cao cấp, giá bán cao nhất nhóm.');
T('d098','Trà Thái đỏ cheese','Đặc biệt & Cheese',tag(B,CC),42000,[['cot_tra_thai',200],['sua_beo_pha_san',60],['kem_cheese',50],['da',150]].concat(PK),
 [ICE,'Rót {@cot_tra_thai ml} cốt trà Thái đỏ (lạnh), rồi {@sua_beo_pha_san ml} sữa béo pha sẵn, khuấy nhẹ 5 giây.'].concat(FOAM('kem_cheese')),'Màu cam đặc trưng, phủ kem cheese giúp món khác biệt và tăng giá bán.');
T('d099','Sữa tươi pudding caramel','Đặc biệt & Cheese',tag(DL,TR),36000,[['sua_tuoi',200],['pudding_trung',60],['siro_caramel',20],['da',100]].concat(PK),
 ['Cho {@pudding_trung g} pudding trứng (hạt lựu) vào đáy ly, rót {@siro_caramel ml} siro caramel Berino.',ICE,'Rót từ từ {@sua_tuoi ml} sữa tươi lạnh.',{t:'Khuấy nhẹ cho siro hòa vào sữa.',min:0.1}],'Pudding mềm, sữa thơm, vị caramel dễ uống; tạo cảm giác ăn chơi cho khách trẻ.');
T('d100','Cacao nóng kem muối','Đặc biệt & Cheese',tag(['Uống nóng'],CC),43000,[['sot_cacao',40],['sot_socola',15],['sua_tuoi',200],['kem_muoi',40],['ly',1],['nap',1]],
 ['Hấp {@sua_tuoi ml} sữa tươi đến 65 °C (không để sôi).','Cho {@sot_cacao ml} sốt cacao và {@sot_socola g} sốt socola vào ly.',{t:'Rót sữa nóng vào ly, khuấy đều cho tan hoàn toàn.',min:0.5},'Phủ {@kem_muoi g} kem muối lên mặt.'],'Món nóng béo đậm cho ngày mưa, kem muối tạo điểm khác biệt.',{hot:true,note:'Dùng ly chịu nhiệt thay cho ly PET lạnh'});
})();