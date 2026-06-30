import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};

export default function LeadershipMessage() {
  return (
    <section style={{ position: 'relative', background: 'linear-gradient(180deg, var(--bg-navy), var(--bg-cream))', padding: '80px 20px 84px' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-10%' }} variants={fadeUp} style={{ textAlign: 'center' }}>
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
