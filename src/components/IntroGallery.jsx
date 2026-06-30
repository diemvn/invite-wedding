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
        background:
          "linear-gradient(180deg, #fffdf5 0%, #ffe8cc 62%, #d4af37 100%)",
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
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08 } },
        }}
        style={{ zIndex: 20, textAlign: "center", paddingTop: "50px" }}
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
            <span
              key={index}
              style={{
                overflow: "hidden",
                display: "inline-flex",
                paddingTop: "6px",
                marginTop: "-6px",
              }}
            >
              <motion.span
                variants={{
                  hidden: { y: "120%" },
                  visible: {
                    y: 0,
                    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                style={{ display: "inline-block" }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </div>
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
          }}
          style={{
            fontSize: "16px",
            fontWeight: 700,
            color: "var(--accent-teal)",
            lineHeight: 1.4,
          }}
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
                  borderRadius: "16px",
                  backgroundImage: `url(${src})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  WebkitBoxReflect:
                    "below 10px linear-gradient(transparent, transparent 60%, rgba(0,0,0,0.15))",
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
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.08, delayChildren: 0.5 },
          },
        }}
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
            <span
              key={index}
              style={{
                overflow: "hidden",
                display: "inline-flex",
                paddingTop: "6px",
                marginTop: "-6px",
              }}
            >
              <motion.span
                variants={{
                  hidden: { y: "120%" },
                  visible: {
                    y: 0,
                    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                style={{ display: "inline-block" }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </div>

        <motion.div
          variants={{
            hidden: { opacity: 0, scale: 0.9 },
            visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
          }}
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
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
          }}
          style={{
            fontSize: "18px",
            fontWeight: 800,
            letterSpacing: "2px",
            color: "var(--accent-teal)",
          }}
        >
          02 . 08 . 2026
        </motion.div>

        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 1, delay: 1.5 } },
          }}
          style={{
            marginTop: "20px",
            fontSize: "10px",
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: "var(--accent-blue)",
            fontWeight: 700,
          }}
        >
          Cuộn xuống để xem tiếp ↓
        </motion.div>
      </motion.div>
    </section>
  );
}
