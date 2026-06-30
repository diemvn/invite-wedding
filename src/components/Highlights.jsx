import React from 'react';
import { motion } from 'framer-motion';

const photos = Array.from({ length: 14 }, (_, i) => `/assets/${i + 1}.jpeg`);

export default function Highlights() {
  return (
    <section style={{ background: 'var(--bg-cream)', padding: '60px 20px' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '32px' }}
      >
        <div style={{ fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--accent-orange)', fontWeight: 800, marginBottom: '8px' }}>
          Khoảnh khắc
        </div>
        <div style={{ fontSize: '28px', fontWeight: 900, color: 'var(--text-dark)', lineHeight: 1.2 }}>
          Album cưới
        </div>
        <div style={{ width: '40px', height: '3px', background: 'var(--accent-cyan)', margin: '12px auto 0', borderRadius: '2px' }} />
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        {photos.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
            style={{
              borderRadius: '12px',
              overflow: 'hidden',
              border: '3px solid #fff',
              boxShadow: 'var(--shadow-sm)',
              aspectRatio: i % 3 === 0 ? '3/4' : '4/3',
              gridColumn: i === 0 ? 'span 2' : 'auto',
            }}
          >
            <img
              src={src}
              alt={`Ảnh cưới ${i + 1}`}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
