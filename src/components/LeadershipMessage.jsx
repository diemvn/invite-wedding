import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};

export default function LeadershipMessage() {
  return (
    <section style={{ position: 'relative', background: 'linear-gradient(180deg, var(--bg-navy), var(--bg-cream))', padding: '80px 30px 84px' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '56px', lineHeight: 0.6, color: 'var(--accent-orange)', fontWeight: 900, height: '30px' }}>“</div>
        <p style={{ fontSize: '21px', lineHeight: 1.6, fontWeight: 600, margin: '0 0 26px', textWrap: 'pretty', color: 'var(--text-dark)' }}>
          Hãy gác lại mọi lo toan, mang theo nụ cười. Chuyến đi này là lời cảm ơn của công ty gửi đến từng người — những con người đã cùng nhau <span style={{ color: 'var(--accent-blue)' }}>chấp nhận, đối diện và đổi mới</span>. Hẹn cả nhà ở Nha Trang!
        </p>
        <div style={{ width: '46px', height: '3px', background: 'var(--accent-orange)', margin: '0 auto 14px', borderRadius: '2px' }} />
        <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text-dark)' }}>Ban Lãnh đạo</div>
        <div style={{ fontSize: '13px', color: 'var(--text-dark-muted)' }}>Công ty Cổ phần Sài Gòn Nam Phát</div>
      </motion.div>
    </section>
  );
}
