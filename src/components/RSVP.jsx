import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};

const SHEET_URL = 'https://script.google.com/macros/s/AKfycbyYsJI7avi_gTO-g7eXl4VWv9OkXkH9Ox9tK1TiKtgM5VD52-dXhhtOY6ec7maJTzi1/exec';

export default function RSVP() {
  const [showPopup, setShowPopup] = useState(false);
  const [wishesList, setWishesList] = useState([]);
  const [formData, setFormData] = useState({ name: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetch(SHEET_URL)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setWishesList(data.reverse());
        }
      })
      .catch(err => console.error('Lỗi fetch lời chúc:', err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('Vui lòng nhập tên của bạn!');
      return;
    }
    if (!formData.message.trim()) {
      alert('Vui lòng nhập lời chúc!');
      return;
    }

    setIsSubmitting(true);
    const newEntry = { id: String(Date.now()), name: formData.name.trim(), message: formData.message.trim() };

    try {
      await fetch(SHEET_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(newEntry),
      });
      setWishesList([newEntry, ...wishesList]);
      setShowPopup(false);
      setFormData({ name: '', message: '' });
    } catch (err) {
      console.error(err);
      alert('Không thể gửi lời chúc. Vui lòng kiểm tra kết nối!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section style={{ position: 'relative', background: 'var(--bg-cream)', padding: '30px 20px 30px', textAlign: 'center' }}>
      {/* CTA card */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-10%' }}
        variants={fadeUp}
        style={{
          background: 'linear-gradient(135deg, var(--accent-orange), var(--accent-teal))',
          borderRadius: '24px', padding: '34px 24px',
          boxShadow: 'var(--shadow-lg)', marginBottom: '30px', color: '#fff',
        }}
      >
        <div style={{ fontSize: '28px', marginBottom: '8px' }}>囍</div>
        <div style={{ fontSize: '20px', fontWeight: 900, marginBottom: '6px' }}>
          Gửi lời chúc đến đôi uyên ương
        </div>
        <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.85)', marginBottom: '22px', lineHeight: 1.5 }}>
          Lời chúc của bạn sẽ là món quà ý nghĩa nhất
        </div>
        <button
          onClick={() => setShowPopup(true)}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: '#fff', color: 'var(--accent-orange)',
            fontWeight: 800, fontSize: '16px', padding: '14px 28px',
            borderRadius: '9999px', border: 'none', cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)', fontFamily: 'inherit',
            transition: 'transform 0.2s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(0.97)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          Gửi lời chúc ✍️
        </button>
      </motion.div>

      {/* Wishes list */}
      {wishesList.length > 0 && (
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
          variants={fadeUp}
          style={{ textAlign: 'left' }}
        >
          <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-dark-muted)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '14px', textAlign: 'center' }}>
            Lời chúc từ mọi người ({wishesList.length})
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {wishesList.map(item => (
              <div
                key={item.id}
                style={{
                  background: '#fff', borderRadius: '14px',
                  padding: '14px 16px',
                  border: '1px solid rgba(212,175,55,0.2)',
                  boxShadow: 'var(--shadow-sm)',
                  borderLeft: '4px solid var(--accent-orange)',
                }}
              >
                <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '4px' }}>
                  {item.name}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  {item.message}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Popup Form */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
              background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(5px)',
              zIndex: 1000, display: 'flex', alignItems: 'center',
              justifyContent: 'center', padding: '20px',
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              style={{
                background: '#ffffff', borderRadius: '24px',
                padding: '30px 24px', width: '100%', maxWidth: '400px',
                border: '1px solid rgba(212,175,55,0.2)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)', position: 'relative',
              }}
            >
              <button
                onClick={() => setShowPopup(false)}
                style={{
                  position: 'absolute', top: '16px', right: '16px',
                  background: 'rgba(0,0,0,0.05)', border: 'none',
                  color: 'var(--text-dark)', width: '32px', height: '32px',
                  borderRadius: '50%', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', cursor: 'pointer',
                }}
              >
                ✕
              </button>

              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <div style={{ fontSize: '24px' }}>囍</div>
                <h3 style={{ margin: '8px 0 0', fontSize: '20px', color: 'var(--text-dark)' }}>
                  Gửi lời chúc
                </h3>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px', textAlign: 'left' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600, color: 'var(--text-dark)' }}>
                    Tên của bạn
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Nhập tên của bạn..."
                    style={{
                      width: '100%', boxSizing: 'border-box', padding: '12px 16px',
                      borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)',
                      background: 'rgba(0,0,0,0.02)', color: 'var(--text-dark)',
                      fontSize: '15px', fontFamily: 'inherit', outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600, color: 'var(--text-dark)' }}>
                    Lời chúc
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Viết lời chúc đến đôi uyên ương..."
                    rows={4}
                    style={{
                      width: '100%', boxSizing: 'border-box', padding: '12px 16px',
                      borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)',
                      background: 'rgba(0,0,0,0.02)', color: 'var(--text-dark)',
                      fontSize: '15px', fontFamily: 'inherit', outline: 'none', resize: 'none',
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    width: '100%', padding: '14px', borderRadius: '30px',
                    background: isSubmitting ? 'rgba(192,57,43,0.5)' : 'var(--accent-orange)',
                    color: '#fff', border: 'none', fontSize: '16px', fontWeight: 800,
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s', boxShadow: 'var(--shadow-md)',
                    fontFamily: 'inherit',
                  }}
                >
                  {isSubmitting ? 'Đang gửi...' : 'Gửi lời chúc 💌'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
