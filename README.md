# Bảo Tàng Lịch Sử Ảo 3D — Việt Nam (1945 – Nay)

Website bảo tàng lịch sử ảo 3D WebGL dựng bằng **HTML5, CSS3, JavaScript (ES Modules) và Three.js**, tái hiện hành trình lịch sử:

> **Cách mạng tháng Tám năm 1945, Chiến tranh giải phóng dân tộc và Chiến tranh bảo vệ Tổ quốc trong lịch sử Việt Nam (từ tháng 8 năm 1945 đến nay).**

## Kiến trúc không gian 3D

Bảo tàng được thiết kế theo bố cục liên hoàn gồm **Sảnh chính**, **5 khu triển lãm chuyên đề**, **Phòng Nghĩa vụ Quốc tế Campuchia (`Khu IV-B`)**, **2 không gian tái hiện lịch sử tỷ lệ 1:1 có thể đi bộ khám phá** và **9 hành lang kết nối** với vật liệu PBR, ánh sáng, bóng đổ, kiểm tra chắn tường (wall-occluded raycast) và phát hiện va chạm (AABB collision detection):

1. **Sảnh chính**: Câu trích dẫn nổi 3D chiếu điểm **“KHÔNG CÓ GÌ QUÝ HƠN ĐỘC LẬP TỰ DO” — HỒ CHÍ MINH**, sa bàn 3D lãnh thổ Việt Nam (đất liền cùng hai quần đảo Hoàng Sa và Trường Sa), mô hình 3D Trống đồng Đông Sơn – Ngọc Lũ, Kiosk Ôn tập Tổng hợp và ảnh tư liệu Quảng trường Ba Đình.
2. **Khu I – Cách mạng tháng Tám và Quốc khánh 2/9/1945**: Tác phẩm *Đường Kách Mệnh* (1927, ảnh gốc & mô hình 3D), bản nhạc *Tiến quân ca* (Văn Cao) kèm bộ kèn đồng & bản thu quân nhạc QĐNDVN, Tổng khởi nghĩa Hà Nội (19/8), Huế (23/8 – Chiếu thoái vị), Sài Gòn (25/8), Tuyên ngôn Độc lập (2/9/1945), Lễ đài Độc lập, Ấn kiếm thoái vị, Quốc kỳ 1945 và Máy in Báo Cứu Quốc.
   - **Không gian tái hiện 1:1 — Lễ thành lập Đội Việt Nam Tuyên truyền Giải phóng quân (22/12/1944)**: Kết nối hướng Nam từ Khu I, tái dựng bãi đất rừng Trần Hưng Đạo (Nguyên Bình, Cao Bằng) với 34 chiến sĩ trong 3 tiểu đội, đồng chí Võ Nguyên Giáp, cờ đỏ sao vàng và lối đi bộ quan sát 360°.
3. **Khu II – Kháng chiến chống thực dân Pháp (1945–1954)**: Toàn quốc kháng chiến 19/12/1946, Pháo đài Láng, Chiến dịch Biên giới 1950 (Đông Khê), Chiến dịch Điện Biên Phủ 1954, Hiệp định Genève 21/7/1954, Lựu pháo 105mm, Xe đạp thồ, Bom ba càng Cảm tử quân và Sa bàn địa hình Lòng chảo Điện Biên Phủ.
   - **Không gian tái hiện 1:1 — Hoạt cảnh 60 ngày đêm bảo vệ Thủ đô Hà Nội (19/12/1946 – 17/02/1947)**: Kết nối hướng Tây từ Khu II, tái dựng tuyến phố cổ Hà Nội 1946 tỷ lệ 1:1 (dãy nhà phố cổ 2 tầng, đường ray tàu điện, chiến lũy phố cổ, đội hình chiến sĩ bảo vệ) cho phép đi bộ khám phá dọc hai vỉa hè.
4. **Khu III – Kháng chiến chống Mỹ, cứu nước (1954–1975)**: Cầu Hiền Lương – Sông Bến Hải, Đường Trường Sơn, tư liệu Tết Mậu Thân 1968 cùng **mô hình 3D xe Renault Juvaquatre** (xe đồng chí Nguyễn Tấn Miêng chở đội Biệt động 6 đêm 31/01/1968), "Điện Biên Phủ trên không" (12/1972), Hiệp định Paris (1973), Đại thắng 30/4/1975, Xe tăng T-54B số hiệu 843, Tên lửa SAM-2, Xe tải Trường Sơn ZIL-157 và MiG-21 số hiệu 4324.
5. **Khu IV – Chiến tranh bảo vệ Tổ quốc sau năm 1975 & Phòng Nghĩa vụ Quốc tế Campuchia (`Khu IV-B`)**: Bảo vệ biên giới Tây Nam (Ba Chúc), biên giới phía Bắc (2/1979), chủ quyền biển đảo Trường Sa, Nhà giàn DK1, Tượng đài Gạc Ma; kết nối hướng Bắc sang **Phòng Nghĩa vụ Quốc tế tại Campuchia (1978–1989)** trưng bày mô hình phục dựng trong tủ kính: **Súng ngắn (tĩnh) và Máy ảnh film Canon FT** (Trung úy Triệu Xuân Hòa, Tiểu đoàn Trinh sát 47, Phòng Quân báo Mặt trận 479), **La bàn thu được từ quân Pol Pot** (người thu được: đồng chí Nguyễn Minh, 01/05/1978) và **Máy đánh chữ Đoàn 341, Quân khu 4** (1979–1989).
6. **Khu V – Việt Nam từ năm 1986 đến nay**: Công cuộc Đổi mới từ Đại hội VI, Tòa nhà Quốc hội, Cầu dây văng Nhật Tân, đô thị TP. Hồ Chí Minh, hội nhập APEC/ASEAN/WTO, Tàu hộ vệ tên lửa 011 Đinh Tiên Hoàng và Tàu ngầm Kilo 636 số hiệu 182 Hà Nội.

## Điều khiển & Tương tác

- **Máy tính**: `WASD` hoặc phím mũi tên để di chuyển · Chuột (nhấp vào khung 3D hoặc giữ kéo chuột) để xoay góc nhìn · `E` hoặc nhấp vào hiện vật / Kiosk vật lý để tương tác · `F` hoặc `/` tìm kiếm nội dung · `M` mở bản đồ · `T` mở dòng thời gian · `ESC` mở menu tạm dừng.
- **Điện thoại / Máy tính bảng**: Joystick ảo bên trái để di chuyển · Vuốt nửa phải màn hình để xoay góc nhìn · Nút **Xem hiện vật / Mở Trạm ôn tập** để tương tác.
- **Trạm Ôn tập & Trắc nghiệm vật lý (Learning Center Kiosk)**: Mỗi khu triển lãm đều có Kiosk 3D vật lý đặt trong không gian (không mở bằng phím `Q` hay menu). Người tham quan di chuyển đến gần Kiosk, nhìn vào màn hình và nhấn `E` để làm bài trắc nghiệm tương ứng với khu vực (hoặc Bài kiểm tra Tổng hợp 5 giai đoạn tại Kiosk Sảnh chính). Hệ thống raycast có kiểm tra chắn tường và khoảng cách hợp lệ.
- **Tương tác hiện vật & Âm thanh**: Phóng to/kéo ảnh tư liệu gốc, xoay 360° toàn bộ 28 mô hình 3D tái dựng, chuyển đổi xem ảnh tư liệu/ảnh tham khảo đi kèm, nghe thuyết minh giọng tiếng Việt dựng sẵn (73 tệp MP3) và nghe bản thu quân nhạc *Tiến quân ca*.
- **Hệ thống Tìm kiếm Nội dung (`[F]`)**: Thanh tìm kiếm nhanh trên HUD và bảng tra cứu nâng cao trên dữ liệu thực tế (hiện vật, mô hình 3D, mốc thời gian, nhân vật, địa danh, văn bản), hỗ trợ tiếng Việt có dấu/không dấu, lọc theo 5 giai đoạn, gợi ý từ khóa, xem chi tiết hoặc định vị trực tiếp trong không gian 3D.

## Nguồn tư liệu & Giấy phép

Toàn bộ ảnh tư liệu lịch sử, văn bản lưu trữ và bản đồ trong `assets/images/` đều là tư liệu thật được sưu tầm và kiểm chứng giấy phép (Public domain, CC0, CC BY, CC BY-SA) từ Wikimedia Commons, Trung tâm Lưu trữ Quốc gia III và các bảo tàng. Chi tiết nguồn gốc, tác giả và giấy phép từng tệp được lưu đầy đủ trong [`assets/images/credits.json`](./assets/images/credits.json) và hiển thị trực tiếp trong bảng chú thích của mỗi hiện vật. Mọi mô hình 3D đều được gắn nhãn rõ ràng là **"Mô hình 3D tái dựng minh họa"** để phân biệt với tư liệu gốc.

## Chạy cục bộ

Không cần bước build — mở trực tiếp bằng bất kỳ máy chủ tĩnh nào:

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Sau đó truy cập `http://127.0.0.1:8080/`.
