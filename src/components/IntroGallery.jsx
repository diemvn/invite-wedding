import React from 'react';
import { motion } from 'framer-motion';

const images = [
  '/assets/trip-mui-ne.jpg',
  '/assets/PPQ00044.JPG',
  '/assets/PPQ00561.JPG',
  '/assets/PPQ01243.JPG',
  '/assets/PPQ01254.JPG',
  '/assets/PPQ09938.JPG'
];

export default function IntroGallery() {
  const N = images.length;
  // Bán kính xoay của gallery 3D
  const radius = 160;

  return (
    <section
      style={{
        position: 'relative',
        height: '100svh', // Nằm trọn trong 1 màn hình
        background: 'linear-gradient(180deg, #fffdf8 0%, #ffeebf 62%, #ffd370 100%)', // Vàng ấm áp, sáng sủa
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '5% 0',
        perspective: '1200px'
      }}
    >
      {/* Top Brand */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08 } }
        }}
        style={{
          zIndex: 20,
          textAlign: 'center', padding: '0 26px'
        }}
      >
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} style={{ display: 'inline-block', marginBottom: '14px' }}>
          <img src="/assets/logo.png" alt="Logo" style={{ width: '150px', maxWidth: '46vw', display: 'block' }} />
        </motion.div>
        <div style={{ display: 'flex', justifyContent: 'center', columnGap: '6px', fontSize: '11px', letterSpacing: '5px', textTransform: 'uppercase', color: '#d94b00', fontWeight: 800, marginBottom: '6px' }}>
          {"Album kỷ niệm".split(" ").map((word, index) => (
            <span key={index} style={{ overflow: 'hidden', display: 'inline-flex' }}>
              <motion.span 
                variants={{ hidden: { y: "120%" }, visible: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}
                style={{ display: 'inline-block' }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </div>
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} style={{ fontSize: '18px', fontWeight: 800, color: '#5c3800', lineHeight: 1.3 }}>
          Một năm — bao khoảnh khắc<br /> cùng nhau đi qua
        </motion.div>
      </motion.div>

      {/* 3D Carousel Stage */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        style={{ position: 'relative', width: '100%', flex: 1, display: 'flex', alignItems: 'center', perspective: '1200px', margin: '20px 0' }}
      >
        <motion.div
          animate={{ rotateY: [0, -360] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          style={{
            position: 'absolute', inset: 0, transformStyle: 'preserve-3d',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}
        >
          {images.map((src, i) => {
            const angle = (360 / N) * i;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  width: '130px',
                  aspectRatio: '3/4',
                  boxShadow: '0 15px 35px rgba(217, 75, 0, 0.2)',
                  border: '2px solid #fff',
                  borderRadius: '16px',
                  backgroundImage: `url(${src})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  // Hiệu ứng phản chiếu (Reflection) như hình 1
                  WebkitBoxReflect: 'below 10px linear-gradient(transparent, transparent 60%, rgba(0,0,0,0.2))'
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
          visible: { transition: { staggerChildren: 0.08, delayChildren: 0.5 } }
        }}
        style={{
          zIndex: 25,
          padding: '0 28px', textAlign: 'center'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', columnGap: '8px', fontSize: '12px', letterSpacing: '6px', textTransform: 'uppercase', color: '#b55a00', fontWeight: 800 }}>
          {"Company Trip".split(" ").map((word, index) => (
            <span key={index} style={{ overflow: 'hidden', display: 'inline-flex' }}>
              <motion.span 
                variants={{ hidden: { y: "120%" }, visible: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}
                style={{ display: 'inline-block' }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </div>
        <motion.div variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } } }} style={{ fontFamily: 'var(--font-sans)', fontSize: '56px', lineHeight: 1, fontWeight: 900, letterSpacing: '-2px', color: '#e65c00', margin: '4px 0' }}>
          2026
        </motion.div>
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '2px', color: '#5c3800' }}>
          NHA TRANG
        </motion.div>

        {/* Scroll Hint (Animated fade in) */}
        <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 1, delay: 1.5 } } }} style={{ marginTop: '20px', fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', color: '#b55a00', fontWeight: 700 }}>
          Cuộn xuống để xem tiếp ↓
        </motion.div>
      </motion.div>
    </section>
  );
}
