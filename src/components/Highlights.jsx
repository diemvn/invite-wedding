import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};

export default function Highlights() {
  return (
    <section style={{ position: 'relative', background: 'linear-gradient(180deg, var(--bg-light), var(--bg-navy))', padding: '80px 26px 84px' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '38px' }}>
        <div style={{ fontSize: '11px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--accent-cyan)', fontWeight: 800, marginBottom: '10px' }}>Có gì chờ cả nhà</div>
        <div style={{ fontSize: '30px', fontWeight: 900, letterSpacing: '-0.5px' }}>Đậm chất Nam Phát</div>
      </motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {[
          { emoji: '🏖️', title: 'Team Building biển', desc: 'Cháy hết mình trên cát vàng' },
          { emoji: '🎉', title: 'Gala Dinner', desc: 'Tiệc tối & bốc thăm trúng thưởng' },
          { emoji: '🦐', title: 'BBQ hải sản', desc: 'Nướng & thưởng thức bên bờ biển' },
          { emoji: '🔥', title: 'Lửa trại', desc: 'Đêm gắn kết dưới trời sao' }
        ].map((item, i) => (
          <div key={i} className="glass-panel" style={{ padding: '20px 16px' }}>
            <div style={{ fontSize: '24px', marginBottom: '10px' }}>{item.emoji}</div>
            <div style={{ fontSize: '15px', fontWeight: 800, marginBottom: '4px' }}>{item.title}</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5 }}>{item.desc}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
