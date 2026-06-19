import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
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
    <section style={{ position: 'relative', backgroundColor: 'var(--bg-main, #083791)', padding: '100px 20px', overflow: 'hidden' }}>
      {/* Background Decor */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '100%', background: 'linear-gradient(180deg, rgba(8,55,145,0) 0%, #0a2440 60%, #0e3a55 100%)', zIndex: 0 }} />
      <div style={{ position: 'absolute', top: '10%', left: '-20%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(255,124,17,0.15) 0%, transparent 70%)', filter: 'blur(40px)', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: '20%', right: '-20%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(22,181,196,0.15) 0%, transparent 70%)', filter: 'blur(50px)', zIndex: 0 }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '500px', margin: '0 auto' }}>
        {/* Tiêu đề */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ fontSize: '13px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--accent-cyan)', fontWeight: 700, marginBottom: '12px' }}>
            Câu chuyện của chúng ta
          </div>
          <div style={{ width: '40px', height: '3px', background: 'var(--accent-orange)', margin: '0 auto', borderRadius: '2px' }} />
        </motion.div>

        {/* Đoạn 1 */}
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ fontSize: '24px', lineHeight: 1.6, fontWeight: 600, margin: '0 0 32px', textAlign: 'left', color: 'var(--text-primary)' }}>
          Có những deadline dài, những ngày trời mưa, những lúc tưởng chừng quá sức...
        </motion.p>

        {/* Hình minh họa 1 */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={imageVariants} style={{ marginBottom: '40px', position: 'relative', borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '4px solid rgba(255,255,255,0.1)' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(0,0,0,0.5) 0%, transparent 50%)', zIndex: 1 }} />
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
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={imageVariants} style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-md)', border: '4px solid rgba(255,255,255,0.1)' }}>
            <img src="/assets/PPQ09876.JPG" alt="Team smile" style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }} />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={imageVariantsRight} style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-md)', marginTop: '30px', border: '4px solid rgba(255,255,255,0.1)' }}>
            <img src="/assets/PPQ01273.JPG" alt="Team handshake" style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }} />
          </motion.div>
        </div>

        {/* Đoạn 3 */}
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ fontSize: '18px', lineHeight: 1.8, fontWeight: 400, margin: '0 0 44px', color: 'var(--text-secondary)', textAlign: 'center', padding: '0 10px' }}>
          Mỗi cái bắt tay, mỗi lần cùng nhau vượt khó, mỗi nụ cười cuối ngày — đã âm thầm làm nên <strong style={{ color: 'var(--text-primary)', fontWeight: 800 }}>Sài Gòn Nam Phát</strong> của hôm nay.
        </motion.p>

        {/* Tags */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '60px' }}>
          <span className="tag cyan" style={{ padding: '8px 16px', fontSize: '13px' }}>CHẤP NHẬN</span>
          <span className="tag orange" style={{ padding: '8px 16px', fontSize: '13px' }}>ĐỐI DIỆN</span>
          <span className="tag white" style={{ padding: '8px 16px', fontSize: '13px' }}>ĐỔI MỚI</span>
        </motion.div>

        {/* Lời dẫn kết nối */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ position: 'relative', padding: '35px 20px', borderRadius: '24px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', textAlign: 'center' }}>
          <div style={{ position: 'absolute', top: '-18px', left: '50%', transform: 'translateX(-50%)', width: '36px', height: '36px', background: 'var(--accent-teal)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(22,181,196,0.6)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
          </div>
          <p style={{ fontSize: '24px', lineHeight: 1.4, fontWeight: 800, margin: 0, color: 'var(--text-primary)' }}>
            Và bây giờ, là lúc cả nhà cùng nhau...
          </p>
        </motion.div>
      </div>
    </section>
  );
}
