import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};

export default function Countdown({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });
  const [dateStr, setDateStr] = useState('');

  useEffect(() => {
    const dep = new Date(targetDate);
    if (!isNaN(dep)) {
      const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
      setDateStr(`${days[dep.getDay()]}, ${dep.getDate()}/${dep.getMonth() + 1}/${dep.getFullYear()}`);
    }

    const tick = () => {
      const diff = new Date(targetDate).getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ d: 0, h: 0, m: 0, s: 0 });
        return;
      }
      const s = Math.floor(diff / 1000);
      setTimeLeft({
        d: Math.floor(s / 86400),
        h: Math.floor((s % 86400) / 3600),
        m: Math.floor((s % 3600) / 60),
        s: s % 60
      });
    };

    tick();
    const int = setInterval(tick, 1000);
    return () => clearInterval(int);
  }, [targetDate]);

  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

  return (
    <section style={{ position: 'relative', background: 'var(--accent-teal)', padding: '30px 20px 30px' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '26px' }}>
        <div style={{ fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase', color: '#ffffff', fontWeight: 800 }}>Cả nhà mình lên đường sau</div>
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', maxWidth: '420px', margin: '0 auto' }}>
        {[
          { label: 'Ngày', value: pad(timeLeft.d) },
          { label: 'Giờ', value: pad(timeLeft.h) },
          { label: 'Phút', value: pad(timeLeft.m) },
          { label: 'Giây', value: pad(timeLeft.s), color: 'var(--accent-orange)' }
        ].map((item, i) => (
          <div key={i} style={{ background: '#ffffff', borderRadius: '18px', padding: '20px 6px', textAlign: 'center', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ fontSize: '38px', fontWeight: 900, lineHeight: 1, color: item.color || 'var(--accent-teal)' }}>
              {item.value}
            </div>
            <div style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 700, marginTop: '8px' }}>
              {item.label}
            </div>
          </div>
        ))}
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ textAlign: 'center', marginTop: '22px', fontSize: '14px', fontWeight: 600, color: '#ffffff' }}>
        Dự kiến khởi hành: <span style={{ fontWeight: 800 }}>{dateStr}</span>
      </motion.div>
    </section>
  );
}
