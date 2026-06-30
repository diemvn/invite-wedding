# Wedding Invitation Design Spec
**Date:** 2026-06-30  
**Project:** invite-wedding (chuyển từ thiệp đi du lịch công ty → thiệp cưới)

---

## Context

Dự án hiện tại là thiệp mời du lịch công ty (Nha Trang). Cần chuyển đổi hoàn toàn thành thiệp cưới kỹ thuật số cho đôi **Trần Thị Đào & Nguyễn Thành Quí**, giữ nguyên cấu trúc React component nhưng làm mới toàn bộ theme, nội dung và phong cách theo truyền thống Việt Nam.

---

## Thông tin đám cưới

| | |
|---|---|
| **Cô dâu** | Trần Thị Đào (Út nữ) |
| **Chú rể** | Nguyễn Thành Quí (Trưởng nam) |
| **Ngày** | Chủ Nhật, 02/08/2026 (nhằm ngày 20.06 năm Bính Ngọ) |
| **Giờ** | Không hiển thị |
| **Địa điểm** | Tư Gia Nhà Gái — Khu phố Phú Hưng, Phường Cai Lậy, Đồng Tháp |
| **Nhà Gái** | Bà Đặng Thị Châu — P. Cai Lậy, Đồng Tháp |
| **Nhà Trai** | Ông Nguyễn Văn Bé Tư & Bà Trần Thị Lệ Thu — Xã Phú Túc, Vĩnh Long |

---

## Hướng tiếp cận: Full Theme Overhaul (Hướng A)

Giữ nguyên cấu trúc 8 component, đổi toàn bộ design system và nội dung. Không xây component mới từ đầu.

---

## Design System

### Màu sắc
```css
--color-red:        #C0392B;   /* Đỏ son — primary */
--color-red-dark:   #8B1A1A;   /* Đỏ đậm — headings */
--color-gold:       #D4AF37;   /* Vàng gold — accent */
--color-gold-light: #F0D060;   /* Vàng nhạt — glow */
--color-cream:      #FFFDF5;   /* Ngà — background chính */
--color-cream-dark: #FFF3E0;   /* Ngà đậm — section alt */
--color-text:       #3D1A00;   /* Nâu đậm — body text */
--color-text-muted: #7A4A2A;   /* Nâu nhạt — muted text */
```

### Typography
- Body: `Be Vietnam Pro` (giữ nguyên)
- Tên cô dâu chú rể: `Dancing Script` (Google Fonts) — chữ thảo, cỡ 48-64px
- Tiêu đề section: `Be Vietnam Pro` weight 800, màu `--color-red-dark`

### Họa tiết truyền thống
- Ký tự **囍** (Song Hỷ) dùng làm decoration — CSS text, màu vàng gold
- Đường kẻ trang trí bằng CSS `border` với gradient đỏ-vàng
- Pattern nhẹ (hoa văn) ở header bằng SVG inline hoặc CSS repeating-gradient

---

## Mapping Component

### 1. `IntroGallery` → Wedding Hero
- Carousel 3D dùng 6 ảnh (giữ nguyên số lượng hiện tại): `/assets/1.jpeg` đến `/assets/6.jpeg`
- Text: "Thiệp mời hôn lễ" (label nhỏ trên) + tên `Đào & Quí` cỡ lớn (Dancing Script)
- Ngày: `02 . 08 . 2026`
- Màu nền: gradient từ `#FFFDF5` → `#FFE8C0` (vàng ấm)
- Thay màu accent cam → đỏ son

### 2. `Story` → Chuyện tình
- Giữ layout fade-up animation
- Nội dung: câu chuyện đôi uyên ương (placeholder đẹp nếu chưa có nội dung thật)
- Tone: ấm áp, thơ mộng

### 3. `Invitation` → Thiệp mời chính
- Layout 2 cột trên: **Nhà Gái** | **Nhà Trai**
- Tên cô dâu + chú rể bằng font Dancing Script, màu đỏ
- Wording truyền thống: "Trân trọng báo tin lễ vu quy..."
- Địa điểm & ngày rõ ràng
- Decorative: 囍 ở góc, border vàng

### 4. `Countdown` → Đếm ngược hôn lễ
- Giữ nguyên logic, đổi `targetDate` → `"2026-08-02T00:00:00"`
- Label: "Còn X ngày đến hôn lễ"
- Màu nền: đỏ son thay teal

### 5. `Highlights` → Gallery ảnh cưới
- Lưới ảnh từ `/assets/1.jpeg` đến `/assets/14.jpeg`
- Layout: masonry hoặc grid 2 cột
- Hover: scale nhẹ + border vàng

### 6. `LeadershipMessage` → Lời chúc phúc
- Thay nội dung công ty bằng câu truyền thống:
  > *"Sự hiện diện của Quý Khách là niềm vinh hạnh cho gia đình chúng tôi"*
- Ký tên: Gia đình Trần Thị Đào & Nguyễn Thành Quí
- Decoration: 囍 lớn làm background mờ

### 7. `RSVP` → Gửi lời chúc
- Đổi tiêu đề: "Gửi lời chúc đến đôi uyên ương"
- Form: Tên + Lời chúc (textarea)
- Bỏ toggle Có/Không tham dự
- Giữ Google Sheets backend (chỉ đổi fields)
- Hiển thị lời chúc đã gửi (thay danh sách xác nhận)

### 8. `AudioPlayer`
- Giữ nguyên component
- Nhạc: `/assets/sound.mp3` (giữ nguyên)

---

## Files cần chỉnh sửa

| File | Thay đổi |
|---|---|
| `src/index.css` | Đổi toàn bộ CSS variables sang palette đỏ-vàng, thêm Dancing Script import |
| `index.html` | Đổi title → "Thiệp cưới — Đào & Quí" |
| `src/App.jsx` | Đổi `targetDate` Countdown → `2026-08-02T00:00:00` |
| `src/components/IntroGallery.jsx` | Text + màu + thêm ảnh 10-14 vào carousel |
| `src/components/Story.jsx` | Nội dung chuyện tình |
| `src/components/Invitation.jsx` | Layout 2 họ + wording truyền thống |
| `src/components/Countdown.jsx` | Label + màu |
| `src/components/Highlights.jsx` | Dùng ảnh cưới 1-14 |
| `src/components/LeadershipMessage.jsx` | Nội dung lời chúc |
| `src/components/RSVP.jsx` | Đổi form → gửi lời chúc |

---

## Verification

1. Chạy `npm run dev` → không có lỗi console
2. Kiểm tra từng section trên mobile (max-width 480px)
3. Carousel IntroGallery hiển thị ảnh cưới đúng
4. Countdown đếm ngược đúng về 02/08/2026
5. Form lời chúc gửi được (kiểm tra Google Sheets)
6. Màu đỏ-vàng nhất quán toàn trang
7. Font Dancing Script load đúng cho tên cô dâu chú rể
