import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};

export default function Invitation() {
  return (
    <section style={{ position: 'relative', background: 'linear-gradient(180deg, #FFE4A0 0%, var(--accent-cyan) 100%)', padding: '14px 10px 30px' }}>
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp}
        style={{ background: 'linear-gradient(180deg, var(--bg-light), var(--bg-cream))', borderRadius: '26px', padding: '42px 10px 38px', textAlign: 'center', color: 'var(--text-dark)', boxShadow: 'var(--shadow-md)', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '130px', height: '130px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(247,149,30,0.2), transparent 70%)' }} />
        <img src="/assets/logo.png" alt="Sài Gòn Nam Phát" style={{ width: '180px', maxWidth: '70%', margin: '0 auto 26px', display: 'block' }} />

        <div style={{ fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--accent-blue)', fontWeight: 700, marginBottom: '8px' }}>
          Trân trọng kính mời
        </div>
        <div style={{ fontSize: '20px', fontWeight: 800, lineHeight: 1.4, marginBottom: '4px' }}>
          Toàn thể CBNV & Khách mời
        </div>
        <div style={{ fontSize: '14px', color: 'var(--text-dark-muted)', fontWeight: 500, marginBottom: '26px' }}>
          Công ty Cổ phần Sài Gòn Nam Phát
        </div>

        <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(23,99,182,0.2), transparent)', margin: '0 0 26px' }} />

        <div style={{ fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--accent-teal)', fontWeight: 700 }}>
          tham gia
        </div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: '42px', fontWeight: 900, lineHeight: 1, letterSpacing: '-1px', margin: '8px 0 2px' }} >
          COMPANY TRIP
        </div>
        <div style={{ fontSize: '46px', fontWeight: 900, lineHeight: 1, color: 'var(--accent-orange)', marginBottom: '18px' }}>
          NHA TRANG <span style={{ fontSize: '30px', color: 'var(--text-dark)' }}>2026</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 0, marginTop: '8px' }}>
          <div style={{ flex: 1, padding: '0 8px' }}>
            <div style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#9aa8b8', fontWeight: 700, marginBottom: '4px' }}>Thời lượng</div>
            <div style={{ fontSize: '17px', fontWeight: 800 }}>3N2Đ</div>
          </div>
          <div style={{ width: '1px', background: '#e4d9c5' }} />
          <div style={{ flex: 1, padding: '0 8px' }}>
            <div style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#9aa8b8', fontWeight: 700, marginBottom: '4px' }}>Lưu trú</div>
            <div style={{ fontSize: '17px', fontWeight: 800 }}>Resort</div>
          </div>
          <div style={{ width: '1px', background: '#e4d9c5' }} />
          <div style={{ flex: 1, padding: '0 8px' }}>
            <div style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: '#9aa8b8', fontWeight: 700, marginBottom: '4px' }}>Phong cách</div>
            <div style={{ fontSize: '17px', fontWeight: 800 }}>Gia đình</div>
          </div>
        </div>
      </motion.div>
    </section >
  );
}
