# Bảo Tàng Lịch Sử Ảo 3D — Việt Nam (1945 – Nay)

Website bảo tàng lịch sử ảo 3D WebGL dựng bằng **HTML5, CSS3, JavaScript (ES Modules) và Three.js**, tái hiện hành trình lịch sử:

> **Cách mạng tháng Tám năm 1945, Chiến tranh giải phóng dân tộc và Chiến tranh bảo vệ Tổ quốc trong lịch sử Việt Nam (từ tháng 8 năm 1945 đến nay).**

## Kiến trúc không gian 3D

Bảo tàng được thiết kế theo bố cục liên hoàn gồm **Sảnh chính**, **5 khu triển lãm chuyên đề** và **6 hành lang kết nối** với vật liệu PBR, ánh sáng, bóng đổ và phát hiện va chạm (AABB collision detection):

1. **Sảnh chính**: Giới thiệu chủ đề, sa bàn 3D lãnh thổ Việt Nam (đất liền cùng hai quần đảo Hoàng Sa và Trường Sa), mô hình 3D Trống đồng Đông Sơn – Ngọc Lũ, bảng sơ đồ 5 khu triển lãm và ảnh tư liệu Quảng trường Ba Đình.
2. **Khu I – Cách mạng tháng Tám năm 1945**: Tổng khởi nghĩa tại Hà Nội (19/8), Huế (23/8 – Chiếu thoái vị), Sài Gòn (25/8), Tuyên ngôn Độc lập (2/9/1945), cùng 4 mô hình 3D tái dựng: Lễ đài Độc lập, Ấn kiếm thoái vị, Quốc kỳ Cờ Đỏ Sao Vàng 1945 và Máy in Báo Cứu Quốc.
3. **Khu II – Kháng chiến chống thực dân Pháp (1945–1954)**: Toàn quốc kháng chiến 19/12/1946, Pháo đài Láng, Chiến dịch Biên giới 1950 (Đông Khê), Chiến dịch Điện Biên Phủ 1954, Hiệp định Genève 21/7/1954, cùng 4 mô hình 3D tái dựng: Lựu pháo 105mm, Xe đạp thồ, Bom ba càng Cảm tử quân và Sa bàn địa hình Lòng chảo Điện Biên Phủ.
4. **Khu III – Kháng chiến chống Mỹ, cứu nước (1954–1975)**: Cầu Hiền Lương – Sông Bến Hải (vĩ tuyến 17), bản đồ Đường Trường Sơn, "Điện Biên Phủ trên không" (12/1972), Hiệp định Paris (1973), Đại thắng mùa Xuân 30/4/1975, cùng 4 mô hình 3D tái dựng: Xe tăng T-54B số hiệu 843, Tên lửa phòng không SAM-2, Xe tải quân sự Trường Sơn ZIL-157 và Máy bay tiêm kích MiG-21 số hiệu 4324.
5. **Khu IV – Chiến tranh bảo vệ Tổ quốc sau năm 1975**: Bảo vệ biên giới Tây Nam (Ba Chúc, phản công 1978–1979), bảo vệ biên giới phía Bắc (2/1979), bảo vệ chủ quyền biển đảo (Trường Sa, tưởng niệm 64 chiến sĩ Gạc Ma 14/3/1988), cùng 4 mô hình 3D tái dựng: Cột mốc chủ quyền Trường Sa, Cột mốc biên giới quốc gia, Nhà giàn DK1 và Tượng đài "Vòng tròn bất tử" Gạc Ma.
6. **Khu V – Việt Nam từ năm 1986 đến nay**: Công cuộc Đổi mới từ Đại hội VI, hạ tầng hiện đại, phát triển kinh tế – đô thị, hội nhập quốc tế (APEC, ASEAN, WTO), hiện đại hóa quốc phòng (Tàu hộ vệ tên lửa 011 Đinh Tiên Hoàng), cùng 4 mô hình 3D tái dựng: Tàu hộ vệ tên lửa Gepard 3.9, Biểu tượng Hội nhập Quốc tế, Cầu dây văng Nhật Tân và Tàu ngầm Kilo 636 số hiệu 182 Hà Nội.

## Điều khiển & Tương tác

- **Máy tính**: `WASD` hoặc phím mũi tên để di chuyển · Chuột (nhấp vào khung 3D hoặc giữ kéo chuột) để xoay góc nhìn · `E` hoặc nhấp vào hiện vật để xem chi tiết · `F` hoặc `/` tìm kiếm nội dung · `Q` mở khu vực ôn tập & trắc nghiệm · `M` mở bản đồ · `T` mở dòng thời gian · `ESC` mở menu tạm dừng.
- **Điện thoại / Máy tính bảng**: Joystick ảo bên trái để di chuyển · Vuốt nửa phải màn hình để xoay góc nhìn · Nút **Xem hiện vật** để tương tác.
- **Tương tác hiện vật & Thuyết minh âm thanh**: Phóng to/kéo ảnh tư liệu gốc, xoay 360° toàn bộ 22 mô hình 3D tái dựng, nghe thuyết minh giọng tiếng Việt dựng sẵn (58 tệp âm thanh MP3 cho toàn bộ 52 hiện vật và 6 khu triển lãm trong `assets/audio/`, tự động giảm nhỏ nhạc nền khi đọc thuyết minh).
- **Hệ thống Học tập & Trắc nghiệm (`[Q]`)**: Khu vực ôn tập kiến thức riêng với ngân hàng 40 câu hỏi lịch sử xác thực phủ đều 5 giai đoạn (gồm câu hỏi chọn 1 đáp án và chọn nhiều đáp án), phân loại theo giai đoạn, chủ đề và độ khó, hỗ trợ chế độ ôn tập từng chuyên đề và bài kiểm tra tổng hợp, hiển thị ngay đáp án đúng, giải thích ngắn gọn, nguồn tư liệu liên kết trực tiếp hiện vật và bảng tổng kết điểm số / ôn lại câu sai.
- **Hệ thống Tìm kiếm Nội dung (`[F]`)**: Thanh tìm kiếm nhanh trên HUD và bảng tra cứu nâng cao trên dữ liệu thật (52 hiện vật & mô hình 3D, 13 mốc thời gian, nhân vật, địa danh và văn kiện), hỗ trợ gõ tiếng Việt có dấu/không dấu, lọc theo 5 giai đoạn và loại nội dung, gợi ý từ khóa, xem chi tiết hoặc định vị trực tiếp tới vị trí hiện vật trong không gian 3D kèm tín hiệu dẫn đường.

## Nguồn tư liệu & Giấy phép

Toàn bộ ảnh tư liệu lịch sử, văn bản lưu trữ và bản đồ trong `assets/images/` đều là tư liệu thật được sưu tầm và kiểm chứng giấy phép (Public domain, CC0, CC BY, CC BY-SA) từ Wikimedia Commons, Trung tâm Lưu trữ Quốc gia III và các bảo tàng. Chi tiết nguồn gốc, tác giả và giấy phép từng tệp được lưu đầy đủ trong [`assets/images/credits.json`](./assets/images/credits.json) và hiển thị trực tiếp trong bảng chú thích của mỗi hiện vật. Mọi mô hình 3D đều được gắn nhãn rõ ràng là **"Mô hình 3D tái dựng minh họa"** để phân biệt với tư liệu gốc.

## Chạy cục bộ

Không cần bước build — mở trực tiếp bằng bất kỳ máy chủ tĩnh nào:

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Sau đó truy cập `http://127.0.0.1:8080/`.
