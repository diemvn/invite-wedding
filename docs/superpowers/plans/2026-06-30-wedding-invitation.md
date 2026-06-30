# Wedding Invitation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Chuyển dự án thiệp mời du lịch công ty thành thiệp cưới kỹ thuật số cho đôi Trần Thị Đào & Nguyễn Thành Quí, với phong cách truyền thống Việt Nam (đỏ-vàng).

**Architecture:** Giữ nguyên 8 React component hiện có, thay đổi design system (CSS variables → palette đỏ-vàng) và toàn bộ nội dung. Không thêm dependency mới ngoài Google Font Dancing Script. Component `Highlights.jsx` hiện không tồn tại (gây white page) — sẽ được tạo ở Task 1.

**Tech Stack:** React 19, Vite 5, framer-motion, Google Fonts (Be Vietnam Pro + Dancing Script)

## Global Constraints

- Node.js v20.10.0 — chạy `npm run dev` để dev, không dùng Vite 8+
- Mobile-first, max-width 480px — không thay đổi container
- Không thêm npm package mới
- Tất cả ảnh nằm tại `public/assets/` — dùng đường dẫn `/assets/...`
- Ảnh cưới có sẵn: `/assets/1.jpeg` đến `/assets/14.jpeg`
- Google Sheets URL không thay đổi (user tự cập nhật sheet fields nếu cần)
- Không để trống giờ trên thiệp — hiển thị ngày, không hiển thị giờ
- CSS variables giữ nguyên tên (`--accent-orange`, `--accent-cyan`, v.v.) — chỉ đổi giá trị để tối thiểu thay đổi trong component files

---

## File Map

| File | Hành động | Nội dung thay đổi |
|---|---|---|
| `src/index.css` | Sửa | CSS variables → palette đỏ-vàng, thêm Dancing Script |
| `index.html` | Sửa | Title → "Thiệp cưới — Đào & Quí" |
| `src/App.jsx` | Sửa | targetDate → 2026-08-02, bỏ targetDate của RSVP |
| `src/components/Highlights.jsx` | **Tạo mới** | Wedding photo gallery 14 ảnh (fix crash) |
| `src/components/IntroGallery.jsx` | Sửa | Text + màu → wedding hero |
| `src/components/Story.jsx` | Sửa | Text + ảnh → love story |
| `src/components/Invitation.jsx` | Sửa toàn bộ | 2 họ, tên Dancing Script, địa điểm |
| `src/components/Countdown.jsx` | Sửa | Label text |
| `src/components/LeadershipMessage.jsx` | Sửa | Nội dung → lời chúc phúc |
| `src/components/RSVP.jsx` | Sửa toàn bộ | Form lời chúc thay RSVP |

---

## Task 1: Fix Crash + Design System

**Files:**
- Create: `src/components/Highlights.jsx`
- Modify: `src/index.css`
- Modify: `index.html`

**Produces:** App tải được, toàn bộ màu sắc đỏ-vàng, font Dancing Script có sẵn

- [ ] **Step 1: Tạo Highlights.jsx stub để fix crash ngay**

Tạo file `src/components/Highlights.jsx` với nội dung:

```jsx
import React from 'react';
import { motion } from 'framer-motion';

const photos = Array.from({ length: 14 }, (_, i) => `/assets/${i + 1}.jpeg`);

export default function Highlights() {
  return (
    <section style={{ background: 'var(--bg-cream)', padding: '60px 20px' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '32px' }}
      >
        <div style={{ fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--accent-orange)', fontWeight: 800, marginBottom: '8px' }}>
          Khoảnh khắc
        </div>
        <div style={{ fontSize: '28px', fontWeight: 900, color: 'var(--text-dark)', lineHeight: 1.2 }}>
          Album cưới
        </div>
        <div style={{ width: '40px', height: '3px', background: 'var(--accent-cyan)', margin: '12px auto 0', borderRadius: '2px' }} />
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        {photos.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
            style={{
              borderRadius: '12px',
              overflow: 'hidden',
              border: '3px solid #fff',
              boxShadow: 'var(--shadow-sm)',
              aspectRatio: i % 3 === 0 ? '3/4' : '4/3',
              gridColumn: i === 0 ? 'span 2' : 'auto',
            }}
          >
            <img
              src={src}
              alt={`Ảnh cưới ${i + 1}`}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Cập nhật CSS variables trong `src/index.css`**

Thay toàn bộ phần `@import` và `:root` (dòng 1–37) bằng:

```css
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&family=Dancing+Script:wght@700&display=swap');

:root {
  /* Colors - Traditional Vietnamese Wedding */
  --bg-dark: #FFFDF5;
  --bg-darker: #ffffff;
  --bg-navy: #FFE8CC;
  --bg-light: #ffffff;
  --bg-cream: #FFF8F0;
  --bg-main: #FFF3E0;

  --accent-orange: #C0392B;   /* Đỏ son */
  --accent-cyan: #D4AF37;     /* Vàng gold */
  --accent-teal: #8B1A1A;     /* Đỏ đậm */
  --accent-blue: #7B4800;     /* Nâu vàng */

  --text-primary: #3D1A00;
  --text-secondary: #5C2E00;
  --text-muted: #7A4A2A;
  --text-dark: #2C0D00;
  --text-dark-muted: #7A4A2A;

  --font-sans: 'Be Vietnam Pro', system-ui, sans-serif;
  --font-script: 'Dancing Script', cursive;

  --shadow-sm: 0 4px 14px rgba(192, 57, 43, 0.06);
  --shadow-md: 0 10px 30px rgba(192, 57, 43, 0.1);
  --shadow-lg: 0 24px 60px rgba(192, 57, 43, 0.15);
  --shadow-glow: 0 0 40px rgba(212, 175, 55, 0.3);

  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-xl: 26px;
  --radius-full: 9999px;
}
```

Cũng cập nhật `.text-gradient` (dòng 98–103):
```css
.text-gradient {
  background: linear-gradient(90deg, var(--accent-orange), var(--accent-cyan));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
```

- [ ] **Step 3: Cập nhật title trong `index.html`**

Thay dòng 7:
```html
<title>Thiệp cưới — Đào &amp; Quí</title>
```

- [ ] **Step 4: Chạy dev server và kiểm tra**

```bash
npm run dev
```

Mở `http://localhost:5174` (hoặc port Vite báo). Kiểm tra:
- Không còn trang trắng
- Màu nền cream/ngà (không còn xanh dương)
- Buttons/accents màu đỏ son thay vì cam

- [ ] **Step 5: Commit**

```bash
git add src/components/Highlights.jsx src/index.css index.html
git commit -m "feat: fix crash, apply wedding color palette and Dancing Script font"
```

---

## Task 2: Wedding Hero (IntroGallery.jsx)

**Files:**
- Modify: `src/components/IntroGallery.jsx`

**Produces:** Section đầu tiên hiển thị thiệp mời hôn lễ với tên cô dâu chú rể và ngày cưới

- [ ] **Step 1: Thay toàn bộ nội dung `src/components/IntroGallery.jsx`**

```jsx
import React from "react";
import { motion } from "framer-motion";

const images = [
  "/assets/1.jpeg",
  "/assets/2.jpeg",
  "/assets/3.jpeg",
  "/assets/4.jpeg",
  "/assets/5.jpeg",
  "/assets/6.jpeg",
];

export default function IntroGallery() {
  const N = images.length;
  const radius = 160;

  return (
    <section
      style={{
        position: "relative",
        height: "100svh",
        background: "linear-gradient(180deg, #fffdf5 0%, #ffe8cc 62%, #d4af37 100%)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "5% 0",
        perspective: "1200px",
      }}
    >
      {/* Top Brand */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        style={{ zIndex: 20, textAlign: "center", padding: "0 26px" }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            columnGap: "6px",
            fontSize: "11px",
            letterSpacing: "5px",
            textTransform: "uppercase",
            color: "var(--accent-orange)",
            fontWeight: 800,
            marginBottom: "6px",
          }}
        >
          {"Thiệp mời hôn lễ".split(" ").map((word, index) => (
            <span key={index} style={{ overflow: "hidden", display: "inline-flex" }}>
              <motion.span
                variants={{ hidden: { y: "120%" }, visible: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}
                style={{ display: "inline-block" }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </div>
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
          style={{ fontSize: "16px", fontWeight: 700, color: "var(--accent-teal)", lineHeight: 1.4 }}
        >
          Trân trọng kính mời đến dự lễ vu quy
        </motion.div>
      </motion.div>

      {/* 3D Carousel Stage */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        style={{
          position: "relative",
          width: "100%",
          flex: 1,
          display: "flex",
          alignItems: "center",
          perspective: "1200px",
          margin: "20px 0",
        }}
      >
        <motion.div
          animate={{ rotateY: [0, -360] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          style={{
            position: "absolute",
            inset: 0,
            transformStyle: "preserve-3d",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {images.map((src, i) => {
            const angle = (360 / N) * i;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  width: "130px",
                  aspectRatio: "3/4",
                  boxShadow: "0 15px 35px rgba(192, 57, 43, 0.25)",
                  border: "3px solid rgba(212,175,55,0.6)",
                  borderRadius: "16px",
                  backgroundImage: `url(${src})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  WebkitBoxReflect: "below 10px linear-gradient(transparent, transparent 60%, rgba(0,0,0,0.15))",
                }}
              />
            );
          })}
        </motion.div>
      </motion.div>

      {/* Bottom Title */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: 0.5 } } }}
        style={{ zIndex: 25, padding: "0 28px", textAlign: "center" }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            columnGap: "8px",
            fontSize: "12px",
            letterSpacing: "6px",
            textTransform: "uppercase",
            color: "var(--accent-teal)",
            fontWeight: 800,
          }}
        >
          {"Hôn lễ".split(" ").map((word, index) => (
            <span key={index} style={{ overflow: "hidden", display: "inline-flex" }}>
              <motion.span
                variants={{ hidden: { y: "120%" }, visible: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}
                style={{ display: "inline-block" }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </div>

        <motion.div
          variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } } }}
          style={{
            fontFamily: "var(--font-script)",
            fontSize: "54px",
            lineHeight: 1.1,
            fontWeight: 700,
            color: "var(--accent-orange)",
            margin: "4px 0",
          }}
        >
          Đào &amp; Quí
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
          style={{ fontSize: "18px", fontWeight: 800, letterSpacing: "2px", color: "var(--accent-teal)" }}
        >
          02 . 08 . 2026
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 1, delay: 1.5 } } }}
          style={{ marginTop: "20px", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "var(--accent-blue)", fontWeight: 700 }}
        >
          Cuộn xuống để xem tiếp ↓
        </motion.div>
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 2: Kiểm tra trong browser**

Mở `http://localhost:5174`. Section đầu tiên phải hiển thị:
- Carousel 3D với 6 ảnh cưới, khung viền vàng
- "Đào & Quí" bằng chữ thảo Dancing Script màu đỏ
- Ngày "02 . 08 . 2026" màu đỏ đậm
- Nền gradient cream → vàng gold

- [ ] **Step 3: Commit**

```bash
git add src/components/IntroGallery.jsx
git commit -m "feat: update wedding hero section with couple names and wedding date"
```

---

## Task 3: Love Story (Story.jsx)

**Files:**
- Modify: `src/components/Story.jsx`

**Produces:** Section "Chuyện tình" với nội dung về đôi uyên ương và 3 ảnh cưới (7, 8, 9.jpeg)

- [ ] **Step 1: Thay toàn bộ nội dung `src/components/Story.jsx`**

```jsx
import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.95, rotate: -2, y: 20 },
  visible: { opacity: 1, scale: 1, rotate: 0, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const imageVariantsRight = {
  hidden: { opacity: 0, scale: 0.95, rotate: 2, y: 20 },
  visible: { opacity: 1, scale: 1, rotate: 0, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

export default function Story() {
  return (
    <section
      style={{
        position: "relative",
        backgroundColor: "var(--bg-main)",
        padding: "60px 20px",
        overflow: "hidden",
      }}
    >
      {/* Background decor */}
      <div
        style={{
          position: "absolute",
          top: 0, left: 0, right: 0, height: "100%",
          background: "linear-gradient(180deg, rgba(255,248,240,0) 0%, #FFF3D6 60%, #FFE4A0 100%)",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "10%", left: "-20%",
          width: "300px", height: "300px",
          background: "radial-gradient(circle, rgba(192,57,43,0.12) 0%, transparent 70%)",
          filter: "blur(40px)", zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "20%", right: "-20%",
          width: "400px", height: "400px",
          background: "radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%)",
          filter: "blur(50px)", zIndex: 0,
        }}
      />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "500px", margin: "0 auto" }}>
        {/* Tiêu đề */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={fadeUp}
          style={{ textAlign: "center", marginBottom: "40px" }}
        >
          <div
            style={{
              fontSize: "13px", letterSpacing: "1px", textTransform: "uppercase",
              color: "var(--accent-orange)", fontWeight: 700, marginBottom: "12px",
            }}
          >
            Câu chuyện của ĐÀO & QUÍ
          </div>
          <div style={{ width: "40px", height: "3px", background: "var(--accent-cyan)", margin: "0 auto", borderRadius: "2px" }} />
        </motion.div>

        {/* Đoạn 1 — word by word */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.04 } } }}
          style={{
            fontSize: "24px", lineHeight: 1.6, fontWeight: 600, margin: "0 0 32px",
            textAlign: "left", color: "var(--text-primary)",
            display: "flex", flexWrap: "wrap", columnGap: "6px",
          }}
        >
          {"Có những khoảnh khắc tình cờ, những cuộc gặp gỡ nhỏ bé, những nụ cười giản dị, và có cả những lúc tưởng chừng duyên phận chỉ là ngẫu nhiên..."
            .split(" ")
            .map((word, index) => (
              <span key={index} style={{ overflow: "hidden", display: "inline-flex" }}>
                <motion.span
                  variants={{ hidden: { y: "120%" }, visible: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}
                  style={{ display: "inline-block" }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
        </motion.div>

        {/* Hình 1 */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={imageVariants}
          style={{ marginBottom: "40px", borderRadius: "16px", overflow: "hidden", boxShadow: "var(--shadow-md)", border: "4px solid #fff", position: "relative" }}
        >
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(0,0,0,0.2) 0%, transparent 50%)", zIndex: 1 }} />
          <img
            src="/assets/7.jpeg"
            alt="Khoảnh khắc đôi uyên ương"
            style={{ width: "100%", height: "220px", objectFit: "cover", display: "block", transform: "scale(1.02)" }}
          />
        </motion.div>

        {/* Đoạn 2 */}
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={fadeUp}
          style={{ fontSize: "28px", lineHeight: 1.4, fontWeight: 700, margin: "0 0 40px", textAlign: "right", color: "var(--text-primary)" }}
        >
          Nhưng chẳng có gì là tình cờ — khi trái tim đã chọn{" "}
          <span style={{ color: "var(--accent-orange)", position: "relative", display: "inline-block" }}>
            nhau
            <svg
              style={{ position: "absolute", bottom: "-6px", left: 0, width: "100%", height: "10px" }}
              viewBox="0 0 100 20"
              preserveAspectRatio="none"
            >
              <path d="M0 10 Q 50 20 100 10" stroke="var(--accent-orange)" strokeWidth="4" fill="none" />
            </svg>
          </span>
          .
        </motion.p>

        {/* Hình 2 & 3 */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "40px" }}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={imageVariants}
            style={{ borderRadius: "16px", overflow: "hidden", boxShadow: "var(--shadow-sm)", border: "4px solid #fff" }}
          >
            <img src="/assets/8.jpeg" alt="Đôi uyên ương" style={{ width: "100%", height: "180px", objectFit: "cover", display: "block" }} />
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={imageVariantsRight}
            style={{ borderRadius: "16px", overflow: "hidden", boxShadow: "var(--shadow-sm)", marginTop: "30px", border: "4px solid #fff" }}
          >
            <img src="/assets/9.jpeg" alt="Đôi uyên ương" style={{ width: "100%", height: "180px", objectFit: "cover", display: "block" }} />
          </motion.div>
        </div>

        {/* Đoạn 3 */}
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={fadeUp}
          style={{ fontSize: "18px", lineHeight: 1.8, fontWeight: 400, margin: "0 0 44px", color: "var(--text-secondary)", textAlign: "center", padding: "0 10px" }}
        >
          Từng ngày bên nhau, từng khoảnh khắc cùng nhau vượt qua, từng nụ cười cuối ngày — đã âm thầm viết nên câu chuyện tình của{" "}
          <strong style={{ color: "var(--text-primary)", fontWeight: 800 }}>Đào & Quí</strong>.
        </motion.p>

        {/* Lời dẫn kết nối */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={fadeUp}
          style={{ position: "relative", padding: "35px 20px", borderRadius: "24px", background: "rgba(255,255,255,0.7)", border: "1px solid rgba(212,175,55,0.3)", backdropFilter: "blur(10px)", textAlign: "center", boxShadow: "var(--shadow-md)" }}
        >
          <div
            style={{
              position: "absolute", top: "-18px", left: "50%", transform: "translateX(-50%)",
              width: "36px", height: "36px", background: "var(--accent-orange)",
              borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 4px 14px rgba(192,57,43,0.4)",
            }}
          >
            <span style={{ color: "#fff", fontSize: "18px", fontWeight: 900, lineHeight: 1 }}>囍</span>
          </div>
          <p style={{ fontSize: "24px", lineHeight: 1.4, fontWeight: 800, margin: 0, color: "var(--text-dark)" }}>
            Và bây giờ, họ nói với thế giới ...
          </p>
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Kiểm tra trong browser**

Scroll xuống section Story. Kiểm tra:
- Hiển thị 3 ảnh cưới từ `/assets/7.jpeg`, `/assets/8.jpeg`, `/assets/9.jpeg`
- Text nói về đôi uyên ương (không còn "deadline", "công ty")
- Icon 囍 màu đỏ ở card closing
- Màu blob background vàng nhạt (không còn cyan)

- [ ] **Step 3: Commit**

```bash
git add src/components/Story.jsx
git commit -m "feat: rewrite Story section as love story with wedding photos"
```

---

## Task 4: Wedding Invitation Card (Invitation.jsx)

**Files:**
- Modify: `src/components/Invitation.jsx`

**Produces:** Thiệp mời chính với 2 họ, tên Dancing Script, địa điểm và ngày

- [ ] **Step 1: Thay toàn bộ nội dung `src/components/Invitation.jsx`**

```jsx
import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export default function Invitation() {
  return (
    <section
      style={{
        position: "relative",
        background: "linear-gradient(180deg, var(--bg-navy) 0%, var(--accent-orange) 100%)",
        padding: "14px 10px 30px",
      }}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        variants={fadeUp}
        style={{
          background: "linear-gradient(180deg, #fff 0%, var(--bg-cream) 100%)",
          borderRadius: "26px",
          padding: "36px 20px 38px",
          textAlign: "center",
          color: "var(--text-dark)",
          boxShadow: "var(--shadow-md)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* 囍 background decoration */}
        <div
          style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%,-50%)",
            fontSize: "200px", color: "rgba(192,57,43,0.04)",
            fontWeight: 900, lineHeight: 1,
            userSelect: "none", pointerEvents: "none",
          }}
        >
          囍
        </div>

        {/* Inner border decoration */}
        <div
          style={{
            position: "absolute", inset: "8px",
            border: "1px solid rgba(212,175,55,0.35)",
            borderRadius: "20px", pointerEvents: "none",
          }}
        />

        {/* Two families */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "24px", gap: "8px", position: "relative", zIndex: 1 }}>
          <div style={{ flex: 1, textAlign: "left" }}>
            <div style={{ fontSize: "9px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--accent-cyan)", fontWeight: 800, marginBottom: "6px" }}>
              Nhà Gái
            </div>
            <div style={{ width: "40px", height: "1px", background: "var(--accent-cyan)", marginBottom: "8px" }} />
            <div style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-dark)", lineHeight: 1.5 }}>
              Bà Đặng Thị Châu
            </div>
            <div style={{ fontSize: "11px", color: "var(--text-dark-muted)", marginTop: "3px" }}>
              P. Cai Lậy, Đồng Tháp
            </div>
          </div>
          <div style={{ width: "1px", background: "rgba(212,175,55,0.4)", margin: "0 4px" }} />
          <div style={{ flex: 1, textAlign: "right" }}>
            <div style={{ fontSize: "9px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--accent-cyan)", fontWeight: 800, marginBottom: "6px" }}>
              Nhà Trai
            </div>
            <div style={{ width: "40px", height: "1px", background: "var(--accent-cyan)", marginBottom: "8px", marginLeft: "auto" }} />
            <div style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-dark)", lineHeight: 1.5 }}>
              Ông Nguyễn Văn Bé Tư<br />& Bà Trần Thị Lệ Thu
            </div>
            <div style={{ fontSize: "11px", color: "var(--text-dark-muted)", marginTop: "3px" }}>
              Xã Phú Túc, Vĩnh Long
            </div>
          </div>
        </div>

        <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.6), transparent)", margin: "0 0 24px", position: "relative", zIndex: 1 }} />

        <div
          style={{
            fontSize: "12px", letterSpacing: "1px",
            color: "var(--text-dark-muted)", fontWeight: 500,
            marginBottom: "14px", fontStyle: "italic",
            position: "relative", zIndex: 1,
          }}
        >
          Trân trọng báo tin Lễ Vu Quy của con chúng tôi
        </div>

        {/* Bride */}
        <div style={{ fontFamily: "var(--font-script)", fontSize: "50px", color: "var(--accent-orange)", lineHeight: 1.1, marginBottom: "2px", position: "relative", zIndex: 1 }}>
          Trần Thị Đào
        </div>
        <div style={{ fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--text-dark-muted)", fontWeight: 700, marginBottom: "12px", position: "relative", zIndex: 1 }}>
          Út Nữ
        </div>

        <div style={{ fontSize: "24px", color: "var(--accent-cyan)", lineHeight: 1, marginBottom: "12px", position: "relative", zIndex: 1 }}>❧</div>

        {/* Groom */}
        <div style={{ fontFamily: "var(--font-script)", fontSize: "50px", color: "var(--accent-orange)", lineHeight: 1.1, marginBottom: "2px", position: "relative", zIndex: 1 }}>
          Nguyễn Thành Quí
        </div>
        <div style={{ fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--text-dark-muted)", fontWeight: 700, marginBottom: "24px", position: "relative", zIndex: 1 }}>
          Trưởng Nam
        </div>

        <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.6), transparent)", margin: "0 0 20px", position: "relative", zIndex: 1 }} />

        <div style={{ fontSize: "13px", color: "var(--text-dark-muted)", fontWeight: 500, lineHeight: 1.8, marginBottom: "16px", position: "relative", zIndex: 1 }}>
          Hôn lễ được cử hành tại{" "}
          <strong style={{ color: "var(--text-dark)" }}>Tư Gia Nhà Gái</strong>
        </div>

        <div style={{ fontSize: "22px", fontWeight: 900, color: "var(--accent-orange)", letterSpacing: "1px", marginBottom: "4px", position: "relative", zIndex: 1 }}>
          Chủ Nhật — 02 . 08 . 2026
        </div>
        <div style={{ fontSize: "13px", color: "var(--text-dark-muted)", marginBottom: "20px", position: "relative", zIndex: 1 }}>
          (nhằm ngày 20.06 năm Bính Ngọ)
        </div>

        {/* Venue card */}
        <div
          style={{
            background: "rgba(192,57,43,0.05)", borderRadius: "14px",
            padding: "14px 16px", border: "1px solid rgba(192,57,43,0.12)",
            position: "relative", zIndex: 1,
          }}
        >
          <div style={{ fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "var(--accent-orange)", fontWeight: 800, marginBottom: "6px" }}>
            Địa điểm
          </div>
          <div style={{ fontSize: "16px", fontWeight: 800, color: "var(--text-dark)", marginBottom: "4px" }}>
            Tư Gia Nhà Gái
          </div>
          <div style={{ fontSize: "13px", color: "var(--text-dark-muted)" }}>
            Khu phố Phú Hưng, Phường Cai Lậy, Đồng Tháp
          </div>
        </div>
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 2: Kiểm tra trong browser**

Scroll đến section Invitation. Kiểm tra:
- Hiển thị "Nhà Gái" / "Nhà Trai" hai bên
- Tên "Trần Thị Đào" và "Nguyễn Thành Quí" bằng chữ thảo lớn màu đỏ
- Ký tự 囍 mờ ở background
- Địa chỉ và ngày rõ ràng
- Không có giờ

- [ ] **Step 3: Commit**

```bash
git add src/components/Invitation.jsx
git commit -m "feat: redesign Invitation card with two families and Dancing Script names"
```

---

## Task 5: Countdown & App Date

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/components/Countdown.jsx`

**Produces:** Đếm ngược đến hôn lễ 02/08/2026 với label cưới

- [ ] **Step 1: Cập nhật targetDate trong `src/App.jsx`**

Thay dòng:
```jsx
<Countdown targetDate="2026-07-15T07:00:00" />
```
thành:
```jsx
<Countdown targetDate="2026-08-02T00:00:00" />
```

Thay dòng:
```jsx
<RSVP targetDate="2026-07-15T07:00:00" />
```
thành:
```jsx
<RSVP />
```

- [ ] **Step 2: Cập nhật labels trong `src/components/Countdown.jsx`**

Thay dòng 45 (label trên):
```jsx
<div style={{ fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase', color: '#ffffff', fontWeight: 800 }}>Hôn lễ diễn ra sau</div>
```

Thay dòng 53 (item màu cho giây — đổi từ `var(--accent-orange)` sang `var(--accent-cyan)` để giây nổi bật màu vàng):
```jsx
{ label: 'Giây', value: pad(timeLeft.s), color: 'var(--accent-cyan)' }
```

Thay dòng 67 (label dưới):
```jsx
<div style={{ textAlign: 'center', marginTop: '22px', fontSize: '14px', fontWeight: 600, color: '#ffffff' }}>
  Ngày trọng đại: <span style={{ fontWeight: 800 }}>{dateStr}</span>
</div>
```

Thay background section (dòng 43) — đổi `var(--accent-teal)` sang `var(--accent-orange)`:
```jsx
<section style={{ position: 'relative', background: 'var(--accent-orange)', padding: '30px 20px 30px' }}>
```

Thay màu số đếm (dòng 56) — đổi `var(--accent-teal)` sang `var(--accent-teal)` (đã là đỏ đậm rồi qua CSS variable):
```jsx
<div style={{ fontSize: '38px', fontWeight: 900, lineHeight: 1, color: item.color || 'var(--accent-teal)' }}>
```

- [ ] **Step 3: Kiểm tra trong browser**

Scroll đến Countdown. Kiểm tra:
- Label "Hôn lễ diễn ra sau" và "Ngày trọng đại: Chủ Nhật, 2/8/2026"
- Nền đỏ son, số đếm màu đỏ đậm, giây màu vàng gold
- Số đếm đúng (khoảng 32–33 ngày từ 30/06/2026)

- [ ] **Step 4: Commit**

```bash
git add src/App.jsx src/components/Countdown.jsx
git commit -m "feat: update countdown to wedding date 02/08/2026"
```

---

## Task 6: Blessing Quote (LeadershipMessage.jsx)

**Files:**
- Modify: `src/components/LeadershipMessage.jsx`

**Produces:** Section lời chúc phúc truyền thống thay cho section lãnh đạo

- [ ] **Step 1: Thay toàn bộ nội dung `src/components/LeadershipMessage.jsx`**

```jsx
import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};

export default function LeadershipMessage() {
  return (
    <section style={{ position: 'relative', background: 'linear-gradient(180deg, var(--bg-navy), var(--bg-cream))', padding: '80px 20px 84px' }}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-10%' }}
        variants={fadeUp}
        style={{ textAlign: 'center' }}
      >
        <div style={{ fontSize: '56px', lineHeight: 0.6, color: 'var(--accent-orange)', fontWeight: 900, height: '30px' }}>"</div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.04 } } }}
          style={{
            fontSize: '20px', lineHeight: 1.8, fontWeight: 600, margin: '0 0 26px',
            display: 'flex', flexWrap: 'wrap', columnGap: '6px', rowGap: '4px',
            justifyContent: 'center', color: 'var(--text-dark)',
          }}
        >
          {"Sự hiện diện của Quý Khách là niềm vinh hạnh cho gia đình chúng tôi. Xin kính mời đến chung vui trong ngày trọng đại của".split(" ").map((word, index) => (
            <span key={`w1-${index}`} style={{ overflow: 'hidden', display: 'inline-flex', paddingTop: '4px', marginTop: '-4px', paddingBottom: '4px', marginBottom: '-4px' }}>
              <motion.span
                variants={{ hidden: { y: "120%" }, visible: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}
                style={{ display: 'inline-block' }}
              >
                {word}
              </motion.span>
            </span>
          ))}
          {"ĐÀO - QUÍ".split(" ").map((word, index, arr) => {
            const isLast = index === arr.length - 1;
            return (
              <span key={`w2-${index}`} style={{ overflow: 'hidden', display: 'inline-flex', paddingTop: '4px', marginTop: '-4px', paddingBottom: '4px', marginBottom: '-4px' }}>
                <motion.span
                  variants={{ hidden: { y: "120%" }, visible: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}
                  style={{ display: 'inline-block', fontWeight: 800 }}
                >
                  <span style={{ color: 'var(--accent-orange)' }}>{word}</span>
                  {isLast && <span style={{ color: 'var(--text-dark)', fontWeight: 600 }}>.</span>}
                </motion.span>
              </span>
            );
          })}
        </motion.div>

        <div style={{ width: '46px', height: '3px', background: 'var(--accent-cyan)', margin: '0 auto 14px', borderRadius: '2px' }} />
        <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text-dark)' }}>Gia đình Đào &amp; Quí</div>
        <div style={{ fontSize: '13px', color: 'var(--text-dark-muted)' }}>Khu phố Phú Hưng, Phường Cai Lậy, Đồng Tháp</div>
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 2: Kiểm tra trong browser**

Scroll đến section này. Kiểm tra:
- Dấu ngoặc kép màu đỏ son
- Text lời chúc về Đào & Quí, không còn nhắc "Ban lãnh đạo" hay "Sài Gòn Nam Phát"
- Dòng kẻ vàng và tên ký
- Animation word-by-word hoạt động khi scroll vào

- [ ] **Step 3: Commit**

```bash
git add src/components/LeadershipMessage.jsx
git commit -m "feat: replace leadership message with traditional wedding blessing"
```

---

## Task 7: Wishes Form (RSVP.jsx)

**Files:**
- Modify: `src/components/RSVP.jsx`

**Produces:** Form gửi lời chúc với tên + nội dung, hiển thị danh sách lời chúc đã gửi

**Ghi chú Google Sheets:** Component giữ nguyên URL script. POST body đổi sang `{ id, name, message }`. GET response cần trả `{ id, name, message }` — user cần cập nhật Google Apps Script nếu muốn hiển thị lời chúc cũ.

- [ ] **Step 1: Thay toàn bộ nội dung `src/components/RSVP.jsx`**

```jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};

const SHEET_URL = 'https://script.google.com/macros/s/AKfycbyYsJI7avi_gTO-g7eXl4VWv9OkXkH9Ox9tK1TiKtgM5VD52-dXhhtOY6ec7maJTzi1/exec';

export default function RSVP() {
  const [showPopup, setShowPopup] = useState(false);
  const [wishesList, setWishesList] = useState([]);
  const [formData, setFormData] = useState({ name: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetch(SHEET_URL)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setWishesList(data.reverse());
        }
      })
      .catch(err => console.error('Lỗi fetch lời chúc:', err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('Vui lòng nhập tên của bạn!');
      return;
    }
    if (!formData.message.trim()) {
      alert('Vui lòng nhập lời chúc!');
      return;
    }

    setIsSubmitting(true);
    const newEntry = { id: String(Date.now()), name: formData.name.trim(), message: formData.message.trim() };

    try {
      await fetch(SHEET_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(newEntry),
      });
      setWishesList([newEntry, ...wishesList]);
      setShowPopup(false);
      setFormData({ name: '', message: '' });
    } catch (err) {
      console.error(err);
      alert('Không thể gửi lời chúc. Vui lòng kiểm tra kết nối!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section style={{ position: 'relative', background: 'var(--bg-cream)', padding: '30px 20px 30px', textAlign: 'center' }}>
      {/* CTA card */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-10%' }}
        variants={fadeUp}
        style={{
          background: 'linear-gradient(135deg, var(--accent-orange), var(--accent-teal))',
          borderRadius: '24px', padding: '34px 24px',
          boxShadow: 'var(--shadow-lg)', marginBottom: '30px', color: '#fff',
        }}
      >
        <div style={{ fontSize: '28px', marginBottom: '8px' }}>囍</div>
        <div style={{ fontSize: '20px', fontWeight: 900, marginBottom: '6px' }}>
          Gửi lời chúc đến đôi uyên ương
        </div>
        <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.85)', marginBottom: '22px', lineHeight: 1.5 }}>
          Lời chúc của bạn sẽ là món quà ý nghĩa nhất
        </div>
        <button
          onClick={() => setShowPopup(true)}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: '#fff', color: 'var(--accent-orange)',
            fontWeight: 800, fontSize: '16px', padding: '14px 28px',
            borderRadius: '9999px', border: 'none', cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)', fontFamily: 'inherit',
            transition: 'transform 0.2s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(0.97)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          Gửi lời chúc ✍️
        </button>
      </motion.div>

      {/* Wishes list */}
      {wishesList.length > 0 && (
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
          variants={fadeUp}
          style={{ textAlign: 'left' }}
        >
          <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-dark-muted)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '14px', textAlign: 'center' }}>
            Lời chúc từ mọi người ({wishesList.length})
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {wishesList.map(item => (
              <div
                key={item.id}
                style={{
                  background: '#fff', borderRadius: '14px',
                  padding: '14px 16px',
                  border: '1px solid rgba(212,175,55,0.2)',
                  boxShadow: 'var(--shadow-sm)',
                  borderLeft: '4px solid var(--accent-orange)',
                }}
              >
                <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '4px' }}>
                  {item.name}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  {item.message}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Popup Form */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
              background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(5px)',
              zIndex: 1000, display: 'flex', alignItems: 'center',
              justifyContent: 'center', padding: '20px',
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              style={{
                background: '#ffffff', borderRadius: '24px',
                padding: '30px 24px', width: '100%', maxWidth: '400px',
                border: '1px solid rgba(212,175,55,0.2)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)', position: 'relative',
              }}
            >
              <button
                onClick={() => setShowPopup(false)}
                style={{
                  position: 'absolute', top: '16px', right: '16px',
                  background: 'rgba(0,0,0,0.05)', border: 'none',
                  color: 'var(--text-dark)', width: '32px', height: '32px',
                  borderRadius: '50%', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', cursor: 'pointer',
                }}
              >
                ✕
              </button>

              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <div style={{ fontSize: '24px' }}>囍</div>
                <h3 style={{ margin: '8px 0 0', fontSize: '20px', color: 'var(--text-dark)' }}>
                  Gửi lời chúc
                </h3>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px', textAlign: 'left' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600, color: 'var(--text-dark)' }}>
                    Tên của bạn
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Nhập tên của bạn..."
                    style={{
                      width: '100%', boxSizing: 'border-box', padding: '12px 16px',
                      borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)',
                      background: 'rgba(0,0,0,0.02)', color: 'var(--text-dark)',
                      fontSize: '15px', fontFamily: 'inherit', outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600, color: 'var(--text-dark)' }}>
                    Lời chúc
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Viết lời chúc đến đôi uyên ương..."
                    rows={4}
                    style={{
                      width: '100%', boxSizing: 'border-box', padding: '12px 16px',
                      borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)',
                      background: 'rgba(0,0,0,0.02)', color: 'var(--text-dark)',
                      fontSize: '15px', fontFamily: 'inherit', outline: 'none', resize: 'none',
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    width: '100%', padding: '14px', borderRadius: '30px',
                    background: isSubmitting ? 'rgba(192,57,43,0.5)' : 'var(--accent-orange)',
                    color: '#fff', border: 'none', fontSize: '16px', fontWeight: 800,
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s', boxShadow: 'var(--shadow-md)',
                    fontFamily: 'inherit',
                  }}
                >
                  {isSubmitting ? 'Đang gửi...' : 'Gửi lời chúc 💌'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
```

- [ ] **Step 2: Kiểm tra trong browser**

Scroll đến section RSVP. Kiểm tra:
- Card CTA gradient đỏ-đậm, icon 囍
- Button "Gửi lời chúc ✍️" màu trắng
- Click button → popup mở với form tên + textarea lời chúc
- Không còn radio "Có/Không tham gia"
- Đóng popup bằng nút ✕

- [ ] **Step 3: Commit**

```bash
git add src/components/RSVP.jsx
git commit -m "feat: transform RSVP into wedding wishes form with message textarea"
```

---

## Verification Cuối

Sau khi hoàn thành tất cả 7 task, chạy kiểm tra toàn bộ:

- [ ] Chạy `npm run dev`, mở `http://localhost:5174`
- [ ] Scroll từ trên xuống dưới, kiểm tra từng section:
  - **Hero:** Carousel 3D 6 ảnh cưới, "Đào & Quí" chữ thảo, ngày 02.08.2026
  - **Story:** 3 ảnh từ /assets/7-9.jpeg, text về đôi uyên ương, không có text công ty
  - **Invitation:** 2 họ, tên Dancing Script, địa điểm Cai Lậy, không có giờ
  - **Countdown:** Nền đỏ, label "Hôn lễ diễn ra sau", số đếm đúng về 02/08/2026
  - **Gallery:** 14 ảnh cưới trong lưới 2 cột
  - **Blessing:** Lời chúc "Sự hiện diện của Quý Khách...", ký tên "Gia đình Đào & Quí"
  - **Wishes:** Form gửi lời chúc, không có yes/no
- [ ] Kiểm tra mobile: thu hẹp browser xuống 480px, tất cả section vẫn đẹp
- [ ] Không có lỗi đỏ trong console browser (F12)
- [ ] Font Dancing Script load đúng (tên cô dâu chú rể phải là chữ viết tay)
