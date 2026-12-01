# Bảo Tàng Lịch Sử Ảo 3D — Việt Nam (1945 – Nay)

Website bảo tàng lịch sử ảo 3D WebGL dựng bằng **HTML5, CSS3, JavaScript (ES Modules) và Three.js**, tái hiện hành trình lịch sử:

> **Cách mạng tháng Tám năm 1945, Chiến tranh giải phóng dân tộc và Chiến tranh bảo vệ Tổ quốc trong lịch sử Việt Nam (từ tháng 8 năm 1945 đến nay).**

## Kiến trúc không gian 3D

Bảo tàng được thiết kế theo bố cục liên hoàn gồm **Sảnh chính**, **5 khu triển lãm chuyên đề** và **6 hành lang kết nối** với vật liệu PBR, ánh sáng, bóng đổ và phát hiện va chạm (AABB collision detection):

1. **Sảnh chính**: Giới thiệu chủ đề, sa bàn 3D lãnh thổ Việt Nam (đất liền cùng hai quần đảo Hoàng Sa và Trường Sa), bảng sơ đồ 5 khu triển lãm và ảnh tư liệu Quảng trường Ba Đình.
2. **Khu I – Cách mạng tháng Tám năm 1945**: Tổng khởi nghĩa tại Hà Nội (19/8), Huế (23/8 – Chiếu thoái vị), Sài Gòn (25/8), Tuyên ngôn Độc lập (2/9/1945), mô hình 3D tái dựng Lễ đài Độc lập và Ấn kiếm thoái vị.
3. **Khu II – Kháng chiến chống thực dân Pháp (1945–1954)**: Toàn quốc kháng chiến 19/12/1946, Pháo đài Láng, Chiến dịch Biên giới 1950 (Đông Khê), Chiến dịch Điện Biên Phủ 1954, Hiệp định Genève 21/7/1954, mô hình 3D tái dựng Lựu pháo 105mm và Xe đạp thồ.
4. **Khu III – Kháng chiến chống Mỹ, cứu nước (1954–1975)**: Cầu Hiền Lương – Sông Bến Hải (vĩ tuyến 17), bản đồ Đường Trường Sơn, "Điện Biên Phủ trên không" (12/1972), Hiệp định Paris (1973), Đại thắng mùa Xuân 30/4/1975, mô hình 3D tái dựng Xe tăng T-54B số hiệu 843 và Tên lửa phòng không SAM-2.
5. **Khu IV – Chiến tranh bảo vệ Tổ quốc sau năm 1975**: Bảo vệ biên giới Tây Nam (Ba Chúc, phản công 1978–1979), bảo vệ biên giới phía Bắc (2/1979), bảo vệ chủ quyền biển đảo (Trường Sa, tưởng niệm 64 chiến sĩ Gạc Ma 14/3/1988), mô hình 3D tái dựng Cột mốc chủ quyền Trường Sa và Cột mốc biên giới.
6. **Khu V – Việt Nam từ năm 1986 đến nay**: Công cuộc Đổi mới từ Đại hội VI, hạ tầng hiện đại, phát triển kinh tế – đô thị, hội nhập quốc tế (APEC, ASEAN, WTO), hiện đại hóa quốc phòng (Tàu hộ vệ tên lửa 011 Đinh Tiên Hoàng) và mô hình 3D tái dựng.

## Điều khiển & Tương tác

- **Máy tính**: `WASD` hoặc phím mũi tên để di chuyển · Chuột (nhấp vào khung 3D hoặc giữ kéo chuột) để xoay góc nhìn · `E` hoặc nhấp vào hiện vật để xem chi tiết · `M` mở bản đồ · `T` mở dòng thời gian · `ESC` mở menu tạm dừng.
- **Điện thoại / Máy tính bảng**: Joystick ảo bên trái để di chuyển · Vuốt nửa phải màn hình để xoay góc nhìn · Nút **Xem hiện vật** để tương tác.
- **Tương tác hiện vật**: Phóng to/kéo ảnh tư liệu gốc, xoay 360° mô hình 3D tái dựng, đọc thuyết minh và nghe đọc thuyết minh bằng giọng nói tiếng Việt.

## Nguồn tư liệu & Giấy phép

Toàn bộ ảnh tư liệu lịch sử, văn bản lưu trữ và bản đồ trong `assets/images/` đều là tư liệu thật được sưu tầm và kiểm chứng giấy phép (Public domain, CC0, CC BY, CC BY-SA) từ Wikimedia Commons, Trung tâm Lưu trữ Quốc gia III và các bảo tàng. Chi tiết nguồn gốc, tác giả và giấy phép từng tệp được lưu đầy đủ trong [`assets/images/credits.json`](./assets/images/credits.json) và hiển thị trực tiếp trong bảng chú thích của mỗi hiện vật. Mọi mô hình 3D đều được gắn nhãn rõ ràng là **"Mô hình 3D tái dựng minh họa"** để phân biệt với tư liệu gốc.

## Chạy cục bộ

Không cần bước build — mở trực tiếp bằng bất kỳ máy chủ tĩnh nào:

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Sau đó truy cập `http://127.0.0.1:8080/`.
