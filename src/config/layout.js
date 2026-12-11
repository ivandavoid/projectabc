/**
 * Museum architectural floorplan, zone definitions, corridors, doorways, and themed palettes.
 * World coordinate system: 1 unit = 1 meter, Y-up, eye height = 1.72m.
 *
 * Expanded 9-room layout:
 * - hall (Sảnh chính)
 * - zone1 (Khu I · 1945) <-> South corridor c6 -> diorama_1944 (Rừng Trần Hưng Đạo 22/12/1944)
 * - zone2 (Khu II · 1945–1954) <-> West corridor c7 -> diorama_1946 (60 Ngày Đêm Hà Nội 1946)
 * - zone3 (Khu III · 1954–1975)
 * - zone4 (Khu IV · Sau 1975) <-> North corridor c8 -> zone4b (Phòng Nghĩa vụ Quốc tế Campuchia)
 * - zone5 (Khu V · 1986–Nay)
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
    height: 8.2,
    spawn: { x: 0, z: 6.4, yaw: 0 }, // Facing -Z (North feature wall + Monumental Ho Chi Minh Quote)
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
      'Đi theo hướng Tây (trái) để bắt đầu hành trình theo trình tự lịch sử từ Khu I đến Khu V cùng các không gian tái hiện lịch sử 1:1 và phòng trưng bày chuyên đề.',
    ],
  },
  {
    id: 'zone1',
    index: 1,
    shortLabel: 'Khu I (1945)',
    roman: 'KHU I',
    title: 'Cách mạng tháng Tám và Quốc khánh 2/9/1945',
    period: '1927 – 9/1945',
    subtitle: 'Từ Đường Kách Mệnh, Tiến quân ca đến Tổng khởi nghĩa và Khai sinh nước Việt Nam Dân chủ Cộng hòa',
    bounds: { minX: -36, maxX: -18, minZ: -10, maxZ: 10 },
    height: 6.0,
    spawn: { x: -20.5, z: 0, yaw: Math.PI / 2 }, // Facing -X (West focal wall)
    doorways: [
      { wall: 'east', min: -2.2, max: 2.2, height: 4.1, leadsTo: 'hall', label: 'SẢNH CHÍNH' },
      { wall: 'north', min: -29.2, max: -24.8, height: 4.1, leadsTo: 'zone2', label: 'TIẾP TỤC: KHU II (1945–1954)' },
      { wall: 'south', min: -29.2, max: -24.8, height: 4.1, leadsTo: 'diorama_1944', label: 'RỪNG TRẦN HƯNG ĐẠO (22/12/1944)' },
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
    neighbors: ['hall', 'zone2', 'diorama_1944'],
    introTitle: 'KHU I · CÁCH MẠNG THÁNG TÁM & QUỐC KHÁNH 2/9/1945',
    introBody: [
      'Từ nền tảng lý luận cách mạng trong tác phẩm Đường Kách Mệnh (1927), khí thế hào hùng của Tiến quân ca (1944) đến thời cơ lịch sử tháng 8/1945, toàn dân tộc đồng loạt đứng lên Tổng khởi nghĩa giành chính quyền trên cả nước.',
      'Chiều 2/9/1945 tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa. Đi lối hướng Nam để tham quan không gian tái hiện Lễ thành lập Đội Việt Nam Tuyên truyền Giải phóng quân (22/12/1944).',
    ],
    milestones: [
      { date: '1927', text: 'Nguyễn Ái Quốc xuất bản tác phẩm Đường Kách Mệnh tại Quảng Châu.' },
      { date: '11/1944', text: 'Nhạc sĩ Văn Cao sáng tác Tiến quân ca — sau trở thành Quốc ca.' },
      { date: '22/12/1944', text: 'Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân tại Cao Bằng.' },
      { date: '16/08/1945', text: 'Quốc dân Đại hội Tân Trào quyết định Tổng khởi nghĩa.' },
      { date: '19/08/1945', text: 'Nhân dân Hà Nội giành chính quyền thắng lợi.' },
      { date: '23–25/08/1945', text: 'Khởi nghĩa thắng lợi tại Huế (23/8) và Sài Gòn (25/8).' },
      { date: '02/09/1945', text: 'Tuyên ngôn Độc lập tại Quảng trường Ba Đình, Hà Nội.' },
    ],
  },
  {
    id: 'diorama_1944',
    index: 6,
    shortLabel: 'Rừng Trần Hưng Đạo (1944)',
    roman: 'TÁI HIỆN 1944',
    title: 'Lễ thành lập Đội Việt Nam Tuyên truyền Giải phóng quân',
    period: '22/12/1944 · Cao Bằng',
    subtitle: 'Không gian 3D tái dựng lịch sử 1:1 tại Khu rừng Trần Hưng Đạo, huyện Nguyên Bình, tỉnh Cao Bằng',
    bounds: { minX: -38, maxX: -16, minZ: 18, maxZ: 38 },
    height: 7.4,
    spawn: { x: -27.0, z: 20.4, yaw: Math.PI }, // Facing +Z into the forest clearing ceremony
    doorways: [
      { wall: 'north', min: -29.2, max: -24.8, height: 4.1, leadsTo: 'zone1', label: 'TRỞ VỀ KHU I (1945)' },
    ],
    theme: {
      wallColor: 0x243326,
      accentWall: 'south',
      accentColor: 0x1a291d,
      floorStyle: 'forest_clearing',
      ceilingColor: 0x16241b,
      trimColor: 0xb68d40,
      ambientColor: 0xe6f2dc,
      ambientIntensity: 0.72,
      keyLightColor: 0xfff0c8,
      keyLightIntensity: 1.38,
      accentLightColor: 0xcfe2b8,
      skylight: true,
      mapColor: '#3d6b44',
    },
    neighbors: ['zone1'],
    isDiorama: true,
    introTitle: 'TÁI HIỆN 22/12/1944 · RỪNG TRẦN HƯNG ĐẠO',
    introBody: [
      'Thực hiện Chỉ thị của Lãnh tụ Hồ Chí Minh, ngày 22/12/1944 tại khu rừng Trần Hưng Đạo (châu Nguyên Bình, tỉnh Cao Bằng), đồng chí Võ Nguyên Giáp tuyên bố thành lập Đội Việt Nam Tuyên truyền Giải phóng quân — tiền thân của Quân đội nhân dân Việt Nam.',
      'Đội gồm 34 chiến sĩ biên chế thành 3 tiểu đội (Hoàng Sâm làm Đội trưởng, Xích Thắng làm Chính trị viên), sau lễ thành lập đã đánh thắng liên tiếp hai trận Phai Khắt (25/12) và Nà Ngần (26/12/1944). Bạn có thể đi bộ vòng quanh bãi đất rừng để quan sát toàn cảnh hoạt cảnh tái dựng.',
    ],
    milestones: [
      { date: '12/1944', text: 'Lãnh tụ Hồ Chí Minh ra Chỉ thị thành lập Đội VNTTGPQ.' },
      { date: '22/12/1944', text: '34 chiến sĩ tuyên thệ dưới cờ đỏ sao vàng tại rừng Trần Hưng Đạo.' },
      { date: '25/12/1944', text: 'Trận đầu đánh thắng giòn giã tại đồn Phai Khắt.' },
      { date: '26/12/1944', text: 'Tiếp tục tiêu diệt đồn Nà Ngần, mở truyền thống "ra quân là đánh thắng".' },
      { date: '15/05/1945', text: 'Thống nhất với Cứu quốc quân thành Việt Nam Giải phóng quân.' },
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
      { wall: 'west', min: -30.2, max: -25.8, height: 4.1, leadsTo: 'diorama_1946', label: 'HOẠT CẢNH 60 NGÀY ĐÊM HÀ NỘI (1946)' },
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
    neighbors: ['zone1', 'zone3', 'diorama_1946'],
    introTitle: 'KHU II · KHÁNG CHIẾN CHỐNG PHÁP (1945–1954)',
    introBody: [
      'Đêm 19/12/1946, Chủ tịch Hồ Chí Minh ra Lời kêu gọi Toàn quốc kháng chiến; quân và dân Hà Nội anh dũng chiến đấu 60 ngày đêm giam chân địch trong lòng Thủ đô. Đi lối hướng Tây để bước trực tiếp vào không gian phố cổ Hà Nội mùa đông 1946 tỷ lệ 1:1.',
      'Trải qua Việt Bắc 1947, Biên giới 1950 và đỉnh cao là Chiến thắng Điện Biên Phủ (7/5/1954), buộc Pháp ký Hiệp định Genève (21/7/1954).',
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
    id: 'diorama_1946',
    index: 7,
    shortLabel: 'Hà Nội 60 Ngày Đêm (1946)',
    roman: 'TÁI HIỆN 1946',
    title: 'Hoạt cảnh 60 ngày đêm bảo vệ Thủ đô Hà Nội',
    period: '19/12/1946 – 17/02/1947',
    subtitle: 'Không gian phố cổ Hà Nội tỷ lệ 1:1 tái hiện khí phách "Quyết tử cho Tổ quốc quyết sinh"',
    bounds: { minX: -72, maxX: -44, minZ: -42, maxZ: -14 },
    height: 8.4,
    spawn: { x: -46.8, z: -28.0, yaw: Math.PI / 2 }, // Facing -X down the 1:1 Old Quarter street
    doorways: [
      { wall: 'east', min: -30.2, max: -25.8, height: 4.1, leadsTo: 'zone2', label: 'TRỞ VỀ KHU II (1945–1954)' },
    ],
    theme: {
      wallColor: 0x222530,
      accentWall: 'west',
      accentColor: 0x1a1d28,
      floorStyle: 'hanoi_street_1946',
      ceilingColor: 0x111420,
      trimColor: 0xb68d40,
      ambientColor: 0xd0d8ea,
      ambientIntensity: 0.56,
      keyLightColor: 0xffca88,
      keyLightIntensity: 1.25,
      accentLightColor: 0xff9b52,
      skylight: false,
      mapColor: '#6b3b2c',
    },
    neighbors: ['zone2'],
    isDiorama: true,
    introTitle: 'TÁI HIỆN 1946 · 60 NGÀY ĐÊM BẢO VỆ THỦ ĐÔ',
    introBody: [
      'Từ 20 giờ ngày 19/12/1946 đến 17/02/1947, quân dân Liên khu I và Trung đoàn Thủ đô đã biến từng ngôi nhà, góc phố cổ Hà Nội thành chiến lũy kiên cường bằng bao cát, bàn ghế, xe gỗ và đường ray tàu điện.',
      'Cuộc chiến đấu suốt 60 ngày đêm đã giam chân và tiêu hao sinh lực địch, tạo điều kiện quý báu để Trung ương Đảng, Chính phủ và nhân dân tản cư an toàn lên chiến khu Việt Bắc chuẩn bị kháng chiến lâu dài.',
    ],
    milestones: [
      { date: '19/12/1946', text: '20h đèn điện Hà Nội tắt, Pháo đài Láng phát pháo lệnh kháng chiến.' },
      { date: '12/1946', text: 'Nhân dân đắp chiến lũy trên các tuyến phố Hàng Đào, Hàng Ngang, Đồng Xuân.' },
      { date: '06/01/1947', text: 'Thành lập Trung đoàn Liên khu I (sau mang danh hiệu Trung đoàn Thủ đô).' },
      { date: '14/02/1947', text: 'Trận đánh ác liệt bảo vệ chợ Đồng Xuân với tinh thần "Quyết tử".' },
      { date: '17/02/1947', text: 'Trung đoàn Thủ đô rút quân bí mật qua gầm cầu Long Biên lên chiến khu an toàn.' },
    ],
  },
  {
    id: 'zone3',
    index: 3,
    shortLabel: 'Khu III (1954–1975)',
    roman: 'KHU III',
    title: 'Kháng chiến chống Mỹ, cứu nước',
    period: '1954 – 1975',
    subtitle: 'Xẻ dọc Trường Sơn đi cứu nước — Tết Mậu Thân 1968 đến Đại thắng mùa Xuân 1975',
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
      'Từ tuyến đường Trường Sơn huyền thoại, trận đánh táo bạo của Biệt động Sài Gòn trong Tết Mậu Thân 1968 (với chiếc Renault Juvaquatre), "Điện Biên Phủ trên không" (12/1972), Hiệp định Paris (1973) đến Đại thắng 30/4/1975.',
    ],
    milestones: [
      { date: '07/1954', text: 'Vĩ tuyến 17 – cầu Hiền Lương trở thành giới tuyến tạm thời.' },
      { date: '19/05/1959', text: 'Mở đường Trường Sơn – đường Hồ Chí Minh chi viện miền Nam.' },
      { date: '01/1960', text: 'Phong trào Đồng Khởi bùng nổ mạnh mẽ ở miền Nam.' },
      { date: '31/01/1968', text: 'Tổng tiến công Tết Mậu Thân — Biệt động 6 tiến công Bộ Tổng tham mưu ngụy.' },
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
    subtitle: 'Bảo vệ vững chắc biên giới Tây Nam, biên giới phía Bắc, chủ quyền biển đảo và nghĩa vụ quốc tế',
    bounds: { minX: 18, maxX: 36, minZ: -38, maxZ: -18 },
    height: 5.8,
    spawn: { x: 20.5, z: -28.0, yaw: -Math.PI / 2 }, // Facing +X toward East focal wall
    doorways: [
      { wall: 'west', min: -30.2, max: -25.8, height: 4.1, leadsTo: 'zone3', label: 'KHU III (1954–1975)' },
      { wall: 'north', min: 24.8, max: 29.2, height: 4.1, leadsTo: 'zone4b', label: 'PHÒNG NGHĨA VỤ QUỐC TẾ CAMPUCHIA (1978–1989)' },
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
    neighbors: ['zone3', 'zone4b', 'zone5'],
    introTitle: 'KHU IV · BẢO VỆ TỔ QUỐC SAU 1975',
    introBody: [
      'Đất nước vừa thống nhất chưa kịp hàn gắn vết thương chiến tranh, nhân dân Việt Nam tiếp tục chiến đấu chính nghĩa để bảo vệ biên giới Tây Nam (1975–1979), biên giới phía Bắc (1979–1989) và chủ quyền biển đảo Hoàng Sa, Trường Sa.',
      'Đi lối hướng Bắc để bước vào Phòng chuyên đề Nghĩa vụ Quốc tế tại Campuchia (1978–1989) với các hiện vật kỷ vật quân báo, trinh sát và công tác văn thư của Quân tình nguyện Việt Nam.',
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
    id: 'zone4b',
    index: 8,
    shortLabel: 'Nghĩa vụ QT Campuchia',
    roman: 'KHU IV-B',
    title: 'Phòng Nghĩa vụ Quốc tế tại Campuchia',
    period: '1978 – 1989',
    subtitle: 'Quân tình nguyện Việt Nam giúp nhân dân Campuchia thoát họa diệt chủng và hồi sinh đất nước',
    bounds: { minX: 18, maxX: 36, minZ: -60, maxZ: -46 },
    height: 5.8,
    spawn: { x: 27.0, z: -48.2, yaw: 0 }, // Facing -Z (North focal wall with 3 vitrine pedestals)
    doorways: [
      { wall: 'south', min: 24.8, max: 29.2, height: 4.1, leadsTo: 'zone4', label: 'TRỞ VỀ KHU IV (BẢO VỆ TỔ QUỐC)' },
    ],
    theme: {
      wallColor: 0x2b2d30,
      accentWall: 'north',
      accentColor: 0x3b2323,
      floorStyle: 'granite_memorial',
      ceilingColor: 0x17181a,
      trimColor: 0xc69c47,
      ambientColor: 0xefe9de,
      ambientIntensity: 0.65,
      keyLightColor: 0xffe9c8,
      keyLightIntensity: 1.3,
      accentLightColor: 0xc9b48a,
      skylight: true,
      mapColor: '#485d78',
    },
    neighbors: ['zone4'],
    introTitle: 'KHU IV-B · NGHĨA VỤ QUỐC TẾ TẠI CAMPUCHIA',
    introBody: [
      'Đáp lời kêu gọi của Mặt trận Đoàn kết Dân tộc Cứu nước Campuchia và thực hiện quyền tự vệ chính đáng bảo vệ biên giới Tây Nam, Quân tình nguyện và chuyên gia Việt Nam đã sát cánh cùng nhân dân Campuchia lật đổ chế độ diệt chủng Pol Pot (7/1/1979) và giúp bạn xây dựng lại đất nước suốt giai đoạn 1979–1989.',
      'Phòng trưng bày giới thiệu các hiện vật gắn với nhiệm vụ quân báo Mặt trận 479, chứng tích thu được từ quân Pol Pot (1/5/1978) và hiện vật công tác của Đoàn 341, Quân khu 4.',
    ],
    milestones: [
      { date: '01/05/1978', text: 'Chiến đấu bảo vệ biên giới Tây Nam, thu giữ các trang bị của quân Pol Pot.' },
      { date: '23/12/1978', text: 'Quân và dân ta mở cuộc tổng phản công trên toàn tuyến biên giới Tây Nam.' },
      { date: '07/01/1979', text: 'Giải phóng Phnôm Pênh, cứu nhân dân Campuchia khỏi họa diệt chủng.' },
      { date: '1979 – 1989', text: 'Quân tình nguyện Việt Nam (Mặt trận 479, Đoàn 341...) làm nhiệm vụ quốc tế.' },
      { date: '09/1989', text: 'Hoàn thành vẻ vang nghĩa vụ quốc tế, rút toàn bộ Quân tình nguyện về nước.' },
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
  {
    id: 'c6',
    from: 'zone1',
    to: 'diorama_1944',
    bounds: { minX: -29.2, maxX: -24.8, minZ: 10, maxZ: 18 },
    height: 4.1,
    axis: 'z',
    signForward: 'RỪNG TRẦN HƯNG ĐẠO · 22/12/1944',
    signBackward: 'KHU I · CÁCH MẠNG THÁNG TÁM 1945',
  },
  {
    id: 'c7',
    from: 'zone2',
    to: 'diorama_1946',
    bounds: { minX: -44, maxX: -36, minZ: -30.2, maxZ: -25.8 },
    height: 4.1,
    axis: 'x',
    signForward: '60 NGÀY ĐÊM BẢO VỆ THỦ ĐÔ (1946)',
    signBackward: 'KHU II · KHÁNG CHIẾN CHỐNG PHÁP',
  },
  {
    id: 'c8',
    from: 'zone4',
    to: 'zone4b',
    bounds: { minX: 24.8, maxX: 29.2, minZ: -46, maxZ: -38 },
    height: 4.1,
    axis: 'z',
    signForward: 'PHÒNG NGHĨA VỤ QUỐC TẾ CAMPUCHIA',
    signBackward: 'KHU IV · BẢO VỆ TỔ QUỐC SAU 1975',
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
