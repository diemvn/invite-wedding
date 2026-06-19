import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};

export default function Itinerary() {
  return (
    <section style={{ position: 'relative', background: 'linear-gradient(180deg, var(--bg-cream), var(--bg-light))', color: 'var(--text-dark)', padding: '78px 26px 84px' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ fontSize: '11px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--accent-teal)', fontWeight: 800, marginBottom: '10px' }}>Lịch trình</div>
        <div style={{ fontSize: '30px', fontWeight: 900, letterSpacing: '-0.5px' }}>3 ngày 2 đêm bên nhau</div>
      </motion.div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {[
          { day: 1, color: 'var(--accent-blue)', title: 'Khởi hành & Chào biển', desc: 'Tập trung, lên xe rời Sài Gòn · Nhận homestay ven biển · Welcome Party đón hoàng hôn đầu tiên.' },
          { day: 2, color: 'var(--accent-teal)', title: 'Khám phá & Gắn kết', desc: 'Team building trên bãi biển · Vui chơi tại khu nghỉ dưỡng · Gala Dinner & bốc thăm trúng thưởng đêm gắn kết.' },
          { day: 3, color: 'var(--accent-orange)', title: 'Tự do & Trở về', desc: 'Tự do tắm biển buổi sáng · Mua quà đặc sản Nha Trang · Lên xe trở về với đầy ắp kỷ niệm mới.' }
        ].map((item, i) => (
          <motion.div 
            key={i} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} 
            variants={{ hidden: { opacity: 0, y: 38 }, visible: { opacity: 1, y: 0, transition: { duration: 0.9, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] } } }}
            style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', background: '#fff', border: '1px solid #f0e3cf', borderRadius: '20px', padding: '20px', boxShadow: 'var(--shadow-sm)' }}
          >
            <div style={{ flex: 'none', width: '52px', height: '52px', borderRadius: '14px', background: item.color, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', lineHeight: 1 }}>
              <span style={{ fontSize: '9px', letterSpacing: '1px', opacity: 0.8 }}>NGÀY</span>
              <span style={{ fontSize: '24px', fontWeight: 900 }}>{item.day}</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '17px', fontWeight: 800, marginBottom: '6px' }}>{item.title}</div>
              <div style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--text-dark-muted)' }}>{item.desc}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
