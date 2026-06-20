import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};

const fadeFromLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } }
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.95, rotate: -2, y: 20 },
  visible: { opacity: 1, scale: 1, rotate: 0, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const imageVariantsRight = {
  hidden: { opacity: 0, scale: 0.95, rotate: 2, y: 20 },
  visible: { opacity: 1, scale: 1, rotate: 0, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function Story() {
  return (
    <section style={{ position: 'relative', backgroundColor: 'var(--bg-main)', padding: '60px 20px', overflow: 'hidden' }}>
      {/* Background Decor */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '100%', background: 'linear-gradient(180deg, rgba(255,248,231,0) 0%, #FFF3D6 60%, #FFE4A0 100%)', zIndex: 0 }} />
      <div style={{ position: 'absolute', top: '10%', left: '-20%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(255,107,0,0.15) 0%, transparent 70%)', filter: 'blur(40px)', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: '20%', right: '-20%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)', filter: 'blur(50px)', zIndex: 0 }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '500px', margin: '0 auto' }}>
        {/* Tiêu đề */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--accent-cyan)', fontWeight: 700, marginBottom: '12px' }}>
            Câu chuyện của SGNPer
          </div>
          <div style={{ width: '40px', height: '3px', background: 'var(--accent-orange)', margin: '0 auto', borderRadius: '2px' }} />
        </motion.div>

        {/* Đoạn 1 */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.04 } }
          }}
          style={{ fontSize: '24px', lineHeight: 1.6, fontWeight: 600, margin: '0 0 32px', textAlign: 'left', color: 'var(--text-primary)', display: 'flex', flexWrap: 'wrap', columnGap: '6px' }}
        >
          {"Có những ngày deadline dài, những chỉ tiêu vẫn còn bỏ ngỏ, những công trình tưởng chừng quá sức, có ngày mưa dầm dề, và có cả những lúc tưởng chừng quá sức...".split(" ").map((word, index) => (
            <span key={index} style={{ overflow: 'hidden', display: 'inline-flex' }}>
              <motion.span
                variants={{
                  hidden: { y: "120%" },
                  visible: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
                }}
                style={{ display: 'inline-block' }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.div>

        {/* Hình minh họa 1 */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={imageVariants} style={{ marginBottom: '40px', position: 'relative', borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-md)', border: '4px solid #fff' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(0,0,0,0.3) 0%, transparent 50%)', zIndex: 1 }} />
          <img src="/assets/PPQ01243.JPG" alt="Working together" style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block', transform: 'scale(1.02)' }} />
        </motion.div>

        {/* Đoạn 2 */}
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ fontSize: '28px', lineHeight: 1.4, fontWeight: 700, margin: '0 0 40px', textAlign: 'right', color: 'var(--text-primary)' }}>
          Nhưng chưa một lần nào chúng ta bước đi <span style={{ color: 'var(--accent-orange)', position: 'relative', display: 'inline-block' }}>
            một mình
            <svg style={{ position: 'absolute', bottom: '-6px', left: 0, width: '100%', height: '10px' }} viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0 10 Q 50 20 100 10" stroke="var(--accent-orange)" strokeWidth="4" fill="none" /></svg>
          </span>.
        </motion.p>

        {/* Cụm Hình minh họa 2 & 3 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '40px' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={imageVariants} style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', border: '4px solid #fff' }}>
            <img src="/assets/PPQ09876.JPG" alt="Team smile" style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }} />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={imageVariantsRight} style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', marginTop: '30px', border: '4px solid #fff' }}>
            <img src="/assets/PPQ01273.JPG" alt="Team handshake" style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }} />
          </motion.div>
        </div>

        {/* Đoạn 3 */}
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ fontSize: '18px', lineHeight: 1.8, fontWeight: 400, margin: '0 0 44px', color: 'var(--text-secondary)', textAlign: 'center', padding: '0 10px' }}>
          Mỗi cái bắt tay, mỗi lần cùng nhau vượt khó, mỗi nụ cười cuối ngày — đã âm thầm làm nên <strong style={{ color: 'var(--text-primary)', fontWeight: 800 }}>Sài Gòn Nam Phát</strong> của hôm nay.
        </motion.p>
        {/* Lời dẫn kết nối */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ position: 'relative', padding: '35px 20px', borderRadius: '24px', background: 'rgba(255,255,255,0.7)', border: '1px solid #fff', backdropFilter: 'blur(10px)', textAlign: 'center', boxShadow: 'var(--shadow-md)' }}>
          <div style={{ position: 'absolute', top: '-18px', left: '50%', transform: 'translateX(-50%)', width: '36px', height: '36px', background: 'var(--accent-teal)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(13,148,136,0.4)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg>
          </div>
          <p style={{ fontSize: '24px', lineHeight: 1.4, fontWeight: 800, margin: 0, color: 'var(--text-dark)' }}>
            Và bây giờ, là lúc ...
          </p>
        </motion.div>
      </div>
    </section>
  );
}
