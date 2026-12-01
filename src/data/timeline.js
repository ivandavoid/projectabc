/**
 * Interactive chronological timeline (1945 – Present) linking major historical events
 * directly to museum zones and featured exhibits.
 */

export const TIMELINE_EVENTS = [
  {
    year: '19/08/1945',
    era: 'Khu I · Cách mạng tháng Tám',
    zoneId: 'zone1',
    exhibitId: 'z1_hanoi_19_8',
    title: 'Tổng khởi nghĩa thắng lợi tại Hà Nội',
    summary:
      'Hàng chục vạn nhân dân Thủ đô đứng lên giành chính quyền về tay nhân dân, mở đường cho thắng lợi tại Huế (23/8), Sài Gòn (25/8) và toàn quốc.',
  },
  {
    year: '02/09/1945',
    era: 'Khu I · Cách mạng tháng Tám',
    zoneId: 'zone1',
    exhibitId: 'z1_ba_dinh_2_9',
    title: 'Tuyên ngôn Độc lập tại Quảng trường Ba Đình',
    summary:
      'Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa — Nhà nước công nông đầu tiên ở Đông Nam Á.',
  },
  {
    year: '19/12/1946',
    era: 'Khu II · Kháng chiến chống Pháp',
    zoneId: 'zone2',
    exhibitId: 'z2_loi_keu_goi',
    title: 'Toàn quốc kháng chiến chống thực dân Pháp',
    summary:
      'Chủ tịch Hồ Chí Minh ra Lời kêu gọi Toàn quốc kháng chiến; Pháo đài Láng phát pháo lệnh mở đầu 60 ngày đêm chiến đấu bảo vệ Thủ đô Hà Nội.',
  },
  {
    year: '09–10/1950',
    era: 'Khu II · Kháng chiến chống Pháp',
    zoneId: 'zone2',
    exhibitId: 'z2_dong_khe',
    title: 'Chiến thắng Biên giới Thu – Đông 1950',
    summary:
      'Chủ tịch Hồ Chí Minh trực tiếp ra mặt trận Đông Khê chỉ đạo chiến dịch, giải phóng tuyến biên giới phía Bắc và giành quyền chủ động chiến lược.',
  },
  {
    year: '07/05/1954',
    era: 'Khu II · Kháng chiến chống Pháp',
    zoneId: 'zone2',
    exhibitId: 'z2_dbp_flag',
    title: 'Chiến thắng lịch sử Điện Biên Phủ',
    summary:
      '56 ngày đêm chiến đấu anh dũng kết thúc bằng lá cờ Quyết chiến Quyết thắng trên nóc hầm tướng De Castries, dẫn tới Hiệp định Genève ngày 21/7/1954.',
  },
  {
    year: '19/05/1959',
    era: 'Khu III · Kháng chiến chống Mỹ',
    zoneId: 'zone3',
    exhibitId: 'z3_truong_son_map',
    title: 'Mở tuyến Đường Trường Sơn – Đường Hồ Chí Minh',
    summary:
      'Thành lập Đoàn 559 xây dựng tuyến chi viện chiến lược huyền thoại nối hậu phương lớn miền Bắc với tiền tuyến lớn miền Nam.',
  },
  {
    year: '12/1972',
    era: 'Khu III · Kháng chiến chống Mỹ',
    zoneId: 'zone3',
    exhibitId: 'z3_b52_1972',
    title: 'Chiến thắng "Điện Biên Phủ trên không"',
    summary:
      '12 ngày đêm bảo vệ bầu trời Hà Nội – Hải Phòng, bắn rơi 34 máy bay B-52, buộc Mỹ ký Hiệp định Paris ngày 27/1/1973.',
  },
  {
    year: '30/04/1975',
    era: 'Khu III · Kháng chiến chống Mỹ',
    zoneId: 'zone3',
    exhibitId: 'z3_tank_843',
    title: 'Đại thắng mùa Xuân 1975 — Thống nhất đất nước',
    summary:
      'Chiến dịch Hồ Chí Minh toàn thắng, xe tăng 843 và 390 tiến vào Dinh Độc Lập trưa 30/4/1975, thu non sông về một mối.',
  },
  {
    year: '1978–1979',
    era: 'Khu IV · Bảo vệ Tổ quốc sau 1975',
    zoneId: 'zone4',
    exhibitId: 'z4_southwest_map',
    title: 'Bảo vệ biên giới Tây Nam & Giúp nhân dân Campuchia',
    summary:
      'Quân và dân ta đánh bại cuộc chiến tranh xâm lấn biên giới Tây Nam của Khmer Đỏ và giúp nhân dân Campuchia lật đổ chế độ diệt chủng Pol Pot (7/1/1979).',
  },
  {
    year: '17/02/1979',
    era: 'Khu IV · Bảo vệ Tổ quốc sau 1975',
    zoneId: 'zone4',
    exhibitId: 'z4_north_map',
    title: 'Chiến tranh bảo vệ biên giới phía Bắc',
    summary:
      'Quân và dân 6 tỉnh biên giới phía Bắc kiên cường chiến đấu bảo vệ từng tấc đất biên cương, tiếp nối bởi mặt trận Vị Xuyên (1984–1989).',
  },
  {
    year: '14/03/1988',
    era: 'Khu IV · Bảo vệ Tổ quốc sau 1975',
    zoneId: 'zone4',
    exhibitId: 'z4_gac_ma',
    title: 'Bảo vệ chủ quyền biển đảo — Gạc Ma & Trường Sa',
    summary:
      '64 chiến sĩ Hải quân nhân dân Việt Nam anh dũng hy sinh trong "Vòng tròn bất tử" bảo vệ đảo Gạc Ma; tiếp đó xây dựng cụm Nhà giàn DK1 (1989).',
  },
  {
    year: '12/1986',
    era: 'Khu V · Việt Nam từ 1986 đến nay',
    zoneId: 'zone5',
    exhibitId: 'z5_quoc_hoi',
    title: 'Đại hội VI — Khởi xướng công cuộc Đổi mới',
    summary:
      'Mở ra bước ngoặt phát triển kinh tế thị trường định hướng xã hội chủ nghĩa, cải thiện đời sống nhân dân và hội nhập kinh tế quốc tế.',
  },
  {
    year: '1995 – Nay',
    era: 'Khu V · Việt Nam từ 1986 đến nay',
    zoneId: 'zone5',
    exhibitId: 'z5_apec_2017',
    title: 'Hội nhập sâu rộng & Hiện đại hóa Quốc phòng',
    summary:
      'Gia nhập ASEAN (1995), APEC (1998), WTO (2007), xây dựng hạ tầng hiện đại, phát triển kinh tế năng động đi đôi với hiện đại hóa quốc phòng bảo vệ chủ quyền.',
  },
];
