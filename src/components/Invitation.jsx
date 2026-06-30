import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 38 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Invitation() {
  return (
    <section
      style={{
        position: "relative",
        background:
          "linear-gradient(180deg, var(--bg-navy) 0%, var(--accent-orange) 100%)",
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
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            fontSize: "200px",
            color: "rgba(192,57,43,0.04)",
            fontWeight: 900,
            lineHeight: 1,
            userSelect: "none",
            pointerEvents: "none",
          }}
        >
          囍
        </div>

        {/* Inner gold border decoration */}
        <div
          style={{
            position: "absolute",
            inset: "8px",
            border: "1px solid rgba(212,175,55,0.35)",
            borderRadius: "20px",
            pointerEvents: "none",
          }}
        />

        {/* Two families */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "24px",
            gap: "8px",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div style={{ flex: 1, textAlign: "left" }}>
            <div
              style={{
                fontSize: "9px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "var(--accent-cyan)",
                fontWeight: 800,
                marginBottom: "6px",
              }}
            >
              Nhà Gái
            </div>
            <div
              style={{
                width: "40px",
                height: "1px",
                background: "var(--accent-cyan)",
                marginBottom: "8px",
              }}
            />
            <div
              style={{
                fontSize: "13px",
                fontWeight: 700,
                color: "var(--text-dark)",
                lineHeight: 1.5,
              }}
            >
              Bà Đặng Thị Châu
            </div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--text-dark-muted)",
                marginTop: "3px",
              }}
            >
              P. Cai Lậy, Đồng Tháp
            </div>
          </div>
          <div
            style={{
              width: "1px",
              background: "rgba(212,175,55,0.4)",
              margin: "0 4px",
            }}
          />
          <div style={{ flex: 1, textAlign: "right" }}>
            <div
              style={{
                fontSize: "9px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "var(--accent-cyan)",
                fontWeight: 800,
                marginBottom: "6px",
              }}
            >
              Nhà Trai
            </div>
            <div
              style={{
                width: "40px",
                height: "1px",
                background: "var(--accent-cyan)",
                marginBottom: "8px",
                marginLeft: "auto",
              }}
            />
            <div
              style={{
                fontSize: "13px",
                fontWeight: 700,
                color: "var(--text-dark)",
                lineHeight: 1.5,
              }}
            >
              Ông Nguyễn Văn Bé Tư
              <br />
              &amp; Bà Trần Thị Lệ Thu
            </div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--text-dark-muted)",
                marginTop: "3px",
              }}
            >
              Xã Phú Túc, Vĩnh Long
            </div>
          </div>
        </div>

        <div
          style={{
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(212,175,55,0.6), transparent)",
            margin: "0 0 24px",
            position: "relative",
            zIndex: 1,
          }}
        />

        <div
          style={{
            fontSize: "12px",
            letterSpacing: "1px",
            color: "var(--text-dark-muted)",
            fontWeight: 500,
            marginBottom: "14px",
            fontStyle: "italic",
            position: "relative",
            zIndex: 1,
          }}
        >
          Trân trọng báo tin Lễ Vu Quy của con chúng tôi
        </div>

        {/* Bride */}
        <div
          style={{
            fontFamily: "var(--font-script)",
            fontSize: "41px",
            color: "var(--accent-orange)",
            lineHeight: 1.1,
            marginBottom: "2px",
            position: "relative",
            zIndex: 1,
          }}
        >
          Trần Thị Đào
        </div>
        <div
          style={{
            fontSize: "10px",
            letterSpacing: "4px",
            textTransform: "uppercase",
            color: "var(--text-dark-muted)",
            fontWeight: 700,
            marginBottom: "12px",
            position: "relative",
            zIndex: 1,
          }}
        >
          Út Nữ
        </div>

        {/* 囍 as floral separator */}
        <div
          style={{
            fontSize: "24px",
            color: "var(--accent-cyan)",
            lineHeight: 1,
            marginBottom: "12px",
            position: "relative",
            zIndex: 1,
          }}
        >
          囍
        </div>

        {/* Groom */}
        <div
          style={{
            fontFamily: "var(--font-script)",
            fontSize: "41px",
            color: "var(--accent-orange)",
            lineHeight: 1.1,
            marginBottom: "2px",
            position: "relative",
            zIndex: 1,
          }}
        >
          Nguyễn Thành Quí
        </div>
        <div
          style={{
            fontSize: "10px",
            letterSpacing: "4px",
            textTransform: "uppercase",
            color: "var(--text-dark-muted)",
            fontWeight: 700,
            marginBottom: "24px",
            position: "relative",
            zIndex: 1,
          }}
        >
          Trưởng Nam
        </div>

        <div
          style={{
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(212,175,55,0.6), transparent)",
            margin: "0 0 20px",
            position: "relative",
            zIndex: 1,
          }}
        />

        <div
          style={{
            fontSize: "13px",
            color: "var(--text-dark-muted)",
            fontWeight: 500,
            lineHeight: 1.8,
            marginBottom: "16px",
            position: "relative",
            zIndex: 1,
          }}
        >
          Hôn lễ được cử hành tại{" "}
          <strong style={{ color: "var(--text-dark)" }}>Tư Gia Nhà Gái</strong>
        </div>

        <div
          style={{
            fontSize: "22px",
            fontWeight: 900,
            color: "var(--accent-orange)",
            letterSpacing: "1px",
            marginBottom: "4px",
            position: "relative",
            zIndex: 1,
          }}
        >
          Chủ Nhật — 02 . 08 . 2026
        </div>
        <div
          style={{
            fontSize: "13px",
            color: "var(--text-dark-muted)",
            marginBottom: "20px",
            position: "relative",
            zIndex: 1,
          }}
        >
          (nhằm ngày 20.06 năm Bính Ngọ)
        </div>

        {/* Venue card */}
        <div
          style={{
            background: "rgba(192,57,43,0.05)",
            borderRadius: "14px",
            padding: "14px 16px",
            border: "1px solid rgba(192,57,43,0.12)",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              fontSize: "10px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "var(--accent-orange)",
              fontWeight: 800,
              marginBottom: "6px",
            }}
          >
            Địa điểm
          </div>
          <div
            style={{
              fontSize: "16px",
              fontWeight: 800,
              color: "var(--text-dark)",
              marginBottom: "4px",
            }}
          >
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
