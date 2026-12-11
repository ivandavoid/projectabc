/**
 * Verified historical exhibition dataset for all 5 zones + Sảnh chính.
 * Every photograph/document/map uses a verified Wikimedia Commons / National Archives asset
 * downloaded locally to ./assets/images/ with exact license, author, and source URL.
 * Every 3D reconstructed artifact is explicitly marked as `kind: 'model3d'` and
 * `authenticity: 'Mô hình 3D tái dựng minh họa'` to distinguish it from original archival records.
 */

export const EXHIBITS = [
  // =========================================================================
  // SẢNH CHÍNH (HALL)
  // =========================================================================
  {
    id: 'hall_ba_dinh',
    zoneId: 'hall',
    kind: 'frame',
    category: 'Ảnh tư liệu địa danh lịch sử',
    authenticity: 'Ảnh chụp thực tế địa danh lịch sử',
    title: 'Quảng trường Ba Đình — Khởi nguồn nước Việt Nam độc lập',
    date: 'Địa danh lịch sử từ 02/09/1945 (Ảnh chụp năm 2008)',
    origin: 'Hà Nội, Việt Nam · Ảnh: Vyacheslav Argenberg (Wikimedia Commons)',
    license: 'CC BY 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hanoi,_Vietnam,_Ba_Dinh_Square_and_Ho_Chi_Minh_Mausoleum.jpg',
    image: './assets/images/hall_ba_dinh.jpg',
    aspect: 960 / 640,
    placement: { x: -6.2, y: 2.55, z: -8.86, rotY: 0, width: 2.9 },
    description:
      'Quảng trường Ba Đình tại trung tâm Thủ đô Hà Nội là nơi Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập vào chiều ngày 2/9/1945, mở ra kỷ nguyên độc lập, tự do của dân tộc Việt Nam.',
    significance:
      'Điểm khởi đầu mang tính biểu tượng thiêng liêng của hành trình lịch sử từ Cách mạng tháng Tám năm 1945 đến công cuộc xây dựng và bảo vệ Tổ quốc ngày nay.',
    narration:
      'Quảng trường Ba Đình tại Thủ đô Hà Nội là không gian lịch sử thiêng liêng, nơi chiều ngày 2 tháng 9 năm 1945, Chủ tịch Hồ Chí Minh đã đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa.',
  },
  {
    id: 'model_vietnam_map',
    zoneId: 'hall',
    kind: 'model3d',
    modelType: 'vietnam_map',
    category: 'Sa bàn bản đồ 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Sa bàn Lãnh thổ Việt Nam & Sơ đồ 5 Khu triển lãm',
    date: 'Giai đoạn 1945 – Nay',
    origin: 'Mô hình 3D tái dựng phục vụ định hướng tham quan tại Sảnh chính',
    license: 'Mô hình 3D gốc của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: 0, y: 0, z: -1.2, rotY: 0, pedestalW: 2.6, pedestalD: 1.8, pedestalH: 0.92 },
    description:
      'Sa bàn 3D tái hiện hình dáng lãnh thổ Việt Nam hình chữ S thống nhất từ địa đầu Lũng Cú đến mũi Cà Mau cùng hai quần đảo Hoàng Sa và Trường Sa, kết hợp sơ đồ dẫn hướng 5 khu trưng bày theo tiến trình lịch sử.',
    significance:
      'Khẳng định tính toàn vẹn lãnh thổ thiêng liêng của Tổ quốc — thành quả của các cuộc cách mạng giải phóng dân tộc và chiến tranh bảo vệ Tổ quốc từ năm 1945 đến nay.',
    narration:
      'Sa bàn nổi tại Sảnh chính tái hiện toàn vẹn lãnh thổ Việt Nam từ đất liền đến hai quần đảo Hoàng Sa và Trường Sa, đồng thời định hướng lộ trình tham quan 5 khu triển lãm lịch sử.',
  },
  {
    id: 'model_trong_dong',
    zoneId: 'hall',
    kind: 'model3d',
    modelType: 'trong_dong',
    category: 'Biểu tượng văn hiến tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Trống đồng Đông Sơn – Ngọc Lũ (Mô hình 3D tái dựng)',
    date: 'Văn hóa Đông Sơn (thế kỷ III – I TCN) · Biểu tượng văn hiến dân tộc',
    origin: 'Tái dựng minh họa Bảo vật Quốc gia Trống đồng Ngọc Lũ tại Sảnh chính',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: 5.2, y: 0, z: -0.4, rotY: 0, pedestalW: 1.5, pedestalD: 1.5, pedestalH: 0.88 },
    description:
      'Mô hình 3D tái hiện dáng trống đồng Đông Sơn với ngôi sao mặt trời nhiều tia ở chính giữa mặt trống cùng các vòng hoa văn đồng tâm đặc trưng của nền văn minh sông Hồng.',
    significance:
      'Đặt tại Sảnh chính để kết nối mạch nguồn nghìn năm dựng nước và giữ nước của dân tộc Việt Nam với chặng đường lịch sử hào hùng từ Cách mạng tháng Tám năm 1945 đến nay.',
    narration:
      'Trống đồng Đông Sơn đặt tại Sảnh chính là biểu tượng thiêng liêng của nền văn hiến hàng nghìn năm dựng nước và giữ nước, khởi nguồn sức mạnh đại đoàn kết dân tộc Việt Nam trong thời đại mới.',
  },

  // =========================================================================
  // KHU 1: CÁCH MẠNG THÁNG TÁM NĂM 1945
  // =========================================================================
  {
    id: 'z1_opera_17_8',
    zoneId: 'zone1',
    kind: 'frame',
    category: 'Ảnh tư liệu lịch sử gốc',
    authenticity: 'Tư liệu ảnh lịch sử gốc',
    title: 'Cuộc mít tinh lịch sử tại Quảng trường Nhà hát Lớn Hà Nội (17/8/1945)',
    date: '17/08/1945',
    origin: 'Mặt trận Việt Minh · Lưu trữ Wikimedia Commons',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rencontre_au_Grand_Op%C3%A9ra_de_Hano%C3%AF_le_17_ao%C3%BBt_1945.jpg',
    image: './assets/images/z1_opera_17_8_1945.jpg',
    aspect: 960 / 583,
    placement: { x: -21.6, y: 2.35, z: 9.86, rotY: Math.PI, width: 2.9 },
    description:
      'Chiều ngày 17/8/1945, cuộc mít tinh do Tổng hội viên chức tổ chức tại Quảng trường Nhà hát Lớn Hà Nội đã nhanh chóng biến thành cuộc biểu tình ủng hộ Mặt trận Việt Minh. Cờ đỏ sao vàng được thả xuống từ ban công Nhà hát Lớn, cán bộ Việt Minh diễn thuyết kêu gọi nhân dân đứng lên giành chính quyền.',
    significance:
      'Bước ngoặt trực tiếp kiểm nghiệm lực lượng và khí thế cách mạng của quần chúng Thủ đô, mở màn cho cuộc Tổng khởi nghĩa thắng lợi hoàn toàn tại Hà Nội hai ngày sau đó.',
    narration:
      'Ngày 17 tháng 8 năm 1945, hàng vạn người dân Hà Nội tập trung trước Nhà hát Lớn. Cờ đỏ sao vàng tung bay giữa quảng trường, báo hiệu giờ phút Tổng khởi nghĩa giành chính quyền đã điểm.',
  },
  {
    id: 'z1_hanoi_19_8',
    zoneId: 'zone1',
    kind: 'frame',
    category: 'Ảnh tư liệu lịch sử gốc',
    authenticity: 'Tư liệu ảnh lịch sử gốc',
    title: 'Nhân dân Hà Nội chào mừng thắng lợi Cách mạng tháng Tám (19/8/1945)',
    date: 'Tháng 8/1945',
    origin: 'Ảnh tư liệu lịch sử · Wikimedia Commons',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:M%C3%ADt_tinh_ch%C3%A0o_m%E1%BB%ABng_C%C3%A1ch_m%E1%BA%A1ng_Th%C3%A1ng_T%C3%A1m_n%C4%83m_1945_th%C3%A0nh_c%C3%B4ng_t%E1%BA%A1i_Nh%C3%A0_h%C3%A1t_L%E1%BB%9Bn_H%C3%A0_N%E1%BB%99i.jpg',
    image: './assets/images/z1_hanoi_19_8_1945.jpg',
    aspect: 960 / 519,
    placement: { x: -21.6, y: 2.35, z: -9.86, rotY: 0, width: 3.0 },
    description:
      'Sáng ngày 19/8/1945, hàng chục vạn nhân dân nội, ngoại thành Hà Nội mang cờ đỏ sao vàng, biểu ngữ tập trung trước Nhà hát Lớn rồi chia thành nhiều mũi tiến chiếm Phủ Khâm sai Bắc Bộ (Bắc Bộ Phủ), Tòa Thị chính, Trại Bảo an binh và các công sở trọng yếu.',
    significance:
      'Thắng lợi của cuộc khởi nghĩa ở Hà Nội ngày 19/8/1945 có ý nghĩa quyết định, cổ vũ và thúc đẩy mạnh mẽ phong trào giành chính quyền thắng lợi trên phạm vi cả nước.',
    narration:
      'Ngày 19 tháng 8 năm 1945, dưới sự lãnh đạo của Thành ủy Hà Nội và Ủy ban Quân sự Cách mạng, nhân dân Thủ đô đồng loạt đứng lên chiếm Phủ Khâm sai và Trại Bảo an binh, giành chính quyền về tay nhân dân.',
  },
  {
    id: 'z1_saigon_1945',
    zoneId: 'zone1',
    kind: 'frame',
    category: 'Ảnh tư liệu lịch sử gốc',
    authenticity: 'Tư liệu ảnh lịch sử gốc',
    title: 'Sài Gòn ngày 25/8/1945 — Cao trào giành chính quyền ở Nam Bộ',
    date: '25/08/1945',
    origin: 'Ảnh không ảnh chụp đúng ngày 25/8/1945 · Australian War Memorial (Wikimedia Commons)',
    license: 'CC0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Saigon_aerial_view,_1945.jpg',
    image: './assets/images/z1_saigon_1945.jpg',
    aspect: 960 / 728,
    placement: { x: -32.5, y: 2.35, z: 9.86, rotY: Math.PI, width: 2.6 },
    description:
      'Đêm 24 rạng sáng 25/8/1945, các đội tự vệ, Thanh niên Tiền phong và hơn một triệu nhân dân Sài Gòn – Gia Định cùng các tỉnh lân cận rầm rộ tuần hành chiếm các cơ quan đầu não như Dinh Thống đốc Nam Kỳ, Sở Cảnh sát, Kho bạc và Bưu điện. Trưa 25/8, Ủy ban Hành chính Lâm thời Nam Bộ ra mắt nhân dân.',
    significance:
      'Cùng với Hà Nội (19/8) và Huế (23/8), thắng lợi nhanh chóng ở Sài Gòn ngày 25/8/1945 khẳng định sức mạnh đại đoàn kết thống nhất Bắc – Trung – Nam của Cách mạng tháng Tám.',
    narration:
      'Ngày 25 tháng 8 năm 1945, hơn một triệu quần chúng Sài Gòn – Gia Định cùng lực lượng Thanh niên Tiền phong đã đồng loạt xuống đường giành chính quyền trọn vẹn, lập nên Ủy ban Hành chính Lâm thời Nam Bộ.',
  },
  {
    id: 'z1_hue_thoai_vi',
    zoneId: 'zone1',
    kind: 'frame',
    category: 'Tài liệu lưu trữ gốc',
    authenticity: 'Tài liệu lưu trữ nhà nước gốc',
    title: 'Bản Tuyên cáo thoái vị của Vua Bảo Đại (Tháng 8/1945)',
    date: '25/08/1945 (Lễ thoái vị tại Ngọ Môn ngày 30/08/1945)',
    origin: 'Cục Văn thư và Lưu trữ Nhà nước Việt Nam (Wikimedia Commons)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tuy%C3%AAn_c%C3%A1o_tho%C3%A1i_v%E1%BB%8B_c%E1%BB%A7a_Ho%C3%A0ng_%C4%91%E1%BA%BF_Vi%E1%BB%87t_Nam_-_B%E1%BA%A3o_%C4%90%E1%BA%A1i_ng%C3%A0y_25-08-1945.jpg',
    image: './assets/images/z1_hue_thoai_vi.jpg',
    aspect: 960 / 621,
    placement: { x: -35.86, y: 2.4, z: 5.2, rotY: Math.PI / 2, width: 2.8 },
    description:
      'Sau khi nhân dân Thừa Thiên – Huế giành chính quyền thắng lợi ngày 23/8/1945, trước làn sóng cách mạng và bức điện của Chính phủ Lâm thời, Vua Bảo Đại đã ban hành bản Tuyên cáo thoái vị, bày tỏ nguyện vọng "làm dân một nước tự do hơn làm vua một nước nô lệ". Chiều 30/8/1945, tại Ngọ Môn (Huế), Bảo Đại trao ấn kiếm cho phái đoàn Chính phủ Lâm thời do ông Trần Huy Liệu dẫn đầu.',
    significance:
      'Chấm dứt hoàn toàn chế độ quân chủ phong kiến tồn tại hàng nghìn năm ở Việt Nam một cách hòa bình, củng cố tính chính danh thống nhất của chính quyền cách mạng.',
    narration:
      'Sau thắng lợi tại Huế ngày 23 tháng 8, Vua Bảo Đại đã ban hành Chiếu thoái vị và trao ấn kiếm cho đại diện Chính phủ Lâm thời tại Ngọ Môn ngày 30 tháng 8 năm 1945, khép lại vĩnh viễn chế độ phong kiến ở Việt Nam.',
  },
  {
    id: 'z1_ba_dinh_2_9',
    zoneId: 'zone1',
    kind: 'frame',
    category: 'Ảnh tư liệu lịch sử gốc',
    authenticity: 'Tư liệu ảnh lịch sử gốc',
    title: 'Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập (02/09/1945)',
    date: '02/09/1945',
    origin: 'Quảng trường Ba Đình, Hà Nội · Tư liệu Mặt trận Việt Minh (Wikimedia Commons)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pr%C3%A9sident_Ho-chi-Minh_lit_la_Proclamation-d%27ind%C3%A9pendance_sur_la_place_Ba-dinh_le_2nd_Sep_1945.jpg',
    image: './assets/images/z1_ba_dinh_2_9.jpg',
    aspect: 960 / 1307,
    placement: { x: -35.86, y: 2.5, z: 0.0, rotY: Math.PI / 2, width: 2.0 },
    description:
      'Chiều ngày 2/9/1945, trước khoảng 50 vạn đồng bào tề tựu tại Quảng trường Ba Đình, Hà Nội, Chủ tịch Hồ Chí Minh thay mặt Chính phủ Lâm thời trịnh trọng đọc bản Tuyên ngôn Độc lập, tuyên bố với quốc dân đồng bào và toàn thế giới sự ra đời của nước Việt Nam Dân chủ Cộng hòa.',
    significance:
      'Mốc son chói lọi nhất trong lịch sử hiện đại Việt Nam, mở ra kỷ nguyên độc lập dân tộc gắn liền với quyền làm chủ của nhân dân.',
    narration:
      'Chiều ngày 2 tháng 9 năm 1945, trên lễ đài Quảng trường Ba Đình lịch sử, Chủ tịch Hồ Chí Minh đã thay mặt Chính phủ Lâm thời đọc Tuyên ngôn Độc lập, khẳng định nước Việt Nam có quyền hưởng tự do và độc lập.',
  },
  {
    id: 'z1_tuyen_ngon_doc',
    zoneId: 'zone1',
    kind: 'frame',
    category: 'Tài liệu lưu trữ gốc',
    authenticity: 'Tài liệu lưu trữ quốc gia gốc',
    title: 'Văn bản Tuyên ngôn Độc lập (Trung tâm Lưu trữ Quốc gia III)',
    date: '02/09/1945',
    origin: 'Trung tâm Lưu trữ Quốc gia III · Phông Phủ Thủ tướng, hồ sơ 586, tờ 1–3',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:B%E1%BA%A3n_Tuy%C3%AAn_ng%C3%B4n_%C4%91%E1%BB%99c_l%E1%BA%ADp_c%E1%BB%A7a_n%C6%B0%E1%BB%9Bc_Vi%E1%BB%87t_Nam_D%C3%A2n_ch%E1%BB%A7_C%E1%BB%99ng_h%C3%B2a._-_Trung_t%C3%A2m_L%C6%B0u_tr%E1%BB%AF_qu%E1%BB%91c_gia_III._Ph%C3%B4ng_Ph%E1%BB%A7_Th%E1%BB%A7_t%C6%B0%E1%BB%9Bng,_h%E1%BB%93_s%C6%A1_586,_t%E1%BB%9D_s%E1%BB%91_1_%E2%80%93_3.jpg',
    image: './assets/images/z1_tuyen_ngon_doc.jpg',
    aspect: 960 / 407,
    placement: { x: -35.86, y: 2.4, z: -5.4, rotY: Math.PI / 2, width: 3.5 },
    description:
      'Bản đánh máy Tuyên ngôn Độc lập gồm 3 trang lưu tại Trung tâm Lưu trữ Quốc gia III, có chữ ký của các thành viên Chính phủ Lâm thời đứng đầu là Chủ tịch Hồ Chí Minh. Văn kiện trích dẫn Tuyên ngôn Độc lập Mỹ 1776, Tuyên ngôn Nhân quyền và Dân quyền Pháp 1791 để khẳng định quyền dân tộc tự quyết bất khả xâm phạm của nhân dân Việt Nam.',
    significance:
      'Áng thiên cổ hùng văn lập quốc thời đại mới, đặt nền tảng pháp lý quốc tế đầu tiên cho Nhà nước Việt Nam độc lập, có chủ quyền.',
    narration:
      'Văn bản Tuyên ngôn Độc lập lưu giữ tại Trung tâm Lưu trữ Quốc gia III khẳng định lời thề sắt son: Toàn thể dân tộc Việt Nam quyết đem tất cả tinh thần và lực lượng, tính mạng và của cải để giữ vững quyền tự do, độc lập ấy.',
  },
  {
    id: 'model_le_dai_1945',
    zoneId: 'zone1',
    kind: 'model3d',
    modelType: 'le_dai_1945',
    category: 'Hiện vật kiến trúc tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Lễ đài Độc lập ngày 2/9/1945 (Mô hình 3D tái dựng)',
    date: 'Nguyên mẫu dựng ngày 01–02/09/1945 tại Quảng trường Ba Đình',
    origin: 'Tái dựng theo thiết kế gỗ sơn trắng – vải đỏ sao vàng của kiến trúc sư Ngô Huy Quỳnh',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: -27.0, y: 0, z: 0.6, rotY: Math.PI / 2, pedestalW: 2.2, pedestalD: 2.2, pedestalH: 0.78 },
    description:
      'Mô hình 3D tái dựng lễ đài bằng gỗ cao khoảng 4 mét dựng gấp rút trong một đêm trước ngày Lễ Độc lập 2/9/1945 tại Quảng trường Ba Đình, được phủ vải đỏ gắn ngôi sao vàng năm cánh và cột cờ vươn cao cùng cặp micro phát thanh.',
    significance:
      'Biểu tượng của tinh thần sáng tạo, khẩn trương và niềm tự hào vỡ òa của nhân dân Hà Nội trong ngày khai sinh nước Việt Nam mới.',
    narration:
      'Đây là mô hình 3D tái dựng Lễ đài Độc lập tại Quảng trường Ba Đình ngày 2 tháng 9 năm 1945, công trình bằng gỗ và vải đỏ sao vàng được các kiến trúc sư cùng nhân dân Hà Nội hoàn thành thần tốc chỉ trong một đêm.',
  },
  {
    id: 'model_an_kiem',
    zoneId: 'zone1',
    kind: 'model3d',
    modelType: 'an_kiem',
    category: 'Hiện vật tái dựng 3D trong tủ kính',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Ấn vàng và Bảo kiếm thoái vị (Mô hình 3D tái dựng)',
    date: 'Nguyên mẫu bàn giao ngày 30/08/1945 tại Ngọ Môn, Huế',
    origin: 'Tái dựng minh họa biểu tượng ấn "Hoàng đế chi bảo" và kiếm nạm ngọc trao cho Chính phủ Lâm thời',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: -22.8, y: 0, z: -5.4, rotY: 0, pedestalW: 1.5, pedestalD: 1.2, pedestalH: 0.96, glassCase: true },
    description:
      'Mô hình tái dựng chiếc ấn vàng và thanh kiếm nghi lễ — hai biểu tượng quyền lực tối cao của vương triều Nguyễn mà Vua Bảo Đại đã long trọng trao lại cho phái đoàn Chính phủ Lâm thời nước Việt Nam Dân chủ Cộng hòa chiều ngày 30/8/1945.',
    significance:
      'Minh chứng cho cuộc chuyển giao quyền lực hòa bình từ chế độ quân chủ sang nền cộng hòa dân chủ nhân dân trong Cách mạng tháng Tám.',
    narration:
      'Mô hình 3D tái dựng chiếc ấn vàng và thanh bảo kiếm được Vua Bảo Đại trao lại cho đại diện Chính phủ Lâm thời tại Ngọ Môn Huế ngày 30 tháng 8 năm 1945.',
  },
  {
    id: 'model_co_do_sao_vang',
    zoneId: 'zone1',
    kind: 'model3d',
    modelType: 'co_do_sao_vang',
    category: 'Biểu tượng cách mạng tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Quốc kỳ Cờ Đỏ Sao Vàng Cách mạng tháng Tám (Mô hình 3D tái dựng)',
    date: 'Tháng 8/1945 (Quốc dân Đại hội Tân Trào 16/08/1945)',
    origin: 'Tái dựng minh họa lá cờ đỏ sao vàng năm cánh được quy định là Quốc kỳ nước Việt Nam mới',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: -31.8, y: 0, z: 5.2, rotY: 0.65, pedestalW: 1.4, pedestalD: 1.4, pedestalH: 0.72 },
    description:
      'Tại Quốc dân Đại hội Tân Trào (16–17/8/1945), lá cờ đỏ sao vàng năm cánh của Mặt trận Việt Minh được chính thức chọn làm Quốc kỳ nước Việt Nam Dân chủ Cộng hòa và tung bay rực rỡ trong các cuộc mít tinh giành chính quyền tại Hà Nội, Huế, Sài Gòn.',
    significance:
      'Biểu tượng thiêng liêng của hồn nước, lòng dân và ý chí độc lập tự cường của toàn thể dân tộc Việt Nam kể từ mùa Thu lịch sử năm 1945.',
    narration:
      'Mô hình 3D tái dựng lá cờ đỏ sao vàng trên cột cờ nghi lễ. Tại Quốc dân Đại hội Tân Trào tháng 8 năm 1945, lá cờ đỏ sao vàng chính thức được chọn làm Quốc kỳ của nước Việt Nam độc lập.',
  },
  {
    id: 'model_may_in_cuu_quoc',
    zoneId: 'zone1',
    kind: 'model3d',
    modelType: 'may_in_cuu_quoc',
    category: 'Hiện vật báo chí cách mạng tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Máy in Báo Cứu Quốc — Cơ quan ngôn luận Mặt trận Việt Minh (Mô hình 3D tái dựng)',
    date: 'Giai đoạn 1942 – Tháng 8/1945',
    origin: 'Tái dựng minh họa máy in thủ công bí mật in truyền đơn và Báo Cứu Quốc năm 1945',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: -23.2, y: 0, z: 5.4, rotY: -2.4, pedestalW: 1.65, pedestalD: 1.25, pedestalH: 0.76 },
    description:
      'Trong những ngày tiền khởi nghĩa tháng 8/1945, các cơ sở in bí mật đã ngày đêm in ấn Báo Cứu Quốc, Quân lệnh số 1 của Ủy ban Khởi nghĩa toàn quốc và hàng vạn truyền đơn kêu gọi đồng bào đứng lên giành chính quyền.',
    significance:
      'Khẳng định vai trò xung kích của báo chí cách mạng trong việc tập hợp, cổ vũ quần chúng biến thời cơ lịch sử thành thắng lợi trọn vẹn của Cách mạng tháng Tám.',
    narration:
      'Mô hình 3D tái dựng bàn in thủ công Báo Cứu Quốc của Mặt trận Việt Minh — công cụ truyền bá đường lối cứu nước, Quân lệnh số 1 và tin thắng lợi Tổng khởi nghĩa tháng 8 năm 1945.',
  },

  // =========================================================================
  // KHU 2: KHÁNG CHIẾN CHỐNG THỰC DÂN PHÁP (1945–1954)
  // =========================================================================
  {
    id: 'z2_loi_keu_goi',
    zoneId: 'zone2',
    kind: 'frame',
    category: 'Tài liệu lưu trữ gốc',
    authenticity: 'Thủ bút lịch sử gốc (Bảo vật Quốc gia)',
    title: 'Lời kêu gọi Toàn quốc kháng chiến của Chủ tịch Hồ Chí Minh (19/12/1946)',
    date: '19/12/1946',
    origin: 'Bản thảo viết tay của Chủ tịch Hồ Chí Minh · Lưu giữ tại Bảo tàng Lịch sử Quốc gia (Wikimedia Commons)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:L%E1%BB%9Di_k%C3%AAu_g%E1%BB%8Di_to%C3%A0n_qu%E1%BB%91c_kh%C3%A1ng_chi%E1%BA%BFn_c%E1%BB%A7a_Ch%E1%BB%A7_t%E1%BB%8Bch_H%E1%BB%93_Ch%C3%AD_Minh_ng%C3%A0y_19-12-1946.jpg',
    image: './assets/images/z2_loi_keu_goi_1946.jpg',
    aspect: 960 / 746,
    placement: { x: -35.86, y: 2.38, z: -21.5, rotY: Math.PI / 2, width: 2.6 },
    description:
      'Trước hành động gây hấn và tối hậu thư ngang ngược của thực dân Pháp tại Hà Nội, ngày 19/12/1946 Chủ tịch Hồ Chí Minh viết Lời kêu gọi Toàn quốc kháng chiến tại làng Vạn Phúc (Hà Đông) với lời hiệu triệu bất hủ: "Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ."',
    significance:
      'Cương lĩnh kháng chiến toàn dân, toàn diện, lâu dài và tự lực cánh sinh, mở đầu cuộc kháng chiến chống thực dân Pháp trên phạm vi toàn quốc.',
    narration:
      'Thủ bút Lời kêu gọi Toàn quốc kháng chiến ngày 19 tháng 12 năm 1946 của Chủ tịch Hồ Chí Minh là hiệu lệnh thiêng liêng thôi thúc toàn dân tộc đứng lên với quyết tâm thà hy sinh tất cả chứ nhất định không chịu mất nước.',
  },
  {
    id: 'z2_phao_dai_lang',
    zoneId: 'zone2',
    kind: 'frame',
    category: 'Ảnh tư liệu lịch sử',
    authenticity: 'Tư liệu ảnh lịch sử',
    title: 'Pháo đài Láng — Phát đại bác mở màn Toàn quốc kháng chiến (19/12/1946)',
    date: '19/12/1946',
    origin: 'Hà Nội · Tư liệu lịch sử (Wikimedia Commons)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ph%C3%A1o-%C4%91%C3%A0i_L%C3%A1ng,_n%C6%A1i_b%E1%BA%AFn_ph%C3%A1t_ph%C3%A1o-l%E1%BB%87nh_m%E1%BB%9F-%C4%91%E1%BA%A7u_To%C3%A0n-qu%E1%BB%91c_Kh%C3%A1ng-chi%E1%BA%BFn_1946.jpg',
    image: './assets/images/z2_phao_dai_lang_1946.jpg',
    aspect: 960 / 541,
    placement: { x: -18.14, y: 2.38, z: -22.2, rotY: -Math.PI / 2, width: 2.9 },
    description:
      'Đúng 20 giờ 03 phút tối 19/12/1946, sau khi điện toàn thành phố Hà Nội vụt tắt, các khẩu pháo cao xạ 75mm tại Pháo đài Láng đã bắn những loạt đạn đầu tiên vào các vị trí quân Pháp trong thành Hà Nội, mở đầu 60 ngày đêm chiến đấu quả cảm "Quyết tử để Tổ quốc quyết sinh" của quân dân Thủ đô.',
    significance:
      'Cuộc chiến đấu giam chân quân Pháp tại Hà Nội suốt 2 tháng đã giúp Trung ương Đảng, Chính phủ và cơ quan kháng chiến rút lên căn cứ địa Việt Bắc an toàn.',
    narration:
      'Tối ngày 19 tháng 12 năm 1946, từ Pháo đài Láng, loạt đại bác lệnh đã nổ vang báo hiệu Toàn quốc kháng chiến, mở đầu 60 ngày đêm chiến đấu anh dũng bảo vệ Thủ đô Hà Nội.',
  },
  {
    id: 'z2_dong_khe',
    zoneId: 'zone2',
    kind: 'frame',
    category: 'Ảnh tư liệu lịch sử gốc',
    authenticity: 'Tư liệu ảnh lịch sử gốc',
    title: 'Chủ tịch Hồ Chí Minh quan sát mặt trận Đông Khê — Chiến dịch Biên giới 1950',
    date: 'Tháng 9/1950',
    origin: 'Đông Khê, Cao Bằng · Ảnh tư liệu lịch sử 1950 (Wikimedia Commons)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_in_Dong_Khe,_1950.jpg',
    image: './assets/images/z2_dong_khe_1950.jpg',
    aspect: 960 / 1014,
    placement: { x: -35.86, y: 2.4, z: -33.8, rotY: Math.PI / 2, width: 2.1 },
    description:
      'Trong Chiến dịch Biên giới Thu – Đông 1950, Chủ tịch Hồ Chí Minh trực tiếp ra mặt trận kiểm tra, chỉ đạo và động viên bộ đội tiến công cứ điểm Đông Khê trên Đường số 4. Chiến dịch tiêu diệt hai binh đoàn tinh nhuệ Lepage và Charton, giải phóng tuyến biên giới dài 750 km từ Cao Bằng đến Đình Lập.',
    significance:
      'Bước ngoặt chiến lược lớn của cuộc kháng chiến: phá thế bao vây căn cứ địa Việt Bắc, nối thông với hậu phương quốc tế và đưa Quân đội nhân dân Việt Nam giành quyền chủ động trên chiến trường chính Bắc Bộ.',
    narration:
      'Thu Đông năm 1950, Chủ tịch Hồ Chí Minh trực tiếp ra mặt trận Đông Khê chỉ đạo Chiến dịch Biên giới, mở ra bước ngoặt giúp quân ta giành quyền chủ động chiến lược trên chiến trường Bắc Bộ.',
  },
  {
    id: 'z2_dbp_map',
    zoneId: 'zone2',
    kind: 'frame',
    category: 'Bản đồ quân sự lịch sử',
    authenticity: 'Bản đồ tái dựng lịch sử chiến dịch',
    title: 'Bản đồ Tập đoàn cứ điểm & Tiến công mở màn Điện Biên Phủ (3/1954)',
    date: '13–15/03/1954',
    origin: 'Bản đồ tác chiến Điện Biên Phủ · BrunoLC (Wikimedia Commons)',
    license: 'CC0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bataille_de_Dien_Bien_Phu_13_au_15_mars_1954.jpg',
    image: './assets/images/z2_dbp_map.jpg',
    aspect: 960 / 1799,
    placement: { x: -32.2, y: 2.45, z: -37.86, rotY: 0, width: 1.55 },
    description:
      'Bản đồ thể hiện thế bố phòng 49 cứ điểm chia thành 3 phân khu (Bắc, Trung tâm Mường Thanh, Nam Hồng Cúm) của quân Pháp tại lòng chảo Điện Biên Phủ và các mũi tiến công mở màn tiêu diệt Him Lam (Béatrice), Độc Lập (Gabrielle) và Bản Kéo trong đợt 1 chiến dịch.',
    significance:
      'Minh họa nghệ thuật quân sự xuất sắc khi Đại tướng Võ Nguyên Giáp chuyển phương châm từ "đánh nhanh, thắng nhanh" sang "đánh chắc, tiến chắc", đào hàng trăm km giao thông hào bao vây siết chặt tập đoàn cứ điểm.',
    narration:
      'Bản đồ diễn biến mở màn Chiến dịch Điện Biên Phủ từ ngày 13 đến 15 tháng 3 năm 1954 thể hiện thế trận bao vây tiến công lần lượt đập tan các cứ điểm vòng ngoài Him Lam và Độc Lập.',
  },
  {
    id: 'z2_dbp_flag',
    zoneId: 'zone2',
    kind: 'frame',
    category: 'Ảnh tư liệu lịch sử gốc',
    authenticity: 'Tư liệu ảnh lịch sử gốc',
    title: 'Cờ "Quyết chiến Quyết thắng" trên nóc hầm tướng De Castries (07/05/1954)',
    date: '07/05/1954',
    origin: 'Điện Biên Phủ · Ảnh tư liệu Quân đội nhân dân Việt Nam (Wikimedia Commons)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Victory_in_Battle_of_Dien_Bien_Phu.jpg',
    image: './assets/images/z2_dien_bien_phu_flag.jpg',
    aspect: 960 / 583,
    placement: { x: -27.0, y: 2.45, z: -37.86, rotY: 0, width: 3.3 },
    description:
      '17 giờ 30 phút ngày 7/5/1954, sau 56 ngày đêm chiến đấu gian khổ, Đại đội trưởng Tạ Quốc Luật cùng tổ xung kích thuộc Đại đoàn 312 đã bắt sống tướng Christian de Castries và toàn bộ Bộ Tham mưu tập đoàn cứ điểm Điện Biên Phủ. Lá cờ "Quyết chiến Quyết thắng" phấp phới tung bay trên nóc hầm chỉ huy.',
    significance:
      'Chiến thắng Điện Biên Phủ "lừng lẫy năm châu, chấn động địa cầu" đã giáng đòn quyết định đập tan kế hoạch Navarre, chấm dứt ách thống trị của chủ nghĩa thực dân cũ ở Đông Dương và cổ vũ phong trào giải phóng dân tộc trên toàn thế giới.',
    narration:
      'Chiều ngày 7 tháng 5 năm 1954, sau 56 ngày đêm chiến đấu anh dũng, lá cờ Quyết chiến Quyết thắng đã tung bay trên nóc hầm tướng De Castries, kết thúc toàn thắng Chiến dịch lịch sử Điện Biên Phủ.',
  },
  {
    id: 'z2_geneva',
    zoneId: 'zone2',
    kind: 'frame',
    category: 'Ảnh tư liệu lịch sử gốc',
    authenticity: 'Tư liệu ảnh lịch sử gốc',
    title: 'Phiên họp bế mạc Hội nghị Genève về Đông Dương (21/07/1954)',
    date: '21/07/1954',
    origin: 'Cung các Quốc gia (Palais des Nations), Genève · Ảnh tư liệu 1954 (Wikimedia Commons)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:1stIndochinaWar003.jpg',
    image: './assets/images/z2_geneva_1954.jpg',
    aspect: 960 / 762,
    placement: { x: -21.8, y: 2.45, z: -37.86, rotY: 0, width: 2.6 },
    description:
      'Đúng một ngày sau chiến thắng Điện Biên Phủ, Hội nghị Genève chính thức bàn về vấn đề Đông Dương. Ngày 21/7/1954, Hiệp định Genève được ký kết, buộc các nước tham dự cam kết tôn trọng độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam, Lào và Campuchia.',
    significance:
      'Thắng lợi ngoại giao lớn kết thúc 9 năm kháng chiến chống thực dân Pháp, giải phóng hoàn toàn miền Bắc để xây dựng hậu phương vững chắc cho sự nghiệp thống nhất đất nước.',
    narration:
      'Ngày 21 tháng 7 năm 1954, tại Cung các Quốc gia Genève, Hiệp định Genève về chấm dứt chiến tranh, lập lại hòa bình ở Đông Dương được ký kết, ghi nhận quyền dân tộc cơ bản của nhân dân Việt Nam.',
  },
  {
    id: 'model_phao_105mm',
    zoneId: 'zone2',
    kind: 'model3d',
    modelType: 'phao_105mm',
    category: 'Hiện vật quân sự tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Lựu pháo 105mm kéo tay vào trận địa Điện Biên Phủ (Mô hình 3D tái dựng)',
    date: 'Chiến dịch Điện Biên Phủ (01–05/1954)',
    origin: 'Tái dựng minh họa pháo 105mm M2A1 biên chế Đại đoàn Công pháo 351',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: -27.0, y: 0, z: -28.0, rotY: 0.4, pedestalW: 3.1, pedestalD: 2.0, pedestalH: 0.65 },
    description:
      'Trong chiến dịch Điện Biên Phủ, hàng nghìn cán bộ, chiến sĩ đã dùng sức người kéo những khẩu lựu pháo 105mm nặng hơn 2 tấn vượt dốc núi dựng đứng vào trận địa rồi lại kéo ra khi chuyển phương châm tác chiến — làm nên huyền thoại "Hò kéo pháo" và tấm gương anh hùng Tô Vĩnh Diện lấy thân chèn pháo.',
    significance:
      'Hỏa lực pháo 105mm bí mật bố trí trong hầm kiên cố trên sườn núi bao quanh lòng chảo đã vô hiệu hóa pháo binh và sân bay Mường Thanh của quân Pháp, giữ vai trò quyết định cho toàn thắng.',
    narration:
      'Mô hình 3D tái dựng khẩu lựu pháo 105 milimet của Đại đoàn Công pháo 351. Những khẩu pháo nặng hơn hai tấn này đã được bộ đội ta dùng sức người kéo qua núi cao vực sâu vào trận địa Điện Biên Phủ.',
  },
  {
    id: 'model_xe_dap_tho',
    zoneId: 'zone2',
    kind: 'model3d',
    modelType: 'xe_dap_tho',
    category: 'Hiện vật hậu cần tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Xe đạp thồ dân công hỏa tuyến Điện Biên Phủ (Mô hình 3D tái dựng)',
    date: 'Mùa Xuân 1954',
    origin: 'Tái dựng minh họa "Vua vận tải" của hơn 20.000 dân công xe đạp thồ chi viện Điện Biên Phủ',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: -22.2, y: 0, z: -22.6, rotY: -0.65, pedestalW: 2.1, pedestalD: 1.4, pedestalH: 0.7 },
    description:
      'Được gia cố khung sườn, gắn thêm tay ngai bằng tre để điều khiển và thanh chống tải, mỗi chiếc xe đạp thồ có thể chở từ 200 đến hơn 300 kg lương thực, đạn dược (kỷ lục của anh hùng Ma Văn Thắng đạt 352 kg/chuyến) vượt qua những cung đường rừng núi hiểm trở mà xe cơ giới không thể đi qua.',
    significance:
      'Biểu tượng sáng ngời của thế trận chiến tranh nhân dân và sức mạnh hậu cần toàn dân, góp phần đánh bại hoàn toàn dự đoán của Bộ chỉ huy Pháp rằng Việt Minh không thể đảm bảo tiếp tế cho Điện Biên Phủ.',
    narration:
      'Mô hình 3D tái dựng chiếc xe đạp thồ với tay ngai bằng tre và những bao gạo nặng hàng trăm kilôgam — biểu tượng kỳ diệu của lực lượng dân công hỏa tuyến chi viện cho mặt trận Điện Biên Phủ.',
  },
  {
    id: 'model_bom_ba_cang',
    zoneId: 'zone2',
    kind: 'model3d',
    modelType: 'bom_ba_cang',
    category: 'Hiện vật quân sự tái dựng 3D trong tủ kính',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Bom ba càng Cảm tử quân Hà Nội 1946 (Mô hình 3D tái dựng)',
    date: 'Mùa đông 1946 – đầu năm 1947',
    origin: 'Tái dựng minh họa vũ khí đánh xe tăng của Trung đoàn Thủ đô trong 60 ngày đêm bảo vệ Hà Nội',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: -31.8, y: 0, z: -22.8, rotY: 0.75, pedestalW: 1.5, pedestalD: 1.1, pedestalH: 0.92, glassCase: true },
    description:
      'Mô hình 3D tái dựng quả bom ba càng gồm khối thuốc nổ lõm hình nón có ba ngạnh tiếp xúc gắn trên cán gỗ dài, vũ khí chống tăng đặc trưng của các chiến sĩ Cảm tử quân Hà Nội trong những ngày đầu Toàn quốc kháng chiến.',
    significance:
      'Biểu tượng bất diệt về tinh thần "Quyết tử để Tổ quốc quyết sinh" của quân và dân Thủ đô trước kẻ thù có trang bị cơ giới vượt trội.',
    narration:
      'Mô hình 3D tái dựng bom ba càng đặt trong tủ kính — vũ khí gắn liền với hình ảnh các chiến sĩ Cảm tử quân Hà Nội quả cảm đánh xe tăng địch trong 60 ngày đêm bảo vệ Thủ đô cuối năm 1946.',
  },
  {
    id: 'model_sa_ban_dbp',
    zoneId: 'zone2',
    kind: 'model3d',
    modelType: 'sa_ban_dbp',
    category: 'Sa bàn địa hình quân sự 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Sa bàn Địa hình Lòng chảo Điện Biên Phủ (Mô hình 3D tái dựng)',
    date: '13/03 – 07/05/1954',
    origin: 'Tái dựng địa hình lòng chảo Mường Thanh, sông Nậm Rốm và hệ thống cứ điểm Điện Biên Phủ',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: -22.2, y: 0, z: -33.0, rotY: -0.35, pedestalW: 2.3, pedestalD: 1.8, pedestalH: 0.85 },
    description:
      'Sa bàn 3D mô phỏng thung lũng Mường Thanh được bao bọc bởi núi cao trùng điệp, dòng sông Nậm Rốm uốn lượn, sân bay Mường Thanh cùng các điểm cao quyết chiến như Him Lam, Độc Lập, Đồi A1 và hầm chỉ huy tướng De Castries.',
    significance:
      'Giúp người xem hình dung trực quan thế trận bao vây tiến công 56 ngày đêm đã nghiền nát "pháo đài bất khả xâm phạm" của quân đội viễn chinh Pháp.',
    narration:
      'Sa bàn địa hình 3D tái hiện toàn cảnh lòng chảo Điện Biên Phủ với dãy núi bao quanh, sân bay Mường Thanh và các cứ điểm trọng yếu Him Lam, Độc Lập, Đồi A1 trong 56 ngày đêm lịch sử năm 1954.',
  },

  // =========================================================================
  // KHU 3: KHÁNG CHIẾN CHỐNG MỸ, CỨU NƯỚC (1954–1975)
  // =========================================================================
  {
    id: 'z3_hien_luong',
    zoneId: 'zone3',
    kind: 'frame',
    category: 'Ảnh tư liệu địa danh lịch sử',
    authenticity: 'Ảnh chụp di tích lịch sử quốc gia đặc biệt',
    title: 'Cầu Hiền Lương — Sông Bến Hải (Vĩ tuyến 17, 1954–1975)',
    date: 'Di tích lịch sử giai đoạn 1954–1975 (Ảnh chụp năm 2007)',
    origin: 'Vĩnh Linh – Gio Linh, Quảng Trị · Ảnh: Rolf Müller (Wikimedia Commons)',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Benhairiver1.jpg',
    image: './assets/images/z3_hien_luong.jpg',
    aspect: 960 / 602,
    placement: { x: -5.5, y: 2.4, z: -18.14, rotY: Math.PI, width: 2.8 },
    description:
      'Theo Hiệp định Genève 1954, sông Bến Hải (vĩ tuyến 17) chỉ là giới tuyến quân sự tạm thời chờ tổng tuyển cử thống nhất sau 2 năm. Tuy nhiên, do sự can thiệp của Mỹ và chính quyền Ngô Đình Diệm từ chối hiệp thương, cầu Hiền Lương đã trở thành chứng nhân nỗi đau chia cắt Bắc – Nam kéo dài suốt 21 năm.',
    significance:
      'Biểu tượng của khát vọng thống nhất non sông mãnh liệt: "Nước Việt Nam là một, dân tộc Việt Nam là một. Sông có thể cạn, núi có thể mòn, song chân lý ấy không bao giờ thay đổi."',
    narration:
      'Cầu Hiền Lương bắc qua sông Bến Hải tại vĩ tuyến 17 là di tích đặc biệt ghi dấu nỗi đau chia cắt đất nước suốt 21 năm và ý chí sắt son đấu tranh thống nhất hai miền Nam – Bắc.',
  },
  {
    id: 'z3_truong_son_map',
    zoneId: 'zone3',
    kind: 'frame',
    category: 'Bản đồ chiến lược lịch sử',
    authenticity: 'Bản đồ tư liệu lưu trữ lịch sử',
    title: 'Bản đồ Tuyến vận tải chiến lược Đường Trường Sơn – Đường Hồ Chí Minh',
    date: 'Giai đoạn 1959–1975 (Xuất bản tư liệu năm 1990)',
    origin: 'History and Museums Division, USMC · Tư liệu lưu trữ (Wikimedia Commons)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_Trail_network_map.jpg',
    image: './assets/images/z3_truong_son_map.jpg',
    aspect: 960 / 1384,
    placement: { x: 0.0, y: 2.45, z: -18.14, rotY: Math.PI, width: 1.95 },
    description:
      'Thành lập ngày 19/5/1959 (Đoàn 559), hệ thống Đường Trường Sơn – Đường Hồ Chí Minh đã phát triển từ những lối mòn giao liên thành mạng lưới dài gần 20.000 km gồm 5 trục dọc, 21 trục ngang, hơn 1.400 km đường ống dẫn xăng dầu xuyên dãy Trường Sơn nối liền hậu phương lớn miền Bắc với các chiến trường miền Nam.',
    significance:
      'Huyết mạch chiến lược kỳ vĩ chi viện hơn 2 triệu lượt cán bộ, chiến sĩ và hàng triệu tấn vũ khí, lương thực, bảo đảm thắng lợi quyết định của cuộc kháng chiến chống Mỹ, cứu nước.',
    narration:
      'Bản đồ hệ thống Đường Trường Sơn – Đường Hồ Chí Minh cho thấy mạng lưới giao thông vận tải chiến lược dài gần 20 nghìn kilômét, cầu nối huyết mạch giữa hậu phương lớn miền Bắc và tiền tuyến lớn miền Nam.',
  },
  {
    id: 'z3_b52_1972',
    zoneId: 'zone3',
    kind: 'frame',
    category: 'Ảnh tư liệu chứng tích chiến tranh',
    authenticity: 'Ảnh chụp hiện vật chứng tích lịch sử tại thực địa',
    title: 'Xác máy bay B-52 tại hồ Hữu Tiệp — Chiến thắng "Điện Biên Phủ trên không" (12/1972)',
    date: 'Tháng 12/1972 (Ảnh chụp chứng tích tại Hà Nội năm 2012)',
    origin: 'Làng Ngọc Hà, Ba Đình, Hà Nội · Ảnh: calflier001 (Wikimedia Commons)',
    license: 'CC BY-SA 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:B52_WRECKAGE_B52_VICTORY_CENTRE_HUU_TIEP_LAKE_BA_DINH_DISTRICT_HANOI_FEB_2012_(6817999066).jpg',
    image: './assets/images/z3_b52_hanoi_1972.jpg',
    aspect: 960 / 722,
    placement: { x: 5.5, y: 2.4, z: -18.14, rotY: Math.PI, width: 2.6 },
    description:
      'Từ ngày 18 đến 29/12/1972, Mỹ mở chiến dịch tập kích đường không chiến lược Linebacker II dùng siêu pháo đài bay B-52 ném bom hủy diệt Hà Nội, Hải Phòng. Quân và dân miền Bắc đã chiến đấu quả cảm suốt 12 ngày đêm, bắn rơi 81 máy bay Mỹ, trong đó có 34 chiếc B-52 — một chiếc rơi ngay xuống hồ Hữu Tiệp (Ngọc Hà, Hà Nội) đêm 27/12/1972.',
    significance:
      'Đập tan uy thế không lực chiến lược Hoa Kỳ, trực tiếp buộc chính quyền Mỹ phải ngừng ném bom miền Bắc và trở lại bàn đàm phán ký Hiệp định Paris tháng 1/1973.',
    narration:
      'Xác máy bay chiến lược B-52 còn lưu giữ tại hồ Hữu Tiệp, Hà Nội là chứng tích sống động của chiến thắng 12 ngày đêm Điện Biên Phủ trên không tháng 12 năm 1972.',
  },
  {
    id: 'z3_paris_1973',
    zoneId: 'zone3',
    kind: 'frame',
    category: 'Ảnh tư liệu lịch sử gốc',
    authenticity: 'Tư liệu ảnh lịch sử gốc',
    title: 'Lễ ký Hiệp định Paris về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam',
    date: '27/01/1973',
    origin: 'Trung tâm Hội nghị Quốc tế Kléber, Paris · Ảnh: Robert L. Knudsen / NARA (Wikimedia Commons)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vietnam_peace_agreement_signing_(cropped).jpg',
    image: './assets/images/z3_paris_1973.jpg',
    aspect: 960 / 640,
    placement: { x: -6.0, y: 2.5, z: -37.86, rotY: 0, width: 2.8 },
    description:
      'Sau gần 5 năm đàm phán kiên trì (1968–1973) kết hợp giữa đấu tranh quân sự, chính trị và ngoại giao, ngày 27/1/1973 Hiệp định Paris được chính thức ký kết. Hoa Kỳ cam kết tôn trọng độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam, chấm dứt dính líu quân sự và rút toàn bộ quân đội viễn chinh về nước.',
    significance:
      'Hoàn thành mục tiêu chiến lược "đánh cho Mỹ cút", làm thay đổi căn bản so sánh lực lượng trên chiến trường có lợi cho cách mạng, mở đường tiến tới giải phóng hoàn toàn miền Nam.',
    narration:
      'Ngày 27 tháng 1 năm 1973, Hiệp định Paris chính thức được ký kết, buộc Hoa Kỳ chấm dứt chiến tranh và rút hết quân đội khỏi Việt Nam, mở ra thời cơ quyết định để tiến tới thống nhất đất nước.',
  },
  {
    id: 'z3_tank_843',
    zoneId: 'zone3',
    kind: 'frame',
    category: 'Ảnh hiện vật Bảo vật Quốc gia',
    authenticity: 'Ảnh chụp hiện vật gốc (Bảo vật Quốc gia)',
    title: 'Xe tăng T-54B số hiệu 843 — Biểu tượng Đại thắng mùa Xuân 1975',
    date: '30/04/1975 (Hiện vật gốc trưng bày tại Bảo tàng Lịch sử Quân sự Việt Nam)',
    origin: 'Bảo tàng Lịch sử Quân sự Việt Nam · Ảnh: Gary Todd (Wikimedia Commons)',
    license: 'CC0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:T-54_Tank_No._843_Used_in_1975_Victory_in_Saigon_(9732237015).jpg',
    image: './assets/images/z3_tank_843_1975.jpg',
    aspect: 960 / 640,
    placement: { x: 0.0, y: 2.55, z: -37.86, rotY: 0, width: 3.3 },
    description:
      'Trưa ngày 30/4/1975, xe tăng T-54B số hiệu 843 do Đại đội trưởng Bùi Quang Thận chỉ huy cùng xe tăng số hiệu 390 thuộc Lữ đoàn Xe tăng 203 (Quân đoàn 2) đã húc đổ cánh cổng sắt tiến vào Dinh Độc Lập. Đúng 11 giờ 30 phút, lá cờ Mặt trận Dân tộc Giải phóng miền Nam Việt Nam tung bay trên nóc Dinh Độc Lập.',
    significance:
      'Kết thúc thắng lợi trọn vẹn cuộc kháng chiến chống Mỹ, cứu nước kéo dài 21 năm, hoàn thành sự nghiệp giải phóng miền Nam, thống nhất đất nước.',
    narration:
      'Xe tăng T-54B số hiệu 843 — Bảo vật Quốc gia hiện lưu giữ tại Bảo tàng Lịch sử Quân sự Việt Nam — cùng xe tăng 390 đã tiến vào Dinh Độc Lập trưa ngày 30 tháng 4 năm 1975, khép lại trọn vẹn Chiến dịch Hồ Chí Minh lịch sử.',
  },
  {
    id: 'z3_hcm_map',
    zoneId: 'zone3',
    kind: 'frame',
    category: 'Bản đồ quân sự lịch sử',
    authenticity: 'Bản đồ diễn biến chiến dịch lịch sử',
    title: 'Bản đồ 5 cánh quân tiến công trong Chiến dịch Hồ Chí Minh (26–30/04/1975)',
    date: '26–30/04/1975',
    origin: 'Bản đồ chiến dịch Hồ Chí Minh · User:Ctmt (Wikimedia Commons)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:HCMCampaign.svg',
    image: './assets/images/z3_hcm_campaign_map.png',
    aspect: 960 / 1178,
    placement: { x: 6.0, y: 2.5, z: -37.86, rotY: 0, width: 2.2 },
    description:
      'Sau các đòn tiến công thần tốc giải phóng Tây Nguyên (Buôn Ma Thuột), Huế – Đà Nẵng và đập tan phòng tuyến Xuân Lộc, từ 17 giờ ngày 26/4/1975, 5 cánh quân chủ lực (Quân đoàn 1, 2, 3, 4 và Đoàn 232) đồng loạt đánh thẳng vào 5 mục tiêu trọng yếu tại nội đô Sài Gòn – Gia Định.',
    significance:
      'Đỉnh cao nghệ thuật chiến tranh nhân dân Việt Nam với phương châm "Thần tốc, táo bạo, bất ngờ, chắc thắng", giải phóng trọn vẹn thành phố Sài Gòn gần như nguyên vẹn.',
    narration:
      'Bản đồ tái hiện năm cánh quân chủ lực đồng loạt tiến công thần tốc vào các mục tiêu đầu não tại Sài Gòn từ ngày 26 đến trưa ngày 30 tháng 4 năm 1975 trong Chiến dịch Hồ Chí Minh lịch sử.',
  },
  {
    id: 'model_tank_843',
    zoneId: 'zone3',
    kind: 'model3d',
    modelType: 'tank_843',
    category: 'Hiện vật quân sự tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Xe tăng T-54B số hiệu 843 (Mô hình 3D tái dựng)',
    date: 'Nguyên mẫu lịch sử ngày 30/04/1975',
    origin: 'Mô hình 3D tái dựng theo Bảo vật Quốc gia Xe tăng T-54B số hiệu 843 (Lữ đoàn 203)',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: 0.0, y: 0, z: -28.0, rotY: 0.35, pedestalW: 3.6, pedestalD: 2.3, pedestalH: 0.62 },
    description:
      'Mô hình 3D tái dựng chi tiết xe tăng hạng trung T-54B mang số hiệu 843 với pháo nòng xoắn 100mm, tháp pháo đúc hình bán cầu, 5 cặp bánh chịu nặng và lá cờ nửa đỏ nửa xanh sao vàng của Mặt trận Dân tộc Giải phóng phấp phới trên ăng-ten.',
    significance:
      'Hình ảnh bất tử trong ký ức dân tộc về trưa 30/4/1975 lịch sử, đánh dấu ngày non sông liền một dải, mở ra kỷ nguyên cả nước đi lên xây dựng và bảo vệ Tổ quốc Việt Nam thống nhất.',
    narration:
      'Đây là mô hình 3D tái dựng chiếc xe tăng T-54B mang số hiệu 843 của Lữ đoàn Xe tăng 203, một trong hai xe tăng đầu tiên tiến vào Dinh Độc Lập trưa ngày 30 tháng 4 năm 1975.',
  },
  {
    id: 'model_sam2',
    zoneId: 'zone3',
    kind: 'model3d',
    modelType: 'sam2',
    category: 'Hiện vật phòng không tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Bệ phóng Tên lửa Phòng không SAM-2 (Mô hình 3D tái dựng)',
    date: '12 ngày đêm tháng 12/1972',
    origin: 'Tái dựng minh họa tổ hợp tên lửa phòng không S-75 Dvina (SAM-2) bảo vệ bầu trời Hà Nội',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: 6.0, y: 0, z: -22.8, rotY: -2.2, pedestalW: 2.4, pedestalD: 1.7, pedestalH: 0.68 },
    description:
      'Mô hình 3D tái dựng đạn tên lửa phòng không hai tầng SAM-2 đặt trên bệ phóng xoay. Trong chiến dịch 12 ngày đêm cuối năm 1972, bộ đội Tên lửa Phòng không Việt Nam đã cải tiến kỹ thuật chống nhiễu, sáng tạo cách đánh "vạch nhiễu tìm thù", lập công bắn rơi 29 trên tổng số 34 chiếc B-52.',
    significance:
      'Khẳng định trí tuệ, bản lĩnh làm chủ vũ khí hiện đại của Quân chủng Phòng không – Không quân trong cuộc bảo vệ hậu phương lớn miền Bắc.',
    narration:
      'Mô hình 3D tái dựng bệ phóng tên lửa phòng không SAM-2 — lực lượng nòng cốt của bộ đội Phòng không Việt Nam đã sáng tạo cách đánh vạch nhiễu tìm thù, bắn rơi hàng chục siêu pháo đài bay B-52 tháng 12 năm 1972.',
  },
  {
    id: 'model_xe_tai_truong_son',
    zoneId: 'zone3',
    kind: 'model3d',
    modelType: 'xe_tai_truong_son',
    category: 'Hiện vật vận tải quân sự tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Xe tải vận tải quân sự Trường Sơn ZIL-157 (Mô hình 3D tái dựng)',
    date: 'Giai đoạn 1965 – 1975',
    origin: 'Tái dựng minh họa xe vận tải quân sự 3 cầu của Bộ đội Trường Sơn – Đoàn 559',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: -5.2, y: 0, z: -22.6, rotY: 2.55, pedestalW: 2.5, pedestalD: 1.5, pedestalH: 0.68 },
    description:
      'Mô hình 3D tái dựng chiếc xe tải quân sự ba cầu chủ động mang khung bạt dã chiến — phương tiện chủ lực của hàng vạn chiến sĩ lái xe Trường Sơn vượt mưa bom bão đạn, đèo dốc hiểm trở vận chuyển vũ khí, đạn dược và lương thực vào chiến trường miền Nam.',
    significance:
      'Gắn liền với hình tượng bất hủ trong thơ ca kháng chiến về "Tiểu đội xe không kính" và ý chí thép "Xẻ dọc Trường Sơn đi cứu nước".',
    narration:
      'Mô hình 3D tái dựng xe tải quân sự ZIL-157 của Bộ đội Trường Sơn. Hàng nghìn chuyến xe như thế này đã ngày đêm vượt trọng điểm bom đạn, giữ vững mạch máu chi viện từ hậu phương miền Bắc vào tiền tuyến miền Nam.',
  },
  {
    id: 'model_mig21_4324',
    zoneId: 'zone3',
    kind: 'model3d',
    modelType: 'mig21_4324',
    category: 'Hiện vật không quân tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Máy bay tiêm kích MiG-21 số hiệu 4324 (Mô hình 3D tái dựng)',
    date: 'Giai đoạn 1967 – 1972',
    origin: 'Tái dựng minh họa Bảo vật Quốc gia máy bay MiG-21 số hiệu 4324 của Trung đoàn Không quân 921',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: 5.2, y: 0, z: -33.2, rotY: -2.4, pedestalW: 2.4, pedestalD: 1.9, pedestalH: 0.68 },
    description:
      'Mô hình 3D tái dựng máy bay tiêm kích cánh tam giác siêu âm MiG-21 trong tư thế xuất kích bảo vệ bầu trời. Chiếc MiG-21 số hiệu 4324 nguyên mẫu đã được 9 phi công Việt Nam điều khiển xuất kích lập công bắn rơi 14 máy bay Mỹ và được công nhận là Bảo vật Quốc gia.',
    significance:
      'Biểu tượng cho trí tuệ, lòng quả cảm và nghệ thuật không chiến sáng tạo của Không quân nhân dân Việt Nam trong chiến tranh bảo vệ miền Bắc.',
    narration:
      'Mô hình 3D tái dựng máy bay tiêm kích MiG-21 số hiệu 4324 của Trung đoàn Không quân 921. Chiếc máy bay nguyên mẫu đã cùng các phi công anh hùng lập chiến công bắn rơi 14 máy bay địch bảo vệ bầu trời Tổ quốc.',
  },

  // =========================================================================
  // KHU 4: CHIẾN TRANH BẢO VỆ TỔ QUỐC SAU NĂM 1975
  // =========================================================================
  {
    id: 'z4_ba_chuc',
    zoneId: 'zone4',
    kind: 'frame',
    category: 'Ảnh tư liệu di tích lịch sử',
    authenticity: 'Ảnh chụp di tích lịch sử quốc gia',
    title: 'Di tích Nhà mồ Ba Chúc — Chứng tích chiến tranh bảo vệ biên giới Tây Nam',
    date: 'Tháng 4/1978 (Ảnh chụp khu di tích năm 2014)',
    origin: 'Thị trấn Ba Chúc, Tri Tôn, An Giang · Ảnh: Bem photography (Wikimedia Commons)',
    license: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Nh%C3%A0_m%E1%BB%93_Ba_Ch%C3%BAc_-_12814238283.jpg',
    image: './assets/images/z4_ba_chuc_1978.jpg',
    aspect: 960 / 638,
    placement: { x: 21.2, y: 2.38, z: -37.86, rotY: 0, width: 2.7 },
    description:
      'Từ tháng 5/1975 đến cuối năm 1978, tập đoàn Khmer Đỏ (Pol Pot – Ieng Sary) liên tục xua quân xâm lấn toàn tuyến biên giới Tây Nam Việt Nam, tàn sát dã man đồng bào vùng biên, điển hình là vụ thảm sát 3.157 thường dân vô tội tại xã Ba Chúc (An Giang) tháng 4/1978.',
    significance:
      'Chứng tích đau thương khẳng định tính chính nghĩa bắt buộc của cuộc chiến tranh tự vệ bảo vệ biên giới Tây Nam của quân và dân Việt Nam.',
    narration:
      'Khu di tích Nhà mồ Ba Chúc tại An Giang là chứng tích đau thương ghi dấu tội ác của tập đoàn Khmer Đỏ xâm phạm biên giới Tây Nam tháng 4 năm 1978, buộc quân và dân ta phải đứng lên chiến đấu tự vệ chính đáng.',
  },
  {
    id: 'z4_southwest_map',
    zoneId: 'zone4b',
    kind: 'frame',
    category: 'Bản đồ quân sự lịch sử',
    authenticity: 'Bản đồ diễn biến chiến dịch lịch sử',
    title: 'Bản đồ Phản công bảo vệ biên giới Tây Nam & Giúp nhân dân Campuchia (1978–1979)',
    date: 'Tháng 12/1978 – 01/1979',
    origin: 'Bản đồ chiến dịch biên giới Tây Nam · User:BorysMapping (Wikimedia Commons)',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vietnamese_invasion_of_Cambodia.png',
    image: './assets/images/z4_southwest_map.png',
    aspect: 960 / 867,
    placement: { x: 27.0, y: 2.5, z: -59.86, rotY: 0, width: 2.8 },
    description:
      'Thực hiện quyền tự vệ chính đáng và đáp lời kêu gọi khẩn thiết của Mặt trận Đoàn kết Dân tộc Cứu nước Campuchia, từ cuối tháng 12/1978 quân tình nguyện Việt Nam đã đánh tan lực lượng xâm lược của Khmer Đỏ, phối hợp cùng lực lượng cách mạng Campuchia giải phóng thủ đô Phnom Penh ngày 7/1/1979.',
    significance:
      'Bảo vệ vững chắc chủ quyền biên giới Tây Nam của Tổ quốc, đồng thời hoàn thành nghĩa vụ quốc tế cao cả giúp nhân dân Campuchia thoát khỏi thảm họa diệt chủng Pol Pot.',
    narration:
      'Bản đồ thể hiện các hướng phản công cuối năm 1978 đầu năm 1979, vừa bảo vệ trọn vẹn chủ quyền biên giới Tây Nam Tổ quốc, vừa giúp nhân dân Campuchia lật đổ chế độ diệt chủng ngày 7 tháng 1 năm 1979.',
  },
  {
    id: 'z4_north_dc6',
    zoneId: 'zone4',
    kind: 'frame',
    category: 'Ảnh tư liệu lịch sử gốc',
    authenticity: 'Tư liệu ảnh lịch sử gốc',
    title: 'Chuyển quân chi viện bảo vệ biên giới phía Bắc (Tháng 2/1979)',
    date: '17/02/1979',
    origin: 'Cục Hàng không Việt Nam · Lưu trữ Wikimedia Commons',
    license: 'CC BY 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:DC_-_6_c%E1%BB%A7a_H%C3%A0ng_Kh%C3%B4ng_Vi%E1%BB%87t_Nam_tham_gia_ch%E1%BB%9F_b%E1%BB%99_%C4%91%E1%BB%99i_b%E1%BA%A3o_v%E1%BB%87_bi%C3%AAn_gi%E1%BB%9Bi_ph%C3%ADa_B%E1%BA%AFc_n%C4%83m_1979.png',
    image: './assets/images/z4_north_1979_dc6.png',
    aspect: 960 / 485,
    placement: { x: 32.0, y: 2.38, z: -37.86, rotY: 0, width: 3.1 },
    description:
      'Rạng sáng ngày 17/2/1979, cuộc chiến tranh biên giới phía Bắc bùng nổ trên toàn tuyến 6 tỉnh từ Quảng Ninh đến Lai Châu. Cùng với lực lượng bộ đội địa phương, công an nhân dân vũ trang và dân quân tự vệ chiến đấu kiên cường ngay từ giờ đầu, cả nước khẩn trương tổng động viên, cơ động lực lượng bằng đường bộ, đường sắt và cầu hàng không chi viện kịp thời cho tiền tuyến phía Bắc.',
    significance:
      'Thể hiện tinh thần sẵn sàng chiến đấu, ý chí "Cả nước chung lòng bảo vệ từng tấc đất biên cương của Tổ quốc" trong thời khắc cam go sau năm 1975.',
    narration:
      'Ảnh tư liệu ngày 17 tháng 2 năm 1979 ghi lại cảnh máy bay vận tải DC-6 của Hàng không Việt Nam cơ động chuyển quân chi viện khẩn cấp cho mặt trận bảo vệ biên giới phía Bắc.',
  },
  {
    id: 'z4_north_map',
    zoneId: 'zone4',
    kind: 'frame',
    category: 'Bản đồ quân sự lịch sử',
    authenticity: 'Bản đồ địa bàn chiến sự lịch sử',
    title: 'Bản đồ Toàn tuyến Chiến tranh bảo vệ biên giới phía Bắc (2–3/1979)',
    date: '17/02 – 18/03/1979',
    origin: 'Bản đồ chiến sự biên giới phía Bắc 1979 · Axuanwei (Wikimedia Commons)',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sino_Vietnamese_War_1979_map_english.svg',
    image: './assets/images/z4_north_1979_map.png',
    aspect: 960 / 1362,
    placement: { x: 35.86, y: 2.45, z: -33.6, rotY: -Math.PI / 2, width: 1.9 },
    description:
      'Bản đồ thể hiện các hướng phòng ngự anh dũng của quân và dân 6 tỉnh biên giới phía Bắc (Quảng Ninh, Lạng Sơn, Cao Bằng, Hà Tuyên, Hoàng Liên Sơn, Lai Châu) trong tháng 2–3/1979, tiếp nối bằng những năm tháng kiên cường giữ từng điểm cao tại Vị Xuyên (Hà Giang) giai đoạn 1984–1989.',
    significance:
      'Khẳng định khí phách quật cường của quân dân Việt Nam bảo vệ trọn vẹn chủ quyền biên giới phía Bắc thiêng liêng của Tổ quốc.',
    narration:
      'Bản đồ toàn tuyến biên giới phía Bắc tháng 2 và tháng 3 năm 1979 thể hiện các hướng phòng ngự kiên cường của quân và dân 6 tỉnh biên giới từ Quảng Ninh, Lạng Sơn, Cao Bằng đến Lào Cai, Lai Châu.',
  },
  {
    id: 'z4_truong_sa',
    zoneId: 'zone4',
    kind: 'frame',
    category: 'Ảnh tư liệu chủ quyền biển đảo',
    authenticity: 'Ảnh chụp thực tế địa danh chủ quyền',
    title: 'Cột mốc chủ quyền trên đảo Trường Sa Lớn — Quần đảo Trường Sa',
    date: 'Quần đảo Trường Sa, tỉnh Khánh Hòa (Ảnh chụp năm 2024)',
    origin: 'Đảo Trường Sa Lớn · Ảnh: Tôi Yêu Biển Đảo Quê Hương (Wikimedia Commons)',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:C%E1%BB%99t_m%E1%BB%91c_%C4%91%E1%BA%A3o_Tr%C6%B0%E1%BB%9Dng_Sa_L%E1%BB%9Bn.jpg',
    image: './assets/images/z4_truong_sa_marker.jpg',
    aspect: 960 / 1280,
    placement: { x: 35.86, y: 2.45, z: -28.0, rotY: -Math.PI / 2, width: 1.95 },
    description:
      'Ngay từ tháng 4/1975, Hải quân nhân dân Việt Nam đã kịp thời giải phóng và tiếp quản các đảo thuộc quần đảo Trường Sa. Trải qua nhiều thập kỷ, cán bộ, chiến sĩ và nhân dân trên quần đảo Trường Sa cùng hệ thống Nhà giàn DK1 luôn ngày đêm canh giữ, xây dựng và khẳng định chủ quyền không thể tách rời của Việt Nam đối với hai quần đảo Hoàng Sa và Trường Sa.',
    significance:
      'Cột mốc chủ quyền mang tọa độ địa lý 08°38\'30" vĩ Bắc, 111°55\'55" kinh Đông là lời khẳng định bất diệt về chủ quyền biển đảo thiêng liêng của Tổ quốc Việt Nam.',
    narration:
      'Cột mốc chủ quyền trên đảo Trường Sa Lớn khắc rõ tọa độ địa lý cùng quốc huy và trống đồng Đông Sơn, là biểu tượng thiêng liêng khẳng định chủ quyền bất khả xâm phạm của Việt Nam trên Biển Đông.',
  },
  {
    id: 'z4_gac_ma',
    zoneId: 'zone4',
    kind: 'frame',
    category: 'Ảnh công trình tưởng niệm lịch sử',
    authenticity: 'Ảnh chụp khu tưởng niệm lịch sử',
    title: 'Khu tưởng niệm 64 chiến sĩ Gạc Ma — "Vòng tròn bất tử" (14/03/1988)',
    date: 'Sự kiện ngày 14/03/1988 (Ảnh khu tưởng niệm năm 2024)',
    origin: 'Cam Lâm, Khánh Hòa · Ảnh: Vinhtantran (Wikimedia Commons)',
    license: 'CC BY 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gac_Ma_Fallen_Soldiers_Memorial,_Back.jpg',
    image: './assets/images/z4_gac_ma_memorial.jpg',
    aspect: 960 / 640,
    placement: { x: 35.86, y: 2.4, z: -22.4, rotY: -Math.PI / 2, width: 2.7 },
    description:
      'Sáng ngày 14/3/1988, trong khi làm nhiệm vụ bảo vệ chủ quyền tại bãi đá Gạc Ma thuộc quần đảo Trường Sa, 64 cán bộ, chiến sĩ Hải quân nhân dân Việt Nam đã nắm tay nhau kết thành "Vòng tròn bất tử" bảo vệ lá cờ Tổ quốc đến hơi thở cuối cùng, với lời thề bất diệt của Thiếu úy Trần Văn Phương: "Thà hy sinh chứ không chịu mất đảo".',
    significance:
      'Tượng đài bất tử về lòng trung thành và ý chí kiên cường bảo vệ chủ quyền biển đảo Tổ quốc của các thế hệ người Việt Nam.',
    narration:
      'Khu tưởng niệm chiến sĩ Gạc Ma tại Khánh Hòa ghi tạc sự hy sinh anh dũng của 64 cán bộ, chiến sĩ Hải quân nhân dân Việt Nam ngày 14 tháng 3 năm 1988 trong Vòng tròn bất tử bảo vệ chủ quyền quần đảo Trường Sa.',
  },
  {
    id: 'model_cot_moc_truong_sa',
    zoneId: 'zone4',
    kind: 'model3d',
    modelType: 'cot_moc_truong_sa',
    category: 'Công trình biểu tượng tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Cột mốc Chủ quyền Đảo Trường Sa (Mô hình 3D tái dựng)',
    date: 'Biểu tượng chủ quyền biển đảo Việt Nam',
    origin: 'Tái dựng theo Cột mốc chủ quyền đảo Trường Sa Lớn (tọa độ 08°38\'30"N – 111°55\'55"E)',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: 27.0, y: 0, z: -28.0, rotY: -Math.PI / 4, pedestalW: 2.0, pedestalD: 2.0, pedestalH: 0.55 },
    description:
      'Mô hình 3D tái dựng cột mốc chủ quyền hình tháp bốn mặt với ngôi sao vàng năm cánh trên nền đỏ thẫm, mặt trống đồng Đông Sơn đúc nổi ở phần đế đá hoa cương và tọa độ địa lý đảo Trường Sa Lớn.',
    significance:
      'Kết tinh truyền thống lịch sử hàng nghìn năm dựng nước và giữ nước với quyết tâm bảo vệ trọn vẹn chủ quyền biển, đảo thiêng liêng của Tổ quốc.',
    narration:
      'Mô hình 3D tái dựng Cột mốc chủ quyền đảo Trường Sa với bệ đá hoa cương gắn họa tiết trống đồng Đông Sơn và ngôi sao vàng năm cánh vươn cao giữa Biển Đông.',
  },
  {
    id: 'model_cot_moc_bien_gioi',
    zoneId: 'zone4',
    kind: 'model3d',
    modelType: 'cot_moc_bien_gioi',
    category: 'Hiện vật biểu tượng tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Cột mốc Chủ quyền Biên giới Quốc gia (Mô hình 3D tái dựng)',
    date: 'Giai đoạn bảo vệ và phân giới cắm mốc biên giới đất liền',
    origin: 'Tái dựng minh họa cột mốc đá hoa cương chủ quyền biên giới quốc gia Việt Nam',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: 22.2, y: 0, z: -32.8, rotY: 0.5, pedestalW: 1.4, pedestalD: 1.4, pedestalH: 0.72 },
    description:
      'Mô hình tái dựng cột mốc biên giới quốc gia bằng đá hoa cương khắc dòng chữ "VIỆT NAM" và Quốc huy nước Cộng hòa xã hội chủ nghĩa Việt Nam, tượng trưng cho đường biên giới hòa bình, hữu nghị nhưng bất khả xâm phạm được giữ gìn bằng xương máu của bao thế hệ chiến sĩ.',
    significance:
      'Nhắc nhở các thế hệ hôm nay tri ân công lao của quân và dân đã anh dũng chiến đấu bảo vệ biên giới Tây Nam và biên giới phía Bắc sau năm 1975.',
    narration:
      'Mô hình 3D tái dựng cột mốc chủ quyền biên giới quốc gia bằng đá hoa cương, biểu tượng cho từng tấc đất biên cương thiêng liêng đã được quân và dân ta kiên cường gìn giữ.',
  },
  {
    id: 'model_nha_gian_dk1',
    zoneId: 'zone4',
    kind: 'model3d',
    modelType: 'nha_gian_dk1',
    category: 'Công trình biển đảo tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Nhà giàn DK1 trên thềm lục địa phía Nam (Mô hình 3D tái dựng)',
    date: 'Xây dựng từ tháng 07/1989',
    origin: 'Tái dựng minh họa Cụm Kinh tế – Khoa học – Dịch vụ DK1 trên các bãi đá ngầm thềm lục địa phía Nam',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: 31.6, y: 0, z: -22.8, rotY: -2.4, pedestalW: 1.9, pedestalD: 1.7, pedestalH: 0.72 },
    description:
      'Mô hình 3D tái dựng công trình Nhà giàn DK1 đứng vững trên các chân đế thép giữa trùng khơi Biển Đông, gồm khu nhà chỉ huy, sân đỗ trực thăng và cột cờ Tổ quốc. Kể từ năm 1989, các thế hệ cán bộ chiến sĩ Tiểu đoàn DK1 đã bám trụ kiên cường trước bão tố để bảo vệ thềm lục địa phía Nam.',
    significance:
      'Những "cột mốc sống" bằng thép và ý chí con người khẳng định chủ quyền, quyền chủ quyền của Việt Nam trên thềm lục địa phía Nam Tổ quốc.',
    narration:
      'Mô hình 3D tái dựng Nhà giàn DK1 hiên ngang giữa Biển Đông. Từ năm 1989 đến nay, hệ thống nhà giàn DK1 luôn là những cột mốc thép vững chãi khẳng định chủ quyền Việt Nam trên thềm lục địa phía Nam.',
  },
  {
    id: 'model_gac_ma_monument',
    zoneId: 'zone4',
    kind: 'model3d',
    modelType: 'gac_ma_monument',
    category: 'Công trình tưởng niệm tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Tượng đài "Vòng tròn bất tử" Gạc Ma 14/3/1988 (Mô hình 3D tái dựng)',
    date: 'Tưởng niệm sự kiện ngày 14/03/1988',
    origin: 'Tái dựng minh họa cụm tượng đài tưởng niệm 64 liệt sĩ Hải quân nhân dân Việt Nam tại đảo Gạc Ma',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: 22.4, y: 0, z: -22.8, rotY: 0.8, pedestalW: 1.8, pedestalD: 1.8, pedestalH: 0.72 },
    description:
      'Mô hình 3D tái hiện hình tượng các chiến sĩ Hải quân đứng thành vòng tròn ôm lấy lá cờ Tổ quốc dưới vòm đài tưởng niệm trắng, khắc ghi khí phách bất khuất của 64 anh hùng liệt sĩ hy sinh tại bãi đá Gạc Ma thuộc quần đảo Trường Sa ngày 14/3/1988.',
    significance:
      'Bản anh hùng ca bất tử giáo dục truyền thống yêu nước và trách nhiệm bảo vệ chủ quyền biển đảo thiêng liêng cho mọi thế hệ người Việt Nam.',
    narration:
      'Mô hình 3D tái dựng Tượng đài Vòng tròn bất tử Gạc Ma, tưởng nhớ 64 cán bộ chiến sĩ Hải quân nhân dân Việt Nam đã anh dũng hy sinh ngày 14 tháng 3 năm 1988 để bảo vệ lá cờ Tổ quốc trên đảo Gạc Ma.',
  },

  // =========================================================================
  // KHU 5: VIỆT NAM TỪ NĂM 1986 ĐẾN NAY
  // =========================================================================
  {
    id: 'z5_quoc_hoi',
    zoneId: 'zone5',
    kind: 'frame',
    category: 'Ảnh tư liệu kiến trúc – chính trị',
    authenticity: 'Ảnh chụp công trình thực tế',
    title: 'Tòa nhà Quốc hội Việt Nam — Dấu ấn Đổi mới và Nhà nước pháp quyền',
    date: 'Đổi mới từ Đại hội VI (12/1986) · Khánh thành Nhà Quốc hội năm 2014',
    origin: 'Quảng trường Ba Đình, Hà Nội · Ảnh: Christophe95 (Wikimedia Commons)',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:National_Assembly_Building_of_Vietnam_1.jpg',
    image: './assets/images/z5_quoc_hoi.jpg',
    aspect: 960 / 720,
    placement: { x: 35.86, y: 2.42, z: -5.5, rotY: -Math.PI / 2, width: 2.8 },
    description:
      'Bắt đầu từ Đại hội VI của Đảng (12/1986), công cuộc Đổi mới toàn diện đã tạo ra bước ngoặt lịch sử: xóa bỏ cơ chế bao cấp, phát triển kinh tế nhiều thành phần, hoàn thiện thể chế Nhà nước pháp quyền xã hội chủ nghĩa của nhân dân, do nhân dân và vì nhân dân.',
    significance:
      'Tòa nhà Quốc hội mới bên Quảng trường Ba Đình kết hợp hài hòa giữa hình tượng "trời tròn, đất vuông" truyền thống và kiến trúc hiện đại, thể hiện bản lĩnh đổi mới và khát vọng phát triển đất nước.',
    narration:
      'Công cuộc Đổi mới khởi xướng từ Đại hội VI năm 1986 đã đưa đất nước vượt qua khủng hoảng, không ngừng hoàn thiện Nhà nước pháp quyền xã hội chủ nghĩa với biểu tượng là Tòa nhà Quốc hội bên Quảng trường Ba Đình.',
  },
  {
    id: 'z5_nhat_tan',
    zoneId: 'zone5',
    kind: 'frame',
    category: 'Ảnh tư liệu hạ tầng hiện đại',
    authenticity: 'Ảnh chụp công trình thực tế',
    title: 'Cầu Nhật Tân (Hà Nội) — Hạ tầng giao thông thời kỳ Công nghiệp hóa, Hiện đại hóa',
    date: 'Khánh thành tháng 01/2015 (Ảnh chụp năm 2022)',
    origin: 'Sông Hồng, Hà Nội · Ảnh: Ltn12345 (Wikimedia Commons)',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Nhat_Tan_Bridge,_Hanoi,_Vietnam_32.jpg',
    image: './assets/images/z5_nhat_tan_bridge.jpg',
    aspect: 960 / 720,
    placement: { x: 35.86, y: 2.42, z: 0.0, rotY: -Math.PI / 2, width: 2.8 },
    description:
      'Cầu dây văng nhiều nhịp lớn nhất Việt Nam với 5 trụ tháp tượng trưng cho 5 cửa ô Thủ đô nối liền trung tâm Hà Nội với cảng hàng không quốc tế Nội Bài. Cùng hệ thống cao tốc Bắc – Nam, cảng biển nước sâu và lưới điện 500kV, hạ tầng quốc gia đã có bước phát triển vượt bậc.',
    significance:
      'Minh chứng sinh động cho thành tựu xây dựng kết cấu hạ tầng đồng bộ, thúc đẩy tăng trưởng kinh tế và nâng cao đời sống nhân dân trong thời kỳ Đổi mới.',
    narration:
      'Cầu Nhật Tân bắc qua sông Hồng với năm trụ tháp biểu trưng cho năm cửa ô Hà Nội là công trình hạ tầng hiện đại tiêu biểu cho thành tựu công nghiệp hóa, hiện đại hóa đất nước.',
  },
  {
    id: 'z5_hcmc_skyline',
    zoneId: 'zone5',
    kind: 'frame',
    category: 'Ảnh tư liệu phát triển kinh tế – đô thị',
    authenticity: 'Ảnh chụp thực tế đô thị hiện đại',
    title: 'Diện mạo đô thị hiện đại TP. Hồ Chí Minh — Thành tựu gần 40 năm Đổi mới',
    date: 'Ảnh chụp năm 2024',
    origin: 'TP. Hồ Chí Minh, Việt Nam · Ảnh: lumoplank (Wikimedia Commons)',
    license: 'CC0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_City_-_Saigon1324.jpg',
    image: './assets/images/z5_hcmc_skyline.jpg',
    aspect: 960 / 640,
    placement: { x: 35.86, y: 2.42, z: 5.5, rotY: -Math.PI / 2, width: 2.9 },
    description:
      'Sau gần 4 thập kỷ Đổi mới, quy mô nền kinh tế Việt Nam tăng trưởng mạnh mẽ, vươn lên nhóm các nền kinh tế năng động hàng đầu châu Á, tỷ lệ hộ nghèo giảm sâu, kim ngạch xuất nhập khẩu vượt mốc hàng trăm tỷ USD và diện mạo các đô thị lớn như Hà Nội, TP. Hồ Chí Minh, Đà Nẵng đổi thay ngoạn mục.',
    significance:
      'Khẳng định tính đúng đắn của đường lối Đổi mới: kinh tế phát triển đi đôi với tiến bộ, công bằng xã hội và giữ vững ổn định chính trị.',
    narration:
      'Đô thị hiện đại Thành phố Hồ Chí Minh rực sáng bên sông Sài Gòn phản ánh sinh động thành tựu tăng trưởng kinh tế và nâng cao vị thế quốc gia sau gần bốn mươi năm thực hiện công cuộc Đổi mới.',
  },
  {
    id: 'z5_apec_2017',
    zoneId: 'zone5',
    kind: 'frame',
    category: 'Ảnh tư liệu đối ngoại – hội nhập',
    authenticity: 'Ảnh tư liệu sự kiện ngoại giao chính thức',
    title: 'Tuần lễ Cấp cao APEC 2017 tại Đà Nẵng — Dấu ấn Hội nhập Quốc tế',
    date: '10/11/2017',
    origin: 'Đà Nẵng, Việt Nam · Ảnh tư liệu hội nghị APEC 2017 (Wikimedia Commons)',
    license: 'CC BY 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:2017_APEC_Vietnam_Leaders_Group_Photo.jpg',
    image: './assets/images/z5_apec_2017.jpg',
    aspect: 960 / 592,
    placement: { x: 31.0, y: 2.4, z: 9.86, rotY: Math.PI, width: 3.1 },
    description:
      'Từ phá thế bao vây cấm vận đến gia nhập ASEAN (1995), APEC (1998), WTO (2007), ký kết nhiều hiệp định thương mại tự do thế hệ mới và thiết lập quan hệ đối tác chiến lược toàn diện với nhiều cường quốc, Việt Nam đã đăng cai thành công APEC 2006, APEC 2017, đảm nhiệm xuất sắc vai trò Chủ tịch ASEAN và Ủy viên không thường trực Hội đồng Bảo an Liên Hợp Quốc.',
    significance:
      'Thực hiện nhất quán đường lối đối ngoại độc lập, tự chủ, đa phương hóa, đa dạng hóa; Việt Nam là bạn, là đối tác tin cậy và là thành viên tích cực, có trách nhiệm của cộng đồng quốc tế.',
    narration:
      'Tuần lễ Cấp cao APEC năm 2017 tại Đà Nẵng là dấu ấn nổi bật trong tiến trình chủ động, tích cực hội nhập quốc tế toàn diện và nâng cao vị thế ngoại giao của Việt Nam trên trường quốc tế.',
  },
  {
    id: 'z5_navy_011',
    zoneId: 'zone5',
    kind: 'frame',
    category: 'Ảnh tư liệu quốc phòng hiện đại',
    authenticity: 'Ảnh chụp thực tế lực lượng Hải quân nhân dân Việt Nam',
    title: 'Tàu hộ vệ tên lửa 011 Đinh Tiên Hoàng — Hiện đại hóa Quốc phòng bảo vệ biển đảo',
    date: 'Biên chế từ năm 2011 (Ảnh chụp năm 2021)',
    origin: 'Lữ đoàn 162, Vùng 4 Hải quân · Ảnh: JMSDF (Wikimedia Commons)',
    license: 'CC BY 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vietnam_People%27s_Navy_Ship_011_%27%C4%90inh_Ti%C3%AAn_Ho%C3%A0ng%27_(Project_11661E_Gepard_3.9).jpg',
    image: './assets/images/z5_navy_011.jpg',
    aspect: 960 / 640,
    placement: { x: 23.0, y: 2.4, z: 9.86, rotY: Math.PI, width: 3.0 },
    description:
      'Trong thời kỳ mới, Việt Nam kiên định chính sách quốc phòng hòa bình, tự vệ, xây dựng Quân đội nhân dân cách mạng, chính quy, tinh nhuệ, từng bước hiện đại — trong đó Hải quân, Phòng không – Không quân, Cảnh sát biển tiến thẳng lên hiện đại với các lớp tàu hộ vệ tên lửa Gepard 3.9 (011 Đinh Tiên Hoàng, 012 Lý Thái Tổ, 015 Trần Hưng Đạo, 016 Quang Trung) và tàu ngầm Kilo 636.',
    significance:
      'Bảo vệ vững chắc độc lập, chủ quyền, thống nhất, toàn vẹn lãnh thổ và chủ quyền biển đảo bằng sức mạnh tổng hợp của nền quốc phòng toàn dân, giữ vững môi trường hòa bình để phát triển đất nước.',
    narration:
      'Tàu hộ vệ tên lửa 011 Đinh Tiên Hoàng của Hải quân nhân dân Việt Nam là hình ảnh tiêu biểu cho tiến trình hiện đại hóa quốc phòng, sẵn sàng bảo vệ vững chắc chủ quyền biển đảo và thềm lục địa thiêng liêng của Tổ quốc.',
  },
  {
    id: 'model_tau_011',
    zoneId: 'zone5',
    kind: 'model3d',
    modelType: 'tau_011',
    category: 'Mô hình khí tài hiện đại 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Tàu Hộ vệ Tên lửa 011 Đinh Tiên Hoàng (Mô hình 3D tái dựng)',
    date: 'Biên chế Hải quân nhân dân Việt Nam từ năm 2011',
    origin: 'Mô hình 3D tái dựng lớp tàu hộ vệ tên lửa Gepard 3.9 số hiệu 011 Đinh Tiên Hoàng',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: 27.0, y: 0, z: 0.4, rotY: -Math.PI / 2, pedestalW: 3.2, pedestalD: 1.4, pedestalH: 0.82, glassCase: true },
    description:
      'Mô hình 3D tái dựng tàu hộ vệ tên lửa 011 Đinh Tiên Hoàng trong tủ kính bảo tàng với thân tàu thiết kế giảm bộc lộ radar, pháo hạm tự động mũi tàu, bệ phóng tên lửa hành trình chống hạm, cột radar và sàn đáp trực thăng săn ngầm phía đuôi.',
    significance:
      'Thể hiện năng lực làm chủ trang bị kỹ thuật quân sự hiện đại và tinh thần bảo vệ Tổ quốc từ sớm, từ xa trên hướng biển.',
    narration:
      'Mô hình 3D tái dựng tàu hộ vệ tên lửa 011 Đinh Tiên Hoàng thuộc Vùng 4 Hải quân, biểu trưng cho sức mạnh hiện đại hóa quốc phòng bảo vệ vững chắc chủ quyền biển đảo Tổ quốc.',
  },
  {
    id: 'model_hoi_nhap',
    zoneId: 'zone5',
    kind: 'model3d',
    modelType: 'hoi_nhap',
    category: 'Tác phẩm biểu tượng tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Biểu tượng Việt Nam Đổi mới & Hội nhập Quốc tế (Mô hình 3D tái dựng)',
    date: '1986 – Nay',
    origin: 'Tác phẩm điêu khắc 3D biểu trưng cho khát vọng phát triển phồn vinh, hội nhập toàn cầu',
    license: 'Mô hình 3D gốc của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: 22.4, y: 0, z: 5.2, rotY: 0, pedestalW: 1.5, pedestalD: 1.5, pedestalH: 0.88 },
    description:
      'Tác phẩm mô hình 3D kết hợp đài sen vàng truyền thống nâng đỡ quả địa cầu cách điệu và các vòng quỹ đạo hội nhập quốc tế (ASEAN, APEC, WTO, Liên Hợp Quốc), tượng trưng cho bản sắc Việt Nam vững vàng hòa nhập cùng thời đại.',
    significance:
      'Khép lại hành trình bảo tàng với niềm tin vào tương lai hòa bình, độc lập, thịnh vượng và vị thế ngày càng cao của Việt Nam trên thế giới.',
    narration:
      'Mô hình biểu tượng Đổi mới và Hội nhập Quốc tế kết hợp hình tượng đài sen truyền thống và các vòng kết nối toàn cầu, khẳng định khát vọng phát triển phồn vinh của Việt Nam trong thế kỷ hai mươi mốt.',
  },
  {
    id: 'model_cau_nhat_tan',
    zoneId: 'zone5',
    kind: 'model3d',
    modelType: 'cau_nhat_tan',
    category: 'Công trình hạ tầng tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Cầu dây văng 5 trụ tháp Nhật Tân (Mô hình 3D tái dựng)',
    date: 'Khánh thành tháng 01/2015',
    origin: 'Tái dựng minh họa công trình cầu dây văng Nhật Tân bắc qua sông Hồng, Hà Nội',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: 31.4, y: 0, z: -4.6, rotY: -Math.PI / 2, pedestalW: 2.7, pedestalD: 1.15, pedestalH: 0.84, glassCase: true },
    description:
      'Mô hình 3D tái hiện kết cấu cầu dây văng nhiều nhịp với 5 trụ tháp hình thoi thanh thoát bắc qua sông Hồng — công trình giao thông trọng điểm kết nối Thủ đô với cửa ngõ hàng không quốc tế.',
    significance:
      'Biểu tượng kiến trúc hiện đại cho bước tiến vượt bậc về xây dựng kết cấu hạ tầng giao thông quốc gia trong công cuộc Đổi mới.',
    narration:
      'Mô hình 3D tái dựng Cầu Nhật Tân với năm trụ tháp dây văng vươn cao qua sông Hồng, biểu tượng kiến trúc hiện đại cho thành tựu phát triển hạ tầng giao thông thời kỳ Đổi mới.',
  },
  {
    id: 'model_tau_ngam_kilo',
    zoneId: 'zone5',
    kind: 'model3d',
    modelType: 'tau_ngam_kilo',
    category: 'Mô hình khí tài hiện đại 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Tàu ngầm Kilo 636 số hiệu 182 Hà Nội (Mô hình 3D tái dựng)',
    date: 'Thượng cờ biên chế Hải quân nhân dân Việt Nam năm 2014',
    origin: 'Tái dựng minh họa tàu ngầm diesel-điện lớp Kilo 636 của Lữ đoàn Tàu ngầm 189 Hải quân',
    license: 'Mô hình 3D tái dựng của bảo tàng ảo',
    sourceUrl: '',
    placement: { x: 31.2, y: 0, z: 5.2, rotY: -2.4, pedestalW: 2.6, pedestalD: 1.1, pedestalH: 0.82, glassCase: true },
    description:
      'Mô hình 3D tái dựng tàu ngầm tấn công lớp Kilo 636 với thân vỏ thủy động lực học tối ưu độ ồn thấp, đài chỉ huy tích hợp kính tiềm vọng và hệ thống chân vịt hiện đại. Tàu 182 Hà Nội là chiếc đầu tiên trong biên đội 6 tàu ngầm Kilo bảo vệ vùng biển Việt Nam.',
    significance:
      'Khẳng định bước phát triển nhảy vọt về xây dựng Hải quân nhân dân Việt Nam hiện đại, củng cố sức mạnh răn đe hòa bình và bảo vệ vững chắc chủ quyền biển đảo.',
    narration:
      'Mô hình 3D tái dựng tàu ngầm Kilo 636 số hiệu 182 Hà Nội của Lữ đoàn Tàu ngầm 189 — dấu mốc quan trọng trong tiến trình hiện đại hóa Hải quân nhân dân Việt Nam bảo vệ vững chắc chủ quyền biển đảo.',
  },

  // =========================================================================
  // BỔ SUNG HIỆN VẬT LỊCH SỬ CÁCH MẠNG (KHU I)
  // =========================================================================
  {
    id: 'z1_duong_kach_menh_orig',
    zoneId: 'zone1',
    kind: 'frame',
    category: 'Ảnh hiện vật Bảo vật Quốc gia',
    authenticity: 'Ảnh chụp hiện vật gốc (Bảo vật Quốc gia)',
    title: 'Ảnh tư liệu ấn phẩm gốc "Đường Kách Mệnh" của Nguyễn Ái Quốc (1927)',
    date: 'Năm 1927 (Công nhận Bảo vật Quốc gia đợt I năm 2012)',
    origin: 'Bảo tàng Lịch sử Quốc gia Việt Nam · Lưu trữ Wikimedia Commons',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Duong_Kach_Menh_(Original).jpg',
    image: './assets/images/z1_duong_kach_menh_1927.jpg',
    aspect: 1280 / 960,
    placement: { x: -32.4, y: 2.38, z: -9.86, rotY: 0, width: 2.6 },
    description:
      'Ảnh chụp ấn bản gốc tác phẩm "Đường Kách Mệnh" do lãnh tụ Nguyễn Ái Quốc biên soạn, Bộ Tuyên truyền của Hội Liên hiệp các dân tộc bị áp bức ở Á Đông in thạch bản tại Quảng Châu (Trung Quốc) năm 1927.',
    significance:
      'Văn kiện lý luận nền tảng chuẩn bị trực tiếp về chính trị, tư tưởng và tổ chức cho sự ra đời của Đảng Cộng sản Việt Nam (1930) và thắng lợi của Cách mạng tháng Tám (1945).',
    narration:
      'Đây là ảnh tư liệu ấn bản gốc tác phẩm Đường Kách Mệnh do lãnh tụ Nguyễn Ái Quốc xuất bản năm 1927 tại Quảng Châu, được công nhận là Bảo vật Quốc gia và lưu giữ tại Bảo tàng Lịch sử Quốc gia.',
  },
  {
    id: 'model_duong_kach_menh',
    zoneId: 'zone1',
    kind: 'model3d',
    modelType: 'duong_kach_menh',
    category: 'Ấn phẩm cách mạng tái dựng 3D trong tủ kính',
    authenticity: 'Mô hình 3D tái dựng minh họa (từ Bảo vật Quốc gia)',
    title: 'Tác phẩm "Đường Kách Mệnh" của Nguyễn Ái Quốc (Mô hình 3D tái dựng)',
    date: 'Xuất bản năm 1927 tại Quảng Châu, Trung Quốc',
    personLabel: 'Tác giả',
    personValue: 'Lãnh tụ Nguyễn Ái Quốc (Hồ Chí Minh)',
    unitLabel: 'Đơn vị xuất bản',
    unitValue: 'Bộ Tuyên truyền Hội Liên hiệp các dân tộc bị áp bức ở Á Đông',
    origin: 'Tái dựng minh họa từ Bảo vật Quốc gia lưu giữ tại Bảo tàng Lịch sử Quốc gia Việt Nam',
    license: 'Mô hình 3D tái dựng · Ảnh gốc đính kèm: Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Duong_Kach_Menh_(Original).jpg',
    referenceImage: './assets/images/z1_duong_kach_menh_1927.jpg',
    referenceCaption: 'Ảnh chụp tư liệu ấn bản gốc Đường Kách Mệnh (1927, Public domain)',
    placement: { x: -31.8, y: 0, z: -5.4, rotY: 0.55, pedestalW: 1.5, pedestalD: 1.2, pedestalH: 0.92, glassCase: true },
    description:
      'Mô hình 3D tái dựng hình dáng ấn phẩm "Đường Kách Mệnh" khổ nhỏ gọn in thạch bản năm 1927 cùng bản trang mở, tập hợp các bài giảng của Nguyễn Ái Quốc tại các lớp huấn luyện chính trị ở Quảng Châu (1925–1927), truyền bá bí mật về Việt Nam.',
    significance:
      'Đặt nền móng tư tưởng cách mạng giải phóng dân tộc theo con đường cách mạng vô sản, nêu rõ tư cách một người cách mạng và lực lượng nòng cốt của cách mạng Việt Nam.',
    narration:
      'Mô hình 3D tái dựng cuốn sách Đường Kách Mệnh của lãnh tụ Nguyễn Ái Quốc xuất bản năm 1927 tại Quảng Châu. Tác phẩm có khổ nhỏ gọn để dễ bí mật truyền bá về nước, là văn kiện nền tảng mở đường cho Cách mạng Việt Nam.',
  },
  {
    id: 'model_tien_quan_ca',
    zoneId: 'zone1',
    kind: 'model3d',
    modelType: 'tien_quan_ca',
    category: 'Tác phẩm âm nhạc & Nhạc cụ quân nhạc tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa',
    title: 'Bản nhạc "Tiến quân ca" (Văn Cao) & Bộ kèn đồng Ban nhạc Giải phóng quân',
    date: 'Sáng tác tháng 11/1944 · Cử hành Quốc ca ngày 02/09/1945',
    personLabel: 'Tác giả / Đơn vị cử hành',
    personValue: 'Nhạc sĩ Văn Cao · Ban nhạc Giải phóng quân (đ/c Đinh Ngọc Liên phụ trách)',
    unitLabel: 'Địa điểm lịch sử',
    unitValue: 'Quốc dân Đại hội Tân Trào (16/8/1945) & Quảng trường Ba Đình (2/9/1945)',
    origin: 'Tái dựng theo bản nhạc Quốc ca (Văn Cao) và bộ kèn đồng 20 chiếc lưu giữ tại Bảo tàng Lịch sử Quân sự Việt Nam',
    license: 'Mô hình 3D tái dựng · Bản nhạc & Thu âm QĐNDVN: Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:S.R._Viet_Nam_national_anthem_sheet_music.png',
    referenceImage: './assets/images/z1_tien_quan_ca_sheet.png',
    referenceCaption: 'Bản nhạc in chính thức Tiến quân ca — Quốc ca Việt Nam (Public domain)',
    musicAudio: './assets/audio/tien_quan_ca_pavn.mp3',
    musicLabel: 'Nghe bản quân nhạc Tiến quân ca',
    placement: { x: -31.8, y: 0, z: 0.4, rotY: 1.4, pedestalW: 1.9, pedestalD: 1.35, pedestalH: 0.82 },
    description:
      'Mô hình 3D tái dựng giá nhạc trưng bày bản nhạc "Tiến quân ca" do nhạc sĩ Văn Cao sáng tác tháng 11/1944 cùng các nhạc cụ quân nhạc lịch sử (kèn trumpet đồng, kèn horn đồng và trống hành quân) gợi nhớ bộ kèn đồng 20 chiếc của Ban nhạc Giải phóng quân đã cử hành Quốc ca trong Lễ Độc lập ngày 2/9/1945.',
    significance:
      'Được Quốc dân Đại hội Tân Trào (16/8/1945) và Chủ tịch Hồ Chí Minh lựa chọn làm Quốc ca nước Việt Nam Dân chủ Cộng hòa, trở thành khúc tráng ca hiệu triệu triệu trái tim Việt Nam suốt các cuộc kháng chiến và xây dựng đất nước.',
    narration:
      'Bản nhạc Tiến quân ca do nhạc sĩ Văn Cao sáng tác cuối năm 1944 đã được chọn làm Quốc ca nước Việt Nam. Ngày 2 tháng 9 năm 1945, giai điệu hùng tráng này vang lên qua bộ kèn đồng của Ban nhạc Giải phóng quân giữa Quảng trường Ba Đình lịch sử.',
  },

  // =========================================================================
  // BỔ SUNG HIỆN VẬT TẾT MẬU THÂN 1968 (KHU III)
  // =========================================================================
  {
    id: 'z3_tet_1968_saigon',
    zoneId: 'zone3',
    kind: 'frame',
    category: 'Ảnh tư liệu lịch sử gốc',
    authenticity: 'Tư liệu ảnh lịch sử gốc',
    title: 'Đường phố Sài Gòn trong cuộc Tổng tiến công và nổi dậy Tết Mậu Thân (1968)',
    date: 'Tháng 01 – 02/1968',
    origin: 'Sài Gòn · Ảnh tư liệu lịch sử 1968 (Wikimedia Commons)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:A_deserted_street_in_Saigon_during_the_Tet_fighting.jpg',
    image: './assets/images/z3_tet_1968_saigon.jpg',
    aspect: 1339 / 1036,
    placement: { x: 9.86, y: 2.4, z: -33.8, rotY: -Math.PI / 2, width: 2.6 },
    description:
      'Đêm 30 rạng sáng 31/01/1968 (mùng 1–2 Tết Mậu Thân), quân và dân miền Nam đồng loạt tổng tiến công vào hàng loạt đô thị và cơ quan đầu não tại Sài Gòn như Dinh Độc Lập, Tòa Đại sứ Mỹ, Đài Phát thanh và Bộ Tổng tham mưu quân đội Sài Gòn.',
    significance:
      'Đòn tiến công chiến lược tạo bước ngoặt quyết định của cuộc kháng chiến chống Mỹ, làm lung lay ý chí xâm lược của Hoa Kỳ và buộc Mỹ phải chấp nhận đàm phán tại Hội nghị Paris.',
    narration:
      'Ảnh tư liệu ghi lại bối cảnh đường phố Sài Gòn trong những ngày Tổng tiến công và nổi dậy Tết Mậu Thân 1968 — bước ngoặt chiến lược buộc Hoa Kỳ phải xuống thang chiến tranh và ngồi vào bàn đàm phán Paris.',
  },
  {
    id: 'model_renault_juvaquatre',
    zoneId: 'zone3',
    kind: 'model3d',
    modelType: 'renault_juvaquatre',
    category: 'Phương tiện lịch sử tái dựng 3D',
    authenticity: 'Mô hình 3D tái dựng minh họa (từ hiện vật gốc Bảo tàng LSQSVN)',
    title: 'Xe ô tô Renault Juvaquatre — Biệt động 6 tiến công Bộ Tổng tham mưu ngụy (31/01/1968)',
    date: 'Đêm 31/01/1968 (Tổng tiến công Tết Mậu Thân)',
    personLabel: 'Chủ xe / Chiến sĩ sử dụng',
    personValue: 'Đồng chí Nguyễn Tấn Miêng (Chiến sĩ Biệt động Sài Gòn)',
    unitLabel: 'Đơn vị & Nhiệm vụ',
    unitValue: 'Đội Biệt động 6 — tiến công Bộ Tổng tham mưu quân đội Sài Gòn',
    origin: 'Tái dựng theo nguyên mẫu xe Renault Juvaquatre màu trắng sữa trưng bày tại Bảo tàng Lịch sử Quân sự Việt Nam',
    license: 'Mô hình 3D tái dựng · Ảnh tham khảo kiểu xe: CC BY 2.0',
    sourceUrl: 'https://vietnamnet.vn/biet-dong-sai-gon-renault-juvaquatre-71167.html',
    referenceImage: './assets/images/z3_renault_juvaquatre_ref.jpg',
    referenceCaption: 'Ảnh tham khảo kiểu dáng xe cổ Renault Juvaquatre (CC BY 2.0 — không phải ảnh chụp chiếc xe gốc tại Sài Gòn)',
    placement: { x: -5.4, y: 0, z: -32.8, rotY: 0.42, pedestalW: 3.45, pedestalD: 1.85, pedestalH: 0.56 },
    description:
      'Mô hình 3D tái dựng chiếc xe du lịch 4 cửa cổ điển Renault Juvaquatre màu trắng sữa (chiều dài nguyên mẫu 3,72m, hãng Renault Pháp). Đêm 31/01/1968 trong cuộc Tổng tiến công Tết Mậu Thân, đồng chí Nguyễn Tấn Miêng đã lái chiếc xe này chở đội Biệt động 6 từ Ấp Mới (Gò Vấp) bí mật áp sát và tiến công Bộ Tổng tham mưu ngụy.',
    significance:
      'Minh chứng sống động cho sự mưu trí, dũng cảm tuyệt vời của lực lượng Biệt động Sài Gòn — biến những phương tiện dân sự quen thuộc ngay giữa lòng địch thành mũi nhọn tiến công vào cơ quan đầu não đối phương.',
    narration:
      'Mô hình 3D tái dựng chiếc xe Renault Juvaquatre màu trắng sữa của đồng chí Nguyễn Tấn Miêng. Đêm 31 tháng 1 năm 1968, trong Chiến dịch Tết Mậu Thân, chiếc xe đã chở đội Biệt động 6 bí mật thâm nhập và tiến công Bộ Tổng tham mưu quân đội Sài Gòn.',
  },

  // =========================================================================
  // PHÒNG NGHĨA VỤ QUỐC TẾ TẠI CAMPUCHIA (KHU IV-B · 1978–1989)
  // =========================================================================
  {
    id: 'model_canon_ft_pistol',
    zoneId: 'zone4b',
    kind: 'model3d',
    modelType: 'canon_ft_pistol',
    category: 'Hiện vật quân báo tái dựng 3D trong tủ kính',
    authenticity: 'Mô hình 3D phục dựng tĩnh minh họa',
    title: 'Súng ngắn (mô hình tĩnh) và Máy ảnh film Canon FT — Trung úy Triệu Xuân Hòa',
    date: '02/1978 – 07/1989',
    personLabel: 'Người sử dụng',
    personValue: 'Trung úy Triệu Xuân Hòa',
    unitLabel: 'Đơn vị',
    unitValue: 'Tiểu đoàn Trinh sát 47, Phòng Quân báo Mặt trận 479',
    origin: 'Hồ sơ hiện vật nghĩa vụ quốc tế tại Campuchia · Ảnh tham khảo Canon FT: Wikimedia Commons (CC BY 2.0)',
    license: 'Mô hình 3D phục dựng tĩnh · Ảnh tham khảo máy ảnh: CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Canon_FT-QL.jpg',
    referenceImage: './assets/images/z4_canon_ft_ref.jpg',
    referenceCaption: 'Ảnh tham khảo kiểu dáng máy ảnh film cổ điển Canon FT QL (CC BY 2.0 — minh họa hình dáng thiết bị)',
    placement: { x: 22.4, y: 0, z: -53.2, rotY: 0, pedestalW: 1.7, pedestalD: 1.25, pedestalH: 0.94, glassCase: true },
    description:
      'Tủ kính trưng bày mô hình phục dựng tĩnh súng ngắn (không có cơ cấu vận hành) và máy ảnh film cơ cổ điển Canon FT do Trung úy Triệu Xuân Hòa — cán bộ Tiểu đoàn Trinh sát 47, Phòng Quân báo Mặt trận 479 — sử dụng trong giai đoạn 2/1978 – 7/1989 khi thực hiện nhiệm vụ quốc tế tại Campuchia.',
    significance:
      'Ghi dấu những đóng góp thầm lặng mà đặc biệt quan trọng của lực lượng trinh sát, quân báo Mặt trận 479 trong việc nắm địch, bảo vệ biên giới Tây Nam và hỗ trợ nhân dân Campuchia khôi phục đất nước.',
    narration:
      'Trong tủ kính là mô hình phục dựng tĩnh súng ngắn và máy ảnh film Canon FT của Trung úy Triệu Xuân Hòa, Tiểu đoàn Trinh sát 47, Phòng Quân báo Mặt trận 479, gắn liền với nhiệm vụ quốc tế tại Campuchia từ tháng 2 năm 1978 đến tháng 7 năm 1989.',
  },
  {
    id: 'model_polpot_compass',
    zoneId: 'zone4b',
    kind: 'model3d',
    modelType: 'polpot_compass',
    category: 'Hiện vật chiến lợi phẩm tái dựng 3D trong tủ kính',
    authenticity: 'Mô hình 3D phục dựng minh họa (chưa có ảnh chụp hiện vật gốc)',
    title: 'La bàn thu được từ quân Pol Pot (01/05/1978)',
    date: '01/05/1978',
    personLabel: 'Người thu được hiện vật',
    personValue: 'Đồng chí Nguyễn Minh (người thu được từ quân Pol Pot, không phải chủ sở hữu hay người sử dụng)',
    unitLabel: 'Nguồn gốc hiện vật',
    unitValue: 'Thu được từ quân Pol Pot ngày 01/05/1978',
    origin: 'Hồ sơ hiện vật bảo tàng · Ghi chú: Không bổ sung suy diễn về hoàn cảnh thu giữ ngoài thông tin đã xác minh',
    license: 'Mô hình 3D phục dựng minh họa',
    sourceUrl: '',
    placement: { x: 27.0, y: 0, z: -53.2, rotY: 0, pedestalW: 1.45, pedestalD: 1.25, pedestalH: 0.94, glassCase: true },
    description:
      'Mô hình 3D phục dựng chiếc la bàn quân sự có nguồn gốc thu được từ quân Pol Pot vào ngày 01/05/1978. Đồng chí Nguyễn Minh là người trực tiếp thu được hiện vật này. Hiện vật mang giá trị tư liệu lịch sử gắn với cuộc chiến đấu bảo vệ biên giới Tây Nam và làm nghĩa vụ quốc tế.',
    significance:
      'Chứng tích vật chất xác thực phản ánh giai đoạn chiến đấu quyết liệt năm 1978 chống các cuộc xâm lấn của quân Pol Pot, góp phần lưu giữ ký ức lịch sử chân thực.',
    narration:
      'Đây là mô hình phục dựng chiếc la bàn thu được từ quân Pol Pot ngày 1 tháng 5 năm 1978. Hồ sơ hiện vật ghi rõ đồng chí Nguyễn Minh là người thu được hiện vật này, lưu giữ như một chứng tích tư liệu lịch sử.',
  },
  {
    id: 'model_typewriter_341',
    zoneId: 'zone4b',
    kind: 'model3d',
    modelType: 'typewriter_341',
    category: 'Hiện vật công tác văn thư tái dựng 3D trong tủ kính',
    authenticity: 'Mô hình 3D phục dựng minh họa (chưa có ảnh chụp hiện vật gốc)',
    title: 'Máy đánh chữ cơ — Đoàn 341, Quân khu 4 (1979–1989)',
    date: 'Giai đoạn 1979 – 1989',
    personLabel: 'Đơn vị sử dụng',
    personValue: 'Đoàn 341, Quân khu 4',
    unitLabel: 'Bối cảnh lịch sử',
    unitValue: 'Sử dụng trong thời gian làm nghĩa vụ quốc tế tại Campuchia (1979–1989)',
    origin: 'Hồ sơ hiện vật nghĩa vụ quốc tế tại Campuchia — Đoàn 341, Quân khu 4',
    license: 'Mô hình 3D phục dựng minh họa',
    sourceUrl: '',
    placement: { x: 31.6, y: 0, z: -53.2, rotY: 0, pedestalW: 1.65, pedestalD: 1.25, pedestalH: 0.94, glassCase: true },
    description:
      'Mô hình 3D phục dựng chiếc máy đánh chữ cơ cổ điển của Đoàn 341, Quân khu 4, được sử dụng để soạn thảo chỉ thị, báo cáo, tài liệu công tác trong thời gian thực hiện nhiệm vụ quốc tế giúp nhân dân Campuchia giai đoạn 1979–1989.',
    significance:
      'Phản ánh hoạt động chỉ huy, tuyên truyền và công tác hành chính – quân sự nghiêm túc của Quân tình nguyện Việt Nam trong suốt thập kỷ giúp bạn xây dựng chính quyền và hồi sinh đất nước.',
    narration:
      'Mô hình phục dựng chiếc máy đánh chữ cơ của Đoàn 341, Quân khu 4, gắn liền với công tác tham mưu và văn thư của đơn vị trong thời gian làm nghĩa vụ quốc tế tại Campuchia giai đoạn 1979 đến 1989.',
  },

  // =========================================================================
  // TƯ LIỆU GỐC TRONG HAI KHÔNG GIAN TÁI HIỆN 1:1 (1944 & 1946)
  // =========================================================================
  {
    id: 'diorama_1944_orig_photo',
    zoneId: 'diorama_1944',
    kind: 'frame',
    category: 'Ảnh tư liệu lịch sử gốc',
    authenticity: 'Tư liệu ảnh lịch sử gốc (22/12/1944)',
    title: 'Lễ thành lập Đội Việt Nam Tuyên truyền Giải phóng quân (22/12/1944)',
    date: '22/12/1944',
    personLabel: 'Chỉ huy tuyên bố thành lập',
    personValue: 'Đồng chí Võ Nguyên Giáp · 34 chiến sĩ (Hoàng Sâm Đội trưởng, Xích Thắng Chính trị viên)',
    unitLabel: 'Địa điểm lịch sử',
    unitValue: 'Khu rừng Trần Hưng Đạo, châu Nguyên Bình, tỉnh Cao Bằng',
    origin: 'Ảnh tư liệu lịch sử 22/12/1944 · Wikimedia Commons & Chuyên đề Báo Nhân Dân',
    license: 'Public domain',
    sourceUrl: 'https://special.nhandan.vn/thanh-lap-doi-VN-tuyen-truyen-giai-phong-quan/index.html',
    image: './assets/images/diorama_1944_vnttgpq.jpg',
    aspect: 2655 / 1852,
    placement: { x: -27.0, y: 2.55, z: 37.84, rotY: Math.PI, width: 3.4 },
    description:
      'Ảnh tư liệu lịch sử ghi lại khoảnh khắc 34 chiến sĩ đầu tiên của Đội Việt Nam Tuyên truyền Giải phóng quân xếp hàng nghiêm trang dưới lá cờ đỏ sao vàng nghe đồng chí Võ Nguyên Giáp đọc Chỉ thị thành lập Đội ngày 22/12/1944 tại khu rừng Trần Hưng Đạo, tỉnh Cao Bằng. Không gian xung quanh bạn là mô hình tái dựng 3D (không phải hiện vật gốc) mô phỏng lại sự kiện lịch sử này.',
    significance:
      'Đánh dấu sự ra đời của đội quân chủ lực đầu tiên — tiền thân của Quân đội nhân dân Việt Nam. Ngay sau ngày thành lập, Đội đánh thắng liên tiếp hai đồn Phai Khắt (25/12) và Nà Ngần (26/12/1944).',
    narration:
      'Ngày 22 tháng 12 năm 1944, tại khu rừng Trần Hưng Đạo, huyện Nguyên Bình, tỉnh Cao Bằng, đồng chí Võ Nguyên Giáp tuyên bố thành lập Đội Việt Nam Tuyên truyền Giải phóng quân gồm 34 chiến sĩ — tiền thân của Quân đội nhân dân Việt Nam anh hùng.',
  },
  {
    id: 'diorama_1946_orig_photo',
    zoneId: 'diorama_1946',
    kind: 'frame',
    category: 'Ảnh tư liệu lịch sử gốc',
    authenticity: 'Tư liệu ảnh lịch sử gốc (12/1946)',
    title: 'Chiến sĩ Thủ đô chiến đấu bảo vệ Hà Nội trong 60 ngày đêm (12/1946)',
    date: '19/12/1946 – 17/02/1947',
    personLabel: 'Lực lượng tham gia',
    personValue: 'Trung đoàn Thủ đô, Tự vệ chiến đấu và nhân dân Liên khu I Hà Nội',
    unitLabel: 'Địa điểm',
    unitValue: 'Khu phố cổ Hà Nội (Hàng Đào, Hàng Ngang, Đồng Xuân, Bắc Bộ Phủ...)',
    origin: 'Ảnh tư liệu 60 ngày đêm bảo vệ Thủ đô Hà Nội · Wikimedia Commons',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:C%E1%BA%A3m_t%E1%BB%AD_qu%C3%A2n_%C3%B4m_bom_ba_c%C3%A0ng_chi%E1%BA%BFn_%C4%91%E1%BA%A5u_tr%C3%AAn_%C4%91%C6%B0%E1%BB%9Dng_ph%E1%BB%91_H%C3%A0_N%E1%BB%99i_(1946).jpg',
    image: './assets/images/diorama_1946_hanoi.jpg',
    aspect: 640 / 452,
    placement: { x: -48.8, y: 2.4, z: -41.84, rotY: 0, width: 2.8 },
    description:
      'Ảnh tư liệu lịch sử ghi lại hình ảnh chiến sĩ cảm tử quân Hà Nội chiến đấu trên đường phố Thủ đô mùa đông 1946. Không gian phố cổ 1:1 xung quanh bạn tái dựng bối cảnh chiến lũy, nhà phố cổ, đường ray tàu điện và tinh thần "Quyết tử cho Tổ quốc quyết sinh" suốt 60 ngày đêm bảo vệ Thủ đô.',
    significance:
      'Giam chân và tiêu hao sinh lực quân Pháp suốt hai tháng đầu Toàn quốc kháng chiến, tạo thời gian quý báu để Trung ương Đảng, Chính phủ và cơ quan đầu não di chuyển an toàn lên chiến khu Việt Bắc.',
    narration:
      'Suốt 60 ngày đêm mùa đông năm 1946 đến đầu năm 1947, quân và dân Hà Nội đã dựng chiến lũy ngay trên các tuyến phố cổ, kiên cường chiến đấu với tinh thần Quyết tử cho Tổ quốc quyết sinh.',
  },
  {
    id: 'diorama_1944_scene',
    zoneId: 'diorama_1944',
    kind: 'diorama',
    category: 'Không gian tái dựng lịch sử 3D (tỷ lệ 1:1)',
    authenticity: 'Mô hình 3D tái dựng lịch sử (không phải ảnh chụp hay hiện vật gốc)',
    title: 'Không gian tái dựng: Lễ thành lập Đội Việt Nam Tuyên truyền Giải phóng quân (22/12/1944)',
    date: '22/12/1944',
    personLabel: 'Chỉ huy & Thành viên',
    personValue: 'Đồng chí Võ Nguyên Giáp tuyên bố thành lập; 34 chiến sĩ (Hoàng Sâm Đội trưởng, Xích Thắng Chính trị viên, Hoàng Văn Thái phụ trách kế hoạch – tình báo)',
    unitLabel: 'Địa điểm lịch sử',
    unitValue: 'Khu rừng giữa hai tổng Hoàng Hoa Thám và Trần Hưng Đạo, châu Nguyên Bình, tỉnh Cao Bằng',
    origin: 'Tái dựng 3D dựa theo tư liệu chuyên đề Báo Nhân Dân & Viện Lịch sử Quân sự Việt Nam',
    license: 'Mô hình 3D tái dựng minh họa · Ảnh tư liệu tham khảo: Public domain',
    sourceUrl: 'https://special.nhandan.vn/thanh-lap-doi-VN-tuyen-truyen-giai-phong-quan/index.html',
    image: './assets/images/diorama_1944_vnttgpq.jpg',
    placement: { x: -27.0, y: 1.0, z: 22.5, rotY: Math.PI },
    description:
      'Thực hiện Chỉ thị của Lãnh tụ Hồ Chí Minh với tư tưởng "chính trị trọng hơn quân sự", ngày 22/12/1944 tại khu rừng Trần Hưng Đạo (Cao Bằng), đồng chí Võ Nguyên Giáp tuyên bố thành lập Đội Việt Nam Tuyên truyền Giải phóng quân gồm 34 chiến sĩ biên chế thành 3 tiểu đội. Sau buổi lễ, Đội ăn bữa cơm nhạt không rau, không muối rồi tiến công đánh thắng hai đồn Phai Khắt (25/12) và Nà Ngần (26/12/1944).',
    significance:
      'Sự ra đời của đội quân chủ lực kiểu mới — tiền thân của Quân đội nhân dân Việt Nam. Ngày 22/12 hằng năm trở thành Ngày thành lập Quân đội nhân dân Việt Nam và Ngày hội Quốc phòng toàn dân.',
    narration:
      'Bạn đang đứng giữa không gian tái dựng 3D tỷ lệ 1 chia 1 Khu rừng Trần Hưng Đạo, tỉnh Cao Bằng ngày 22 tháng 12 năm 1944 — nơi 34 chiến sĩ Đội Việt Nam Tuyên truyền Giải phóng quân tuyên thệ thành lập dưới lá cờ đỏ sao vàng.',
  },
  {
    id: 'diorama_1946_scene',
    zoneId: 'diorama_1946',
    kind: 'diorama',
    category: 'Không gian tái dựng lịch sử 3D (tỷ lệ 1:1)',
    authenticity: 'Mô hình 3D tái dựng bối cảnh lịch sử (không phải hiện vật gốc)',
    title: 'Không gian tái dựng: Hoạt cảnh 60 ngày đêm bảo vệ Thủ đô Hà Nội (1946–1947)',
    date: '19/12/1946 – 17/02/1947',
    personLabel: 'Lực lượng chiến đấu',
    personValue: 'Trung đoàn Thủ đô, Tự vệ chiến đấu và nhân dân Liên khu I Hà Nội',
    unitLabel: 'Khu vực tái hiện',
    unitValue: 'Tuyến phố cổ Hà Nội (Hàng Đào, Hàng Ngang, Đồng Xuân) & Chiến lũy đường phố',
    origin: 'Tái dựng không gian 3D tỷ lệ 1:1 theo tư liệu lịch sử 60 ngày đêm bảo vệ Thủ đô',
    license: 'Mô hình 3D tái dựng minh họa · Ảnh tư liệu tham khảo: Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:C%E1%BA%A3m_t%E1%BB%AD_qu%C3%A2n_%C3%B4m_bom_ba_c%C3%A0ng_chi%E1%BA%BFn_%C4%91%E1%BA%A5u_tr%C3%AAn_%C4%91%C6%B0%E1%BB%9Dng_ph%E1%BB%91_H%C3%A0_N%E1%BB%99i_(1946).jpg',
    image: './assets/images/diorama_1946_hanoi.jpg',
    placement: { x: -48.6, y: 1.0, z: -24.0, rotY: Math.PI * 0.72 },
    description:
      'Không gian 3D tỷ lệ 1:1 tái hiện một tuyến phố cổ Hà Nội mùa đông năm 1946 với dãy nhà 2 tầng mái ngói cửa chớp xanh, đường ray tàu điện, chiến lũy dựng từ bao cát, bàn ghế, xe gỗ và đội hình chiến sĩ bảo vệ từng góc phố. Người tham quan có thể đi bộ dọc vỉa hè qua hai bên chiến lũy để quan sát toàn cảnh.',
    significance:
      '60 ngày đêm "Quyết tử cho Tổ quốc quyết sinh" đã làm phá sản âm mưu đánh nhanh thắng nhanh của thực dân Pháp, bảo vệ an toàn cuộc rút lui chiến lược của Chính phủ và nhân dân lên chiến khu Việt Bắc.',
    narration:
      'Không gian phố cổ Hà Nội tỷ lệ 1 chia 1 tái hiện 60 ngày đêm lịch sử từ 19 tháng 12 năm 1946 đến 17 tháng 2 năm 1947, khi quân dân Liên khu Một và Trung đoàn Thủ đô biến từng góc phố thành chiến lũy bất khuất.',
  },
];

export const EXHIBIT_MAP = Object.fromEntries(EXHIBITS.map((e) => [e.id, e]));

export function getExhibitsByZone(zoneId) {
  return EXHIBITS.filter((e) => e.zoneId === zoneId);
}
