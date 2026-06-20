import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};

export default function LeadershipMessage() {
  return (
    <section style={{ position: 'relative', background: 'linear-gradient(180deg, var(--bg-navy), var(--bg-cream))', padding: '80px 20px 84px' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '56px', lineHeight: 0.6, color: 'var(--accent-orange)', fontWeight: 900, height: '30px' }}>“</div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.04 } }
          }}
          style={{ fontSize: '20px', lineHeight: 1.8, fontWeight: 600, margin: '0 0 26px', display: 'flex', flexWrap: 'wrap', columnGap: '6px', rowGap: '4px', justifyContent: 'center', color: 'var(--text-dark)' }}
        >
          {"Hãy gác lại mọi lo toan, mang theo nụ cười. Chuyến đi này cũng chính là lời cảm ơn của công ty gửi đến từng người — những con người đã cùng nhau".split(" ").map((word, index) => (
            <span key={`w1-${index}`} style={{ overflow: 'hidden', display: 'inline-flex', paddingTop: '4px', marginTop: '-4px', paddingBottom: '4px', marginBottom: '-4px' }}>
              <motion.span variants={{ hidden: { y: "120%" }, visible: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }} style={{ display: 'inline-block' }}>{word}</motion.span>
            </span>
          ))}
          {"CHẤP NHẬN - ĐỐI DIỆN - ĐỔI MỚI".split(" ").map((word, index, arr) => {
            const isLast = index === arr.length - 1;
            return (
              <span key={`w2-${index}`} style={{ overflow: 'hidden', display: 'inline-flex', paddingTop: '4px', marginTop: '-4px', paddingBottom: '4px', marginBottom: '-4px' }}>
                <motion.span variants={{ hidden: { y: "120%" }, visible: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }} style={{ display: 'inline-block', fontWeight: 800 }}>
                  <span style={{ color: 'var(--accent-blue)' }}>{word}</span>
                  {isLast && <span style={{ color: 'var(--text-dark)', fontWeight: 600 }}>.</span>}
                </motion.span>
              </span>
            );
          })}
          {"Hẹn cả nhà ở Nha Trang!".split(" ").map((word, index) => (
            <span key={`w3-${index}`} style={{ overflow: 'hidden', display: 'inline-flex', paddingTop: '4px', marginTop: '-4px', paddingBottom: '4px', marginBottom: '-4px' }}>
              <motion.span variants={{ hidden: { y: "120%" }, visible: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }} style={{ display: 'inline-block' }}>{word}</motion.span>
            </span>
          ))}
        </motion.div>
        <div style={{ width: '46px', height: '3px', background: 'var(--accent-orange)', margin: '0 auto 14px', borderRadius: '2px' }} />
        <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text-dark)' }}>Ban Lãnh đạo</div>
        <div style={{ fontSize: '13px', color: 'var(--text-dark-muted)' }}>Công ty Cổ phần Sài Gòn Nam Phát</div>
      </motion.div>
    </section>
  );
}
