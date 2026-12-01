/**
 * Museum architectural floorplan, zone definitions, corridors, doorways, and themed palettes.
 * World coordinate system: 1 unit = 1 meter, Y-up, eye height = 1.7m.
 */

export const PLAYER_EYE_HEIGHT = 1.72;
export const PLAYER_RADIUS = 0.42;

export const ZONES = [
  {
    id: 'hall',
    index: 0,
    shortLabel: 'Sảnh chính',
    roman: 'SẢNH CHÍNH',
    title: 'Sảnh Chính — Khởi Nguồn Lịch Sử',
    period: '1945 — Nay',
    subtitle: 'Cách mạng tháng Tám năm 1945, Chiến tranh giải phóng dân tộc và Chiến tranh bảo vệ Tổ quốc',
    bounds: { minX: -10, maxX: 10, minZ: -9, maxZ: 9 },
    height: 8.0,
    spawn: { x: 0, z: 6.2, yaw: 0 }, // Facing -Z (North feature wall)
    doorways: [
      { wall: 'west', min: -2.2, max: 2.2, height: 4.1, leadsTo: 'zone1', label: 'LỐI VÀO KHU I — 1945' },
      { wall: 'east', min: -2.2, max: 2.2, height: 4.1, leadsTo: 'zone5', label: 'TỪ KHU V — 1986–NAY' },
    ],
    theme: {
      wallColor: 0xede6d8,
      accentWall: 'north',
      accentColor: 0x6f1419,
      floorStyle: 'marble_grand',
      ceilingColor: 0x221d1a,
      trimColor: 0xc69c47,
      ambientColor: 0xfff5e4,
      ambientIntensity: 0.72,
      keyLightColor: 0xffe8c2,
      keyLightIntensity: 1.35,
      accentLightColor: 0xffd28a,
      skylight: true,
      mapColor: '#8d242a',
    },
    neighbors: ['zone1', 'zone5'],
    introTitle: 'BẢO TÀNG LỊCH SỬ VIỆT NAM HIỆN ĐẠI',
    introBody: [
      'Từ mùa Thu Cách mạng tháng Tám năm 1945 đến công cuộc Đổi mới, xây dựng và bảo vệ Tổ quốc hôm nay là hành trình lịch sử hào hùng gần một thế kỷ của dân tộc Việt Nam.',
      'Đi theo hướng Tây (trái) để bắt đầu hành trình theo trình tự lịch sử từ Khu I đến Khu V, hoặc sử dụng Bản đồ / Dòng thời gian để di chuyển nhanh đến từng giai đoạn.',
    ],
  },
  {
    id: 'zone1',
    index: 1,
    shortLabel: 'Khu I (1945)',
    roman: 'KHU I',
    title: 'Cách mạng tháng Tám năm 1945',
    period: 'Tháng 8 – 9/1945',
    subtitle: 'Tổng khởi nghĩa giành chính quyền và Khai sinh nước Việt Nam Dân chủ Cộng hòa',
    bounds: { minX: -36, maxX: -18, minZ: -10, maxZ: 10 },
    height: 6.0,
    spawn: { x: -20.5, z: 0, yaw: Math.PI / 2 }, // Facing -X (West focal wall)
    doorways: [
      { wall: 'east', min: -2.2, max: 2.2, height: 4.1, leadsTo: 'hall', label: 'SẢNH CHÍNH' },
      { wall: 'north', min: -29.2, max: -24.8, height: 4.1, leadsTo: 'zone2', label: 'TIẾP TỤC: KHU II (1945–1954)' },
    ],
    theme: {
      wallColor: 0xebe0ce,
      accentWall: 'west',
      accentColor: 0x7a1419,
      floorStyle: 'timber_herringbone',
      ceilingColor: 0x2b201a,
      trimColor: 0xc99c45,
      ambientColor: 0xffe8cc,
      ambientIntensity: 0.68,
      keyLightColor: 0xffdba8,
      keyLightIntensity: 1.3,
      accentLightColor: 0xffb86b,
      skylight: true,
      mapColor: '#a82329',
    },
    neighbors: ['hall', 'zone2'],
    introTitle: 'KHU I · CÁCH MẠNG THÁNG TÁM 1945',
    introBody: [
      'Tháng 8/1945, khi phát xít Nhật đầu hàng Đồng minh, thời cơ ngàn năm có một xuất hiện. Dưới sự lãnh đạo của Đảng và Mặt trận Việt Minh, toàn dân tộc đồng loạt đứng lên Tổng khởi nghĩa.',
      'Chỉ trong vòng 15 ngày (14–28/8/1945), chính quyền về tay nhân dân tại Hà Nội (19/8), Huế (23/8), Sài Gòn (25/8) và cả nước. Chiều 2/9/1945, tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa.',
    ],
    milestones: [
      { date: '13/08/1945', text: 'Ủy ban Khởi nghĩa toàn quốc ra Quân lệnh số 1.' },
      { date: '16/08/1945', text: 'Quốc dân Đại hội Tân Trào tán thành Tổng khởi nghĩa.' },
      { date: '19/08/1945', text: 'Nhân dân Hà Nội giành chính quyền thắng lợi.' },
      { date: '23/08/1945', text: 'Khởi nghĩa thắng lợi tại cố đô Huế.' },
      { date: '25/08/1945', text: 'Hơn một triệu người dân Sài Gòn – Gia Định giành chính quyền.' },
      { date: '30/08/1945', text: 'Vua Bảo Đại tuyên bố thoái vị tại Ngọ Môn, Huế.' },
      { date: '02/09/1945', text: 'Tuyên ngôn Độc lập tại Quảng trường Ba Đình, Hà Nội.' },
    ],
  },
  {
    id: 'zone2',
    index: 2,
    shortLabel: 'Khu II (1945–1954)',
    roman: 'KHU II',
    title: 'Kháng chiến chống thực dân Pháp',
    period: '1945 – 1954',
    subtitle: 'Chín năm làm một Điện Biên — Nên vành hoa đỏ, nên thiên sử vàng',
    bounds: { minX: -36, maxX: -18, minZ: -38, maxZ: -18 },
    height: 5.8,
    spawn: { x: -27.0, z: -20.5, yaw: 0 }, // Facing -Z (North focal wall)
    doorways: [
      { wall: 'south', min: -29.2, max: -24.8, height: 4.1, leadsTo: 'zone1', label: 'KHU I (1945)' },
      { wall: 'east', min: -30.2, max: -25.8, height: 4.1, leadsTo: 'zone3', label: 'TIẾP TỤC: KHU III (1954–1975)' },
    ],
    theme: {
      wallColor: 0x39342f,
      accentWall: 'north',
      accentColor: 0x5c191a,
      floorStyle: 'slate_stone',
      ceilingColor: 0x1c1917,
      trimColor: 0xb68d40,
      ambientColor: 0xf5e2c6,
      ambientIntensity: 0.56,
      keyLightColor: 0xffd59c,
      keyLightIntensity: 1.25,
      accentLightColor: 0xffae52,
      skylight: false,
      ribbedCeiling: true,
      mapColor: '#9c5a2d',
    },
    neighbors: ['zone1', 'zone3'],
    introTitle: 'KHU II · KHÁNG CHIẾN CHỐNG PHÁP (1945–1954)',
    introBody: [
      'Với dã tâm tái chiếm Đông Dương, thực dân Pháp gây hấn ở Nam Bộ (23/9/1945) rồi mở rộng chiến tranh ra cả nước. Đêm 19/12/1946, Chủ tịch Hồ Chí Minh ra Lời kêu gọi Toàn quốc kháng chiến.',
      'Trải qua Việt Bắc Thu – Đông 1947, Biên giới 1950 và đỉnh cao là Chiến thắng Điện Biên Phủ (7/5/1954) "lừng lẫy năm châu, chấn động địa cầu", buộc Pháp ký Hiệp định Genève (21/7/1954), chấm dứt chiến tranh, công nhận độc lập, chủ quyền của Việt Nam.',
    ],
    milestones: [
      { date: '23/09/1945', text: 'Nam Bộ kháng chiến chống thực dân Pháp quay lại xâm lược.' },
      { date: '19/12/1946', text: 'Lời kêu gọi Toàn quốc kháng chiến; 60 ngày đêm bảo vệ Hà Nội.' },
      { date: '10–12/1947', text: 'Chiến thắng Việt Bắc Thu – Đông, bảo toàn cơ quan đầu não.' },
      { date: '09–10/1950', text: 'Chiến thắng Biên giới Thu – Đông, khai thông biên giới Việt – Trung.' },
      { date: '13/3–7/5/1954', text: '56 ngày đêm khoét núi, ngủ hầm — Toàn thắng Điện Biên Phủ.' },
      { date: '21/07/1954', text: 'Ký kết Hiệp định Genève về chấm dứt chiến tranh ở Đông Dương.' },
    ],
  },
  {
    id: 'zone3',
    index: 3,
    shortLabel: 'Khu III (1954–1975)',
    roman: 'KHU III',
    title: 'Kháng chiến chống Mỹ, cứu nước',
    period: '1954 – 1975',
    subtitle: 'Xẻ dọc Trường Sơn đi cứu nước — Đại thắng mùa Xuân 1975 thống nhất non sông',
    bounds: { minX: -10, maxX: 10, minZ: -38, maxZ: -18 },
    height: 6.4,
    spawn: { x: -7.5, z: -28.0, yaw: -Math.PI / 2 }, // Facing +X into the hall
    doorways: [
      { wall: 'west', min: -30.2, max: -25.8, height: 4.1, leadsTo: 'zone2', label: 'KHU II (1945–1954)' },
      { wall: 'east', min: -30.2, max: -25.8, height: 4.1, leadsTo: 'zone4', label: 'TIẾP TỤC: KHU IV (SAU 1975)' },
    ],
    theme: {
      wallColor: 0x2a2d28,
      accentWall: 'north',
      accentColor: 0x6b1518,
      floorStyle: 'basalt_dark',
      ceilingColor: 0x161816,
      trimColor: 0xc9a049,
      ambientColor: 0xf4ebd9,
      ambientIntensity: 0.58,
      keyLightColor: 0xffe4bc,
      keyLightIntensity: 1.35,
      accentLightColor: 0xd9a84e,
      skylight: true,
      ribbedCeiling: true,
      mapColor: '#7a2520',
    },
    neighbors: ['zone2', 'zone4'],
    introTitle: 'KHU III · KHÁNG CHIẾN CHỐNG MỸ (1954–1975)',
    introBody: [
      'Sau Hiệp định Genève 1954, đất nước tạm thời bị chia cắt tại vĩ tuyến 17 (sông Bến Hải). Nhân dân cả nước đồng thời thực hiện hai nhiệm vụ chiến lược: xây dựng hậu phương lớn miền Bắc và đấu tranh giải phóng miền Nam.',
      'Từ tuyến đường Trường Sơn huyền thoại, chiến thắng "Điện Biên Phủ trên không" (12/1972), Hiệp định Paris (1973) đến cuộc Tổng tiến công và nổi dậy mùa Xuân 1975 với Chiến dịch Hồ Chí Minh toàn thắng trưa 30/4/1975, thu non sông về một mối.',
    ],
    milestones: [
      { date: '07/1954', text: 'Vĩ tuyến 17 – cầu Hiền Lương trở thành giới tuyến tạm thời.' },
      { date: '19/05/1959', text: 'Mở đường Trường Sơn – đường Hồ Chí Minh chi viện miền Nam.' },
      { date: '01/1960', text: 'Phong trào Đồng Khởi bùng nổ mạnh mẽ ở miền Nam.' },
      { date: '01/1968', text: 'Tổng tiến công và nổi dậy Tết Mậu Thân 1968.' },
      { date: '12/1972', text: 'Chiến thắng 12 ngày đêm "Điện Biên Phủ trên không" tại Hà Nội.' },
      { date: '27/01/1973', text: 'Ký Hiệp định Paris, quân đội Hoa Kỳ rút khỏi Việt Nam.' },
      { date: '30/04/1975', text: 'Chiến dịch Hồ Chí Minh toàn thắng, thống nhất đất nước.' },
    ],
  },
  {
    id: 'zone4',
    index: 4,
    shortLabel: 'Khu IV (Sau 1975)',
    roman: 'KHU IV',
    title: 'Chiến tranh bảo vệ Tổ quốc sau năm 1975',
    period: '1975 – 1989',
    subtitle: 'Bảo vệ vững chắc biên giới Tây Nam, biên giới phía Bắc và chủ quyền biển đảo thiêng liêng',
    bounds: { minX: 18, maxX: 36, minZ: -38, maxZ: -18 },
    height: 5.8,
    spawn: { x: 20.5, z: -28.0, yaw: -Math.PI / 2 }, // Facing +X toward East focal wall
    doorways: [
      { wall: 'west', min: -30.2, max: -25.8, height: 4.1, leadsTo: 'zone3', label: 'KHU III (1954–1975)' },
      { wall: 'south', min: 24.8, max: 29.2, height: 4.1, leadsTo: 'zone5', label: 'TIẾP TỤC: KHU V (1986–NAY)' },
    ],
    theme: {
      wallColor: 0x262e38,
      accentWall: 'east',
      accentColor: 0x1d354f,
      floorStyle: 'granite_memorial',
      ceilingColor: 0x161b22,
      trimColor: 0xc29b4a,
      ambientColor: 0xdce8f8,
      ambientIntensity: 0.62,
      keyLightColor: 0xf4f0e8,
      keyLightIntensity: 1.25,
      accentLightColor: 0x82b2e0,
      skylight: false,
      ribbedCeiling: true,
      mapColor: '#295175',
    },
    neighbors: ['zone3', 'zone5'],
    introTitle: 'KHU IV · BẢO VỆ TỔ QUỐC SAU 1975',
    introBody: [
      'Đất nước vừa thống nhất chưa kịp hàn gắn vết thương chiến tranh, nhân dân Việt Nam lại phải tiếp tục cầm súng chiến đấu chính nghĩa để bảo vệ độc lập, chủ quyền và toàn vẹn lãnh thổ trên cả hai đầu biên giới và ngoài biển khơi.',
      'Quân và dân ta đã đánh bại cuộc chiến tranh xâm lược biên giới Tây Nam (1975–1979) đồng thời làm tròn nghĩa vụ quốc tế cứu nhân dân Campuchia khỏi họa diệt chủng, kiên cường bảo vệ biên giới phía Bắc (1979–1989) và giữ vững chủ quyền Hoàng Sa, Trường Sa.',
    ],
    milestones: [
      { date: '05/1975 – 1978', text: 'Khmer Đỏ liên tiếp xâm phạm biên giới Tây Nam (Thổ Chu, Ba Chúc).' },
      { date: '07/01/1979', text: 'Phản công bảo vệ biên giới Tây Nam, giúp Campuchia lật đổ chế độ Pol Pot.' },
      { date: '17/02/1979', text: 'Quân và dân 6 tỉnh biên giới phía Bắc kiên cường chiến đấu bảo vệ Tổ quốc.' },
      { date: '1984 – 1989', text: 'Chiến đấu bảo vệ biên giới tại mặt trận Vị Xuyên (Hà Giang).' },
      { date: '14/03/1988', text: '64 chiến sĩ Hải quân anh dũng hy sinh bảo vệ đảo Gạc Ma, Trường Sa.' },
      { date: '1989', text: 'Xây dựng hệ thống Nhà giàn DK1 khẳng định chủ quyền thềm lục địa phía Nam.' },
    ],
  },
  {
    id: 'zone5',
    index: 5,
    shortLabel: 'Khu V (1986–Nay)',
    roman: 'KHU V',
    title: 'Việt Nam từ năm 1986 đến nay',
    period: '1986 – Nay',
    subtitle: 'Công cuộc Đổi mới, phát triển kinh tế – xã hội, quốc phòng hiện đại và hội nhập quốc tế',
    bounds: { minX: 18, maxX: 36, minZ: -10, maxZ: 10 },
    height: 6.2,
    spawn: { x: 27.0, z: -7.5, yaw: Math.PI }, // Facing +Z (South / East modern hall)
    doorways: [
      { wall: 'north', min: 24.8, max: 29.2, height: 4.1, leadsTo: 'zone4', label: 'KHU IV (SAU 1975)' },
      { wall: 'west', min: -2.2, max: 2.2, height: 4.1, leadsTo: 'hall', label: 'TRỞ VỀ SẢNH CHÍNH' },
    ],
    theme: {
      wallColor: 0xf1ece1,
      accentWall: 'east',
      accentColor: 0x7b181d,
      floorStyle: 'travertine_modern',
      ceilingColor: 0x2c2824,
      trimColor: 0xcba14b,
      ambientColor: 0xfffaf0,
      ambientIntensity: 0.78,
      keyLightColor: 0xfff6e6,
      keyLightIntensity: 1.4,
      accentLightColor: 0xffe4b3,
      skylight: true,
      mapColor: '#b38632',
    },
    neighbors: ['zone4', 'hall'],
    introTitle: 'KHU V · VIỆT NAM TỪ 1986 ĐẾN NAY',
    introBody: [
      'Đại hội đại biểu toàn quốc lần thứ VI của Đảng (12/1986) khởi xướng công cuộc Đổi mới toàn diện, đưa Việt Nam chuyển sang nền kinh tế thị trường định hướng xã hội chủ nghĩa, mở ra kỷ nguyên phát triển năng động.',
      'Từ một quốc gia thiếu lương thực và bị bao vây cấm vận, Việt Nam đã trở thành nền kinh tế hội nhập sâu rộng (ASEAN 1995, APEC 1998, WTO 2007), kết cấu hạ tầng hiện đại, quốc phòng toàn dân vững mạnh, kiên định bảo vệ chủ quyền trong thời kỳ mới.',
    ],
    milestones: [
      { date: '12/1986', text: 'Đại hội VI của Đảng khởi xướng đường lối Đổi mới toàn diện.' },
      { date: '28/07/1995', text: 'Việt Nam chính thức gia nhập Hiệp hội các quốc gia Đông Nam Á (ASEAN).' },
      { date: '11/1998', text: 'Gia nhập Diễn đàn Hợp tác Kinh tế châu Á – Thái Bình Dương (APEC).' },
      { date: '11/01/2007', text: 'Trở thành thành viên chính thức thứ 150 của Tổ chức Thương mại Thế giới (WTO).' },
      { date: '2017 & 2020', text: 'Đăng cai thành công APEC 2017; Chủ tịch ASEAN 2020 & Ủy viên không thường trực HĐBA LHQ.' },
      { date: 'Hiện nay', text: 'Hiện đại hóa quốc phòng, phát triển bền vững, bảo vệ vững chắc chủ quyền lãnh thổ và biển đảo.' },
    ],
  },
];

export const CORRIDORS = [
  {
    id: 'c0',
    from: 'hall',
    to: 'zone1',
    bounds: { minX: -18, maxX: -10, minZ: -2.2, maxZ: 2.2 },
    height: 4.1,
    axis: 'x',
    signForward: 'KHU I · CÁCH MẠNG THÁNG TÁM 1945',
    signBackward: 'SẢNH CHÍNH',
  },
  {
    id: 'c1',
    from: 'zone1',
    to: 'zone2',
    bounds: { minX: -29.2, maxX: -24.8, minZ: -18, maxZ: -10 },
    height: 4.1,
    axis: 'z',
    signForward: 'KHU II · KHÁNG CHIẾN CHỐNG PHÁP (1945–1954)',
    signBackward: 'KHU I · CÁCH MẠNG THÁNG TÁM 1945',
  },
  {
    id: 'c2',
    from: 'zone2',
    to: 'zone3',
    bounds: { minX: -18, maxX: -10, minZ: -30.2, maxZ: -25.8 },
    height: 4.1,
    axis: 'x',
    signForward: 'KHU III · KHÁNG CHIẾN CHỐNG MỸ (1954–1975)',
    signBackward: 'KHU II · KHÁNG CHIẾN CHỐNG PHÁP (1945–1954)',
  },
  {
    id: 'c3',
    from: 'zone3',
    to: 'zone4',
    bounds: { minX: 10, maxX: 18, minZ: -30.2, maxZ: -25.8 },
    height: 4.1,
    axis: 'x',
    signForward: 'KHU IV · BẢO VỆ TỔ QUỐC SAU 1975',
    signBackward: 'KHU III · KHÁNG CHIẾN CHỐNG MỸ (1954–1975)',
  },
  {
    id: 'c4',
    from: 'zone4',
    to: 'zone5',
    bounds: { minX: 24.8, maxX: 29.2, minZ: -18, maxZ: -10 },
    height: 4.1,
    axis: 'z',
    signForward: 'KHU V · VIỆT NAM TỪ 1986 ĐẾN NAY',
    signBackward: 'KHU IV · BẢO VỆ TỔ QUỐC SAU 1975',
  },
  {
    id: 'c5',
    from: 'zone5',
    to: 'hall',
    bounds: { minX: 10, maxX: 18, minZ: -2.2, maxZ: 2.2 },
    height: 4.1,
    axis: 'x',
    signForward: 'TRỞ VỀ SẢNH CHÍNH',
    signBackward: 'KHU V · VIỆT NAM TỪ 1986 ĐẾN NAY',
  },
];

export const ZONE_MAP = Object.fromEntries(ZONES.map((z) => [z.id, z]));

/**
 * Determine which zone (or corridor's nearest zone) contains world coordinates (x, z).
 */
export function getZoneAtPosition(x, z) {
  for (const zone of ZONES) {
    const b = zone.bounds;
    if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ) {
      return zone;
    }
  }
  for (const cor of CORRIDORS) {
    const b = cor.bounds;
    if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ) {
      // Return closer endpoint zone
      const midX = (b.minX + b.maxX) / 2;
      const midZ = (b.minZ + b.maxZ) / 2;
      const fromZ = ZONE_MAP[cor.from];
      const toZ = ZONE_MAP[cor.to];
      const dFrom = Math.hypot(
        x - (fromZ.bounds.minX + fromZ.bounds.maxX) / 2,
        z - (fromZ.bounds.minZ + fromZ.bounds.maxZ) / 2
      );
      const dTo = Math.hypot(
        x - (toZ.bounds.minX + toZ.bounds.maxX) / 2,
        z - (toZ.bounds.minZ + toZ.bounds.maxZ) / 2
      );
      return dTo < dFrom ? toZ : fromZ;
    }
  }
  return ZONE_MAP.hall;
}
