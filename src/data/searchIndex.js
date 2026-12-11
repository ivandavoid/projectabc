import { EXHIBITS, EXHIBIT_MAP } from './exhibits.js';
import { TIMELINE_EVENTS } from './timeline.js';
import { ZONE_MAP } from '../config/layout.js';

/**
 * Normalize Vietnamese strings for diacritic-insensitive, case-insensitive matching.
 */
export function normalizeVietnamese(str) {
  if (!str) return '';
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export const SEARCH_TYPES = [
  { id: 'all', label: 'Tất cả loại' },
  { id: 'exhibit', label: 'Ảnh & Hiện vật' },
  { id: 'model3d', label: 'Mô hình 3D' },
  { id: 'event', label: 'Sự kiện & Mốc thời gian' },
  { id: 'person', label: 'Nhân vật' },
  { id: 'place', label: 'Địa danh' },
  { id: 'document', label: 'Văn bản & Bản đồ' },
];

export const SEARCH_ZONES = [
  { id: 'all', label: 'Tất cả giai đoạn' },
  { id: 'hall', label: 'Sảnh chính' },
  { id: 'zone1', label: 'Khu I (1945)' },
  { id: 'zone2', label: 'Khu II (1945–1954)' },
  { id: 'zone3', label: 'Khu III (1954–1975)' },
  { id: 'zone4', label: 'Khu IV (Sau 1975)' },
  { id: 'zone5', label: 'Khu V (1986–Nay)' },
];

export const SEARCH_SUGGESTIONS = [
  'Đường Kách Mệnh',
  'Tiến quân ca',
  'Rừng Trần Hưng Đạo',
  '60 ngày đêm Hà Nội',
  'Điện Biên Phủ',
  'Renault Juvaquatre',
  'Xe tăng 843',
  'Canon FT',
  'La bàn Pol Pot',
  'Đoàn 341',
  'Gạc Ma',
  'Đổi mới 1986',
];

/**
 * Representative real archival preview images for 3D reconstructed models
 * (every path points to an existing verified archival photo inside assets/images/).
 */
const MODEL_PREVIEW_IMAGE = {
  model_vietnam_map: './assets/images/hall_ba_dinh.jpg',
  model_trong_dong: './assets/images/hall_ba_dinh.jpg',
  model_le_dai_1945: './assets/images/z1_ba_dinh_2_9.jpg',
  model_an_kiem: './assets/images/z1_hue_thoai_vi.jpg',
  model_co_do_sao_vang: './assets/images/z1_hanoi_19_8_1945.jpg',
  model_may_in_cuu_quoc: './assets/images/z1_opera_17_8_1945.jpg',
  model_duong_kach_menh: './assets/images/z1_duong_kach_menh_1927.jpg',
  model_tien_quan_ca: './assets/images/z1_tien_quan_ca_sheet.png',
  model_phao_105mm: './assets/images/z2_dien_bien_phu_flag.jpg',
  model_xe_dap_tho: './assets/images/z2_dien_bien_phu_flag.jpg',
  model_bom_ba_cang: './assets/images/z2_phao_dai_lang_1946.jpg',
  model_sa_ban_dbp: './assets/images/z2_dbp_map.jpg',
  model_tank_843: './assets/images/z3_tank_843_1975.jpg',
  model_sam2: './assets/images/z3_b52_hanoi_1972.jpg',
  model_xe_tai_truong_son: './assets/images/z3_truong_son_map.jpg',
  model_mig21_4324: './assets/images/z3_b52_hanoi_1972.jpg',
  model_renault_juvaquatre: './assets/images/z3_renault_juvaquatre_ref.jpg',
  model_cot_moc_truong_sa: './assets/images/z4_truong_sa_marker.jpg',
  model_cot_moc_bien_gioi: './assets/images/z4_north_1979_map.png',
  model_nha_gian_dk1: './assets/images/z4_truong_sa_marker.jpg',
  model_gac_ma_monument: './assets/images/z4_gac_ma_memorial.jpg',
  model_canon_ft_pistol: './assets/images/z4_canon_ft_ref.jpg',
  model_polpot_compass: './assets/images/z4_southwest_map.png',
  model_typewriter_341: './assets/images/z4_southwest_map.png',
  model_tau_011: './assets/images/z5_navy_011.jpg',
  model_hoi_nhap: './assets/images/z5_apec_2017.jpg',
  model_cau_nhat_tan: './assets/images/z5_nhat_tan_bridge.jpg',
  model_tau_ngam_kilo: './assets/images/z5_navy_011.jpg',
};

const ZONE_GROUP_MAP = {
  diorama_1944: 'zone1',
  diorama_1946: 'zone2',
  zone4b: 'zone4',
};

/**
 * Curated historical figures, landmarks, and key documents grounded directly in museum exhibits,
 * enabling users to search specifically by person, place, or historical document.
 */
const ENTITY_RECORDS = [
  // Nhân vật lịch sử
  {
    id: 'person_ho_chi_minh',
    type: 'person',
    typeLabel: 'Nhân vật lịch sử',
    zoneId: 'zone1',
    exhibitId: 'z1_ba_dinh_2_9',
    title: 'Chủ tịch Hồ Chí Minh (1890–1969)',
    date: '1945 – 1969',
    image: './assets/images/z1_ba_dinh_2_9.jpg',
    description:
      'Lãnh tụ vĩ đại của dân tộc Việt Nam — người đọc Tuyên ngôn Độc lập (2/9/1945), ra Lời kêu gọi Toàn quốc kháng chiến (19/12/1946) và trực tiếp chỉ đạo mặt trận Đông Khê trong Chiến dịch Biên giới 1950.',
    keywords: 'Bac Ho Nguyen Ai Quoc Chu tich Ho Chi Minh Ba Dinh Dong Khe Tuyen ngon Doc lap 1945 1946 1950',
  },
  {
    id: 'person_vo_nguyen_giap',
    type: 'person',
    typeLabel: 'Nhân vật lịch sử',
    zoneId: 'zone2',
    exhibitId: 'z2_dbp_flag',
    title: 'Đại tướng Võ Nguyên Giáp & Bộ Chỉ huy Điện Biên Phủ',
    date: 'Chiến dịch Điện Biên Phủ 1954',
    image: './assets/images/z2_dien_bien_phu_flag.jpg',
    description:
      'Tổng Tư lệnh Quân đội nhân dân Việt Nam, người đưa ra quyết định lịch sử chuyển phương châm từ "đánh nhanh, thắng nhanh" sang "đánh chắc, tiến chắc", làm nên chiến thắng Điện Biên Phủ 7/5/1954.',
    keywords: 'Dai tuong Vo Nguyen Giap Tong Tu lenh Dien Bien Phu danh chac tien chac 1954',
  },
  {
    id: 'person_bao_dai',
    type: 'person',
    typeLabel: 'Nhân vật lịch sử',
    zoneId: 'zone1',
    exhibitId: 'z1_hue_thoai_vi',
    title: 'Vua Bảo Đại — Lễ thoái vị chấm dứt chế độ phong kiến',
    date: '25–30/08/1945',
    image: './assets/images/z1_hue_thoai_vi.jpg',
    description:
      'Vị hoàng đế cuối cùng của triều Nguyễn đã ký Tuyên cáo thoái vị (25/8/1945) và trao ấn vàng "Hoàng đế chi bảo" cùng bảo kiếm cho Chính phủ Lâm thời tại Ngọ Môn, Huế ngày 30/8/1945.',
    keywords: 'Vua Bao Dai thoai vi Ngo Mon Hue an kiem Hoang de chi bao 1945',
  },
  {
    id: 'person_ngo_huy_quynh',
    type: 'person',
    typeLabel: 'Nhân vật lịch sử',
    zoneId: 'zone1',
    exhibitId: 'model_le_dai_1945',
    title: 'Kiến trúc sư Ngô Huy Quỳnh — Tác giả Lễ đài Độc lập',
    date: '01–02/09/1945',
    image: './assets/images/z1_ba_dinh_2_9.jpg',
    description:
      'Kiến trúc sư thiết kế Lễ đài Độc lập tại Quảng trường Ba Đình chỉ trong một đêm để phục vụ buổi lễ Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập ngày 02/09/1945.',
    keywords: 'Kien truc su Ngo Huy Quynh Le dai Doc lap Quang truong Ba Dinh 2/9/1945',
  },
  {
    id: 'person_bui_quang_than',
    type: 'person',
    typeLabel: 'Nhân vật lịch sử',
    zoneId: 'zone3',
    exhibitId: 'z3_tank_843',
    title: 'Đại đội trưởng Bùi Quang Thận & Kíp xe tăng 843',
    date: '30/04/1975',
    image: './assets/images/z3_tank_843_1975.jpg',
    description:
      'Chỉ huy xe tăng T-54B số hiệu 843 thuộc Lữ đoàn 203 tiến vào Dinh Độc Lập trưa 30/4/1975 và trực tiếp cắm lá cờ Mặt trận Dân tộc Giải phóng trên nóc Dinh.',
    keywords: 'Bui Quang Than xe tang 843 390 Lu doan 203 Dinh Doc Lap 30/4/1975',
  },
  {
    id: 'person_64_gac_ma',
    type: 'person',
    typeLabel: 'Nhân vật lịch sử',
    zoneId: 'zone4',
    exhibitId: 'z4_gac_ma',
    title: '64 Liệt sĩ Hải quân Gạc Ma — "Vòng tròn bất tử"',
    date: '14/03/1988',
    image: './assets/images/z4_gac_ma_memorial.jpg',
    description:
      '64 cán bộ, chiến sĩ Hải quân nhân dân Việt Nam đã anh dũng hy sinh ngày 14/3/1988 tại bãi đá Gạc Ma (quần đảo Trường Sa) để bảo vệ lá cờ Tổ quốc và chủ quyền biển đảo.',
    keywords: '64 liet si chien si Hai quan Gac Ma Vong tron bat tu Truong Sa 14/3/1988',
  },

  // Địa danh lịch sử
  {
    id: 'place_ba_dinh',
    type: 'place',
    typeLabel: 'Địa danh lịch sử',
    zoneId: 'hall',
    exhibitId: 'hall_ba_dinh',
    title: 'Quảng trường Ba Đình (Hà Nội)',
    date: 'Từ 02/09/1945 đến nay',
    image: './assets/images/hall_ba_dinh.jpg',
    description:
      'Nơi Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa (2/9/1945) và hiện là trung tâm chính trị quốc gia với Lăng Bác, Tòa nhà Quốc hội.',
    keywords: 'Quang truong Ba Dinh Ha Noi Tuyen ngon Doc lap Nha Quoc hoi',
  },
  {
    id: 'place_nha_hat_lon',
    type: 'place',
    typeLabel: 'Địa danh lịch sử',
    zoneId: 'zone1',
    exhibitId: 'z1_opera_17_8',
    title: 'Quảng trường Nhà hát Lớn Hà Nội',
    date: '17–19/08/1945',
    image: './assets/images/z1_opera_17_8_1945.jpg',
    description:
      'Địa điểm diễn ra cuộc mít tinh ngày 17/8/1945 và cuộc biểu dương lực lượng của hàng chục vạn nhân dân Thủ đô ngày 19/8/1945 mở màn giành chính quyền tại Hà Nội.',
    keywords: 'Nha hat Lon Ha Noi 17/8/1945 19/8/1945 Cach mang thang Tam',
  },
  {
    id: 'place_phao_dai_lang',
    type: 'place',
    typeLabel: 'Địa danh lịch sử',
    zoneId: 'zone2',
    exhibitId: 'z2_phao_dai_lang',
    title: 'Pháo đài Láng (Hà Nội)',
    date: '19/12/1946',
    image: './assets/images/z2_phao_dai_lang_1946.jpg',
    description:
      'Trận địa pháo cao xạ bắn phát đại bác mở màn Toàn quốc kháng chiến lúc 20 giờ tối 19/12/1946, bắt đầu 60 ngày đêm chiến đấu bảo vệ Thủ đô Hà Nội.',
    keywords: 'Phao dai Lang Ha Noi 19/12/1946 Toan quoc khang chien 60 ngay dem',
  },
  {
    id: 'place_dien_bien_phu',
    type: 'place',
    typeLabel: 'Địa danh lịch sử',
    zoneId: 'zone2',
    exhibitId: 'model_sa_ban_dbp',
    title: 'Lòng chảo Điện Biên Phủ — Mường Thanh',
    date: '13/03 – 07/05/1954',
    image: './assets/images/z2_dbp_map.jpg',
    description:
      'Thung lũng Mường Thanh bên sông Nậm Rốm nơi diễn ra 56 ngày đêm chiến đấu làm nên Chiến thắng Điện Biên Phủ 7/5/1954 "lừng lẫy năm châu, chấn động địa cầu".',
    keywords: 'Dien Bien Phu Muong Thanh Nam Rom doi A1 Him Lam Doc Lap De Castries 1954',
  },
  {
    id: 'place_hien_luong_ben_hai',
    type: 'place',
    typeLabel: 'Địa danh lịch sử',
    zoneId: 'zone3',
    exhibitId: 'z3_hien_luong',
    title: 'Cầu Hiền Lương — Sông Bến Hải (Vĩ tuyến 17, Quảng Trị)',
    date: '1954 – 1975',
    image: './assets/images/z3_hien_luong.jpg',
    description:
      'Giới tuyến quân sự tạm thời theo Hiệp định Genève 1954, chứng nhân lịch sử của 21 năm đất nước chia cắt và khát vọng thống nhất hai miền Bắc – Nam.',
    keywords: 'Cau Hien Luong Song Ben Hai vi tuyen 17 Quang Tri Vinh Linh Gio Linh',
  },
  {
    id: 'place_duong_truong_son',
    type: 'place',
    typeLabel: 'Địa danh lịch sử',
    zoneId: 'zone3',
    exhibitId: 'z3_truong_son_map',
    title: 'Đường Trường Sơn — Đường Hồ Chí Minh',
    date: '19/05/1959 – 1975',
    image: './assets/images/z3_truong_son_map.jpg',
    description:
      'Mạng lưới giao thông vận tải chiến lược huyền thoại do Đoàn 559 xây dựng xuyên dãy Trường Sơn, chi viện sức người và vũ khí cho chiến trường miền Nam.',
    keywords: 'Duong Truong Son Duong Ho Chi Minh Doan 559 ZIL-157 chi vien mien Nam',
  },
  {
    id: 'place_ba_chuc',
    type: 'place',
    typeLabel: 'Địa danh lịch sử',
    zoneId: 'zone4',
    exhibitId: 'z4_ba_chuc',
    title: 'Di tích Nhà mồ Ba Chúc (Tri Tôn, An Giang)',
    date: 'Tháng 04/1978',
    image: './assets/images/z4_ba_chuc_1978.jpg',
    description:
      'Chứng tích lịch sử đau thương tại biên giới Tây Nam ghi dấu tội ác của tập đoàn Khmer Đỏ Pol Pot và tính chính nghĩa của cuộc chiến tranh bảo vệ Tổ quốc.',
    keywords: 'Ba Chuc Tri Ton An Giang bien gioi Tay Nam Khmer Do Pol Pot 1978',
  },
  {
    id: 'place_truong_sa',
    type: 'place',
    typeLabel: 'Địa danh lịch sử',
    zoneId: 'zone4',
    exhibitId: 'z4_truong_sa',
    title: 'Quần đảo Trường Sa & Đảo Trường Sa Lớn (Khánh Hòa)',
    date: 'Chủ quyền thiêng liêng của Việt Nam',
    image: './assets/images/z4_truong_sa_marker.jpg',
    description:
      'Quần đảo tiền tiêu trên Biển Đông cùng Cột mốc chủ quyền đảo Trường Sa Lớn (08°38\'30"N – 111°55\'55"E), đảo Gạc Ma và Cụm Nhà giàn DK1.',
    keywords: 'Truong Sa Hoang Sa bien dao chu quyen Gac Ma DK1 Khanh Hoa',
  },
  {
    id: 'place_cau_nhat_tan',
    type: 'place',
    typeLabel: 'Địa danh lịch sử',
    zoneId: 'zone5',
    exhibitId: 'z5_nhat_tan',
    title: 'Cầu Nhật Tân (Sông Hồng, Hà Nội)',
    date: 'Khánh thành tháng 01/2015',
    image: './assets/images/z5_nhat_tan_bridge.jpg',
    description:
      'Cầu dây văng 5 trụ tháp biểu trưng cho 5 cửa ô Hà Nội, công trình giao thông trọng điểm thời kỳ Đổi mới và Công nghiệp hóa, Hiện đại hóa.',
    keywords: 'Cau Nhat Tan song Hong Ha Noi 5 tru thap ha tang hien dai 2015',
  },
  {
    id: 'person_van_cao',
    type: 'person',
    typeLabel: 'Nhân vật lịch sử',
    zoneId: 'zone1',
    exhibitId: 'model_tien_quan_ca',
    title: 'Nhạc sĩ Văn Cao — Tác giả Tiến quân ca (Quốc ca Việt Nam)',
    date: 'Tháng 11/1944 · Quốc khánh 02/09/1945',
    image: './assets/images/z1_tien_quan_ca_sheet.png',
    description:
      'Tác giả bản nhạc Tiến quân ca (11/1944), được Quốc dân Đại hội Tân Trào chọn làm Quốc ca nước Việt Nam Dân chủ Cộng hòa và cử hành bằng bộ kèn đồng ngày 2/9/1945.',
    keywords: 'Van Cao Tien quan ca Quoc ca ken dong Ban nhac Giai phong quan 1944 1945',
  },
  {
    id: 'person_nguyen_tan_mieng',
    type: 'person',
    typeLabel: 'Nhân vật lịch sử',
    zoneId: 'zone3',
    exhibitId: 'model_renault_juvaquatre',
    title: 'Đồng chí Nguyễn Tấn Miêng & Đội Biệt động 6 (Xe Renault Juvaquatre)',
    date: 'Đêm 31/01/1968 · Tết Mậu Thân',
    image: './assets/images/z3_renault_juvaquatre_ref.jpg',
    description:
      'Chiến sĩ Biệt động Sài Gòn đã dùng chiếc xe Renault Juvaquatre chở đội Biệt động 6 tiến công Bộ Tổng tham mưu ngụy đêm 31/01/1968.',
    keywords: 'Nguyen Tan Mieng Biet dong 6 Renault Juvaquatre Tet Mau Than 1968 Bo Tong tham muu',
  },
  {
    id: 'person_trieu_xuan_hoa',
    type: 'person',
    typeLabel: 'Nhân vật lịch sử',
    zoneId: 'zone4b',
    exhibitId: 'model_canon_ft_pistol',
    title: 'Trung úy Triệu Xuân Hòa — Tiểu đoàn Trinh sát 47, Mặt trận 479',
    date: '02/1978 – 07/1989',
    image: './assets/images/z4_canon_ft_ref.jpg',
    description:
      'Người sử dụng súng ngắn và máy ảnh film Canon FT trong thời gian thực hiện nhiệm vụ quốc tế tại Campuchia (Phòng Quân báo Mặt trận 479).',
    keywords: 'Trieu Xuan Hoa Canon FT sung ngan Tieu doan Trinh sat 47 Mat tran 479 Campuchia',
  },
  {
    id: 'person_nguyen_minh_compass',
    type: 'person',
    typeLabel: 'Hồ sơ hiện vật lịch sử',
    zoneId: 'zone4b',
    exhibitId: 'model_polpot_compass',
    title: 'Đồng chí Nguyễn Minh — Người thu được chiếc La bàn từ quân Pol Pot',
    date: '01/05/1978',
    image: './assets/images/z4_southwest_map.png',
    description:
      'Ghi nhận đồng chí Nguyễn Minh là người trực tiếp thu được hiện vật La bàn từ quân Pol Pot ngày 01/05/1978.',
    keywords: 'Nguyen Minh la ban Pol Pot 1/5/1978 thu duoc Campuchia bien gioi Tay Nam',
  },
  {
    id: 'place_rung_tran_hung_dao',
    type: 'place',
    typeLabel: 'Địa danh lịch sử',
    zoneId: 'diorama_1944',
    exhibitId: 'diorama_1944_scene',
    title: 'Khu rừng Trần Hưng Đạo (Nguyên Bình, Cao Bằng) — 22/12/1944',
    date: '22/12/1944',
    image: './assets/images/diorama_1944_vnttgpq.jpg',
    description:
      'Nơi diễn ra Lễ thành lập Đội Việt Nam Tuyên truyền Giải phóng quân (34 chiến sĩ) — tiền thân Quân đội nhân dân Việt Nam.',
    keywords: 'rung Tran Hung Dao Nguyen Binh Cao Bang 22/12/1944 Doi Viet Nam Tuyen truyen Giai phong quan 34 chien si Vo Nguyen Giap',
  },
  {
    id: 'place_hanoi_60_ngay_dem',
    type: 'place',
    typeLabel: 'Địa danh & Hoạt cảnh 1:1',
    zoneId: 'diorama_1946',
    exhibitId: 'diorama_1946_scene',
    title: 'Phố cổ Hà Nội — Hoạt cảnh 60 ngày đêm bảo vệ Thủ đô (1946–1947)',
    date: '19/12/1946 – 17/02/1947',
    image: './assets/images/diorama_1946_hanoi.jpg',
    description:
      'Không gian phố cổ tỷ lệ 1:1 tái hiện tuyến chiến lũy Hàng Đào, Hàng Ngang, Đồng Xuân và tinh thần "Quyết tử cho Tổ quốc quyết sinh".',
    keywords: '60 ngay dem bao ve Thu do Ha Noi 1946 Trung doan Thu do chien luy Lien khu I',
  },
];

let cachedIndex = null;

/**
 * Build and cache the complete real-data search index from EXHIBITS, TIMELINE_EVENTS, and entities.
 */
export function getSearchIndex() {
  if (cachedIndex) return cachedIndex;

  const records = [];

  // 1. All 52 Museum Exhibits (30 archival frames + 22 3D reconstructed models)
  for (const ex of EXHIBITS) {
    const zone = ZONE_MAP[ex.zoneId];
    const isModel = ex.kind === 'model3d';
    const isDiorama = ex.kind === 'diorama';
    const catLower = (ex.category || '').toLowerCase();
    const isDocument =
      !isModel &&
      !isDiorama &&
      (catLower.includes('tài liệu') ||
        catLower.includes('văn bản') ||
        catLower.includes('bản đồ'));

    const searchType = isModel ? 'model3d' : isDiorama ? 'place' : isDocument ? 'document' : 'exhibit';
    const typeLabel = isModel
      ? 'Mô hình 3D tái dựng'
      : isDiorama
        ? 'Không gian tái hiện 1:1'
        : isDocument
          ? 'Văn bản & Bản đồ gốc'
          : 'Ảnh & Tư liệu gốc';

    records.push({
      id: `ex_${ex.id}`,
      type: searchType,
      typeLabel,
      isModel3D: isModel,
      zoneId: ex.zoneId,
      zoneGroup: ZONE_GROUP_MAP[ex.zoneId] || ex.zoneId,
      zoneLabel: zone ? `${zone.roman} · ${zone.period}` : ex.zoneId,
      exhibitId: ex.id,
      title: ex.title,
      date: ex.date,
      image: ex.image || MODEL_PREVIEW_IMAGE[ex.id] || './assets/images/hall_ba_dinh.jpg',
      description: ex.description,
      extraText: `${ex.category} ${ex.personValue || ''} ${ex.unitValue || ''} ${ex.origin} ${ex.significance} ${ex.narration || ''}`,
      normTitle: normalizeVietnamese(ex.title),
      normDate: normalizeVietnamese(ex.date),
      normBody: normalizeVietnamese(
        `${ex.category} ${ex.personValue || ''} ${ex.unitValue || ''} ${ex.description} ${ex.significance} ${ex.origin} ${zone?.title || ''} ${zone?.period || ''}`
      ),
    });
  }

  // 2. All 13 Chronological Timeline Events
  for (let i = 0; i < TIMELINE_EVENTS.length; i++) {
    const ev = TIMELINE_EVENTS[i];
    const linked = EXHIBIT_MAP[ev.exhibitId];
    const zone = ZONE_MAP[ev.zoneId];
    records.push({
      id: `ev_${i}_${ev.exhibitId}`,
      type: 'event',
      typeLabel: 'Mốc thời gian & Sự kiện',
      isModel3D: false,
      zoneId: ev.zoneId,
      zoneLabel: zone ? `${zone.roman} · ${zone.period}` : ev.era,
      exhibitId: ev.exhibitId,
      title: `${ev.year} — ${ev.title}`,
      date: ev.year,
      image:
        (linked && (linked.image || MODEL_PREVIEW_IMAGE[linked.id])) ||
        './assets/images/hall_ba_dinh.jpg',
      description: ev.summary,
      extraText: `${ev.era} ${zone?.title || ''}`,
      normTitle: normalizeVietnamese(`${ev.year} ${ev.title}`),
      normDate: normalizeVietnamese(ev.year),
      normBody: normalizeVietnamese(`${ev.summary} ${ev.era} ${zone?.title || ''}`),
    });
  }

  // 3. Curated Historical Figures & Landmarks linked directly to real exhibits
  for (const ent of ENTITY_RECORDS) {
    const zone = ZONE_MAP[ent.zoneId];
    records.push({
      id: ent.id,
      type: ent.type,
      typeLabel: ent.typeLabel,
      isModel3D: false,
      zoneId: ent.zoneId,
      zoneGroup: ZONE_GROUP_MAP[ent.zoneId] || ent.zoneId,
      zoneLabel: zone ? `${zone.roman} · ${zone.period}` : ent.zoneId,
      exhibitId: ent.exhibitId,
      title: ent.title,
      date: ent.date,
      image: ent.image,
      description: ent.description,
      extraText: ent.keywords,
      normTitle: normalizeVietnamese(ent.title),
      normDate: normalizeVietnamese(ent.date),
      normBody: normalizeVietnamese(`${ent.description} ${ent.keywords} ${zone?.title || ''}`),
    });
  }

  cachedIndex = records;
  return cachedIndex;
}

/**
 * Execute keyword + era + content-type search across real museum data.
 * Returns results sorted by relevance score.
 */
export function searchMuseumContent({ query = '', zoneId = 'all', type = 'all' } = {}) {
  const index = getSearchIndex();
  const normQ = normalizeVietnamese(query);
  const tokens = normQ ? normQ.split(' ').filter((t) => t.length > 0) : [];

  const matches = [];

  for (const item of index) {
    if (zoneId !== 'all' && item.zoneId !== zoneId && item.zoneGroup !== zoneId) continue;
    if (type !== 'all' && item.type !== type) continue;

    if (tokens.length === 0) {
      // Browse mode when no query text is entered
      matches.push({ item, score: item.type === 'exhibit' || item.type === 'model3d' ? 10 : 5 });
      continue;
    }

    let score = 0;
    const combined = `${item.normTitle} ${item.normDate} ${item.normBody}`;

    // Require every token to appear somewhere in the item for high precision
    let allTokensPresent = true;
    for (const tok of tokens) {
      if (!combined.includes(tok)) {
        allTokensPresent = false;
        break;
      }
    }
    if (!allTokensPresent) continue;

    // Relevance scoring
    if (item.normTitle.includes(normQ)) score += 100;
    if (item.normDate.includes(normQ)) score += 60;
    for (const tok of tokens) {
      if (item.normTitle.includes(tok)) score += 28;
      if (item.normDate.includes(tok)) score += 18;
      if (item.normBody.includes(tok)) score += 8;
    }
    // Slight preference for primary museum exhibits when tied
    if (item.type === 'exhibit' || item.type === 'model3d' || item.type === 'document') {
      score += 4;
    }

    matches.push({ item, score });
  }

  matches.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title, 'vi'));
  return matches.map((m) => m.item);
}
