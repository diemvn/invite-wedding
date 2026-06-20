import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};

export default function RSVP({ targetDate }) {
  const rsvpDate = new Date(new Date(targetDate).getTime() - 14 * 864e5);

  const [showPopup, setShowPopup] = useState(false);
  const [rsvpList, setRsvpList] = useState([]);
  const [formData, setFormData] = useState({ name: '', status: 'yes', reason: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [openAccordion, setOpenAccordion] = useState(null); // 'yes', 'no', or null

  // Lấy dữ liệu từ Google Sheets
  useEffect(() => {
    fetch('https://script.google.com/macros/s/AKfycbyYsJI7avi_gTO-g7eXl4VWv9OkXkH9Ox9tK1TiKtgM5VD52-dXhhtOY6ec7maJTzi1/exec')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          // Google Sheets trả về mảng từ trên xuống dưới, đảo ngược để người mới hiển thị lên đầu
          setRsvpList(data.reverse());
        }
      })
      .catch(err => console.error("Lỗi fetch RSVP:", err));
  }, []);

  const yesList = rsvpList.filter(item => item.status === 'yes');
  const noList = rsvpList.filter(item => item.status === 'no');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('Vui lòng nhập tên của bạn!');
      return;
    }
    if (formData.status === 'no' && !formData.reason.trim()) {
      alert('Vui lòng nhập lý do nếu bạn không thể tham gia nhé!');
      return;
    }

    setIsSubmitting(true);
    const newEntry = { id: String(Date.now()), ...formData };

    try {
      await fetch('https://script.google.com/macros/s/AKfycbyYsJI7avi_gTO-g7eXl4VWv9OkXkH9Ox9tK1TiKtgM5VD52-dXhhtOY6ec7maJTzi1/exec', {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(newEntry)
      });

      setRsvpList([newEntry, ...rsvpList]);
      setShowPopup(false);
      setFormData({ name: '', status: 'yes', reason: '' });
      setOpenAccordion(formData.status);
    } catch (err) {
      console.error(err);
      alert('Không thể lưu thông tin. Vui lòng kiểm tra kết nối!');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleAccordion = (type) => {
    setOpenAccordion(openAccordion === type ? null : type);
  };

  return (
    <section style={{ position: 'relative', background: 'var(--bg-cream)', padding: '30px 20px 30px', textAlign: 'center' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ background: 'linear-gradient(135deg, var(--accent-orange), #ff983f)', borderRadius: '24px', padding: '34px 24px', boxShadow: 'var(--shadow-lg)', marginBottom: '30px', color: '#fff' }}>
        <div style={{ fontSize: '20px', fontWeight: 900, marginBottom: '6px' }}>Cả nhà mình đi nhé?</div>
        <div style={{ fontSize: '13px', color: '#dbeefb', marginBottom: '22px', lineHeight: 1.5 }}>
          Xác nhận tham gia với Ban Tổ Chức trước ngày <span style={{ fontWeight: 800 }}>{`${rsvpDate.getDate()}/${rsvpDate.getMonth() + 1}`}</span>
        </div>
        <button onClick={() => setShowPopup(true)} className="btn-primary" style={{ border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
          Xác nhận ngay ✋
        </button>
        <div style={{ marginTop: '16px', fontSize: '12px', color: '#dbeefb' }}>Hotline BTC: <span style={{ fontWeight: 800 }}>028 0000 0000</span></div>
      </motion.div>

      {/* Accordion cho danh sách */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={fadeUp} style={{ textAlign: 'left' }}>
        {/* Accordion Tham gia */}
        <div style={{ marginBottom: '10px', background: '#fff', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.05)', boxShadow: 'var(--shadow-sm)' }}>
          <button
            onClick={() => toggleAccordion('yes')}
            style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', background: 'none', border: 'none', color: 'var(--text-dark)', fontSize: '15px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}
          >
            <span>Đã xác nhận tham gia ({yesList.length})</span>
            <motion.span animate={{ rotate: openAccordion === 'yes' ? 180 : 0 }}>▼</motion.span>
          </button>
          <AnimatePresence>
            {openAccordion === 'yes' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ padding: '0 20px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {yesList.map(person => (
                    <div key={person.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-teal)' }}></span>
                      {person.name}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Accordion Không tham gia */}
        <div style={{ background: '#fff', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(0,0,0,0.05)', boxShadow: 'var(--shadow-sm)' }}>
          <button
            onClick={() => toggleAccordion('no')}
            style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', background: 'none', border: 'none', color: 'var(--text-dark)', fontSize: '15px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}
          >
            <span>Tiếc quá không đi được ({noList.length})</span>
            <motion.span animate={{ rotate: openAccordion === 'no' ? 180 : 0 }}>▼</motion.span>
          </button>
          <AnimatePresence>
            {openAccordion === 'no' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ padding: '0 20px 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {noList.map(person => (
                    <div key={person.id} style={{ padding: '10px 14px', background: 'rgba(0,0,0,0.03)', borderRadius: '8px', borderLeft: '3px solid var(--accent-orange)' }}>
                      <div style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: 600, marginBottom: '4px' }}>{person.name}</div>
                      <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Lý do: {person.reason}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Popup Form */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(5px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              style={{ background: '#ffffff', borderRadius: '24px', padding: '30px 24px', width: '100%', maxWidth: '400px', border: '1px solid rgba(0,0,0,0.1)', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', position: 'relative' }}
            >
              <button
                onClick={() => setShowPopup(false)}
                style={{ position: 'absolute', top: '16px', right: '16px', background: 'rgba(0,0,0,0.05)', border: 'none', color: 'var(--text-dark)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                ✕
              </button>

              <h3 style={{ margin: '0 0 24px', fontSize: '22px', color: 'var(--text-dark)', textAlign: 'center' }}>Xác nhận tham gia</h3>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600 }}>Họ và Tên của bạn</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Nhập tên của bạn..."
                    style={{ width: '100%', boxSizing: 'border-box', padding: '12px 16px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', background: 'rgba(0,0,0,0.02)', color: 'var(--text-dark)', fontSize: '15px', fontFamily: 'inherit', outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600 }}>Bạn có tham gia không?</label>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <label style={{ flex: 1, boxSizing: 'border-box', padding: '12px', borderRadius: '12px', border: `2px solid ${formData.status === 'yes' ? 'var(--accent-teal)' : 'rgba(0,0,0,0.1)'}`, background: formData.status === 'yes' ? 'rgba(13,148,136,0.1)' : 'rgba(0,0,0,0.02)', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s' }}>
                      <input
                        type="radio"
                        name="status"
                        value="yes"
                        checked={formData.status === 'yes'}
                        onChange={() => setFormData({ ...formData, status: 'yes' })}
                        style={{ display: 'none' }}
                      />
                      <span style={{ fontWeight: formData.status === 'yes' ? 700 : 400, color: formData.status === 'yes' ? 'var(--accent-teal)' : 'var(--text-secondary)', display: 'block' }}>Có, chắc chắn!</span>
                    </label>
                    <label style={{ flex: 1, boxSizing: 'border-box', padding: '12px', borderRadius: '12px', border: `2px solid ${formData.status === 'no' ? 'var(--accent-orange)' : 'rgba(0,0,0,0.1)'}`, background: formData.status === 'no' ? 'rgba(255,107,0,0.1)' : 'rgba(0,0,0,0.02)', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s' }}>
                      <input
                        type="radio"
                        name="status"
                        value="no"
                        checked={formData.status === 'no'}
                        onChange={() => setFormData({ ...formData, status: 'no' })}
                        style={{ display: 'none' }}
                      />
                      <span style={{ fontWeight: formData.status === 'no' ? 700 : 400, color: formData.status === 'no' ? 'var(--accent-orange)' : 'var(--text-secondary)', display: 'block' }}>Tiếc quá, không đi được</span>
                    </label>
                  </div>
                </div>

                <AnimatePresence>
                  {formData.status === 'no' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, marginTop: -10 }}
                      animate={{ height: 'auto', opacity: 1, marginTop: 0 }}
                      exit={{ height: 0, opacity: 0, marginTop: -10 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600, color: 'var(--accent-orange)' }}>Lý do (bắt buộc)</label>
                      <textarea
                        value={formData.reason}
                        onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                        placeholder="Chia sẻ lý do bạn không thể tham gia nhé..."
                        rows={3}
                        style={{ width: '100%', boxSizing: 'border-box', padding: '12px 16px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', background: 'rgba(0,0,0,0.02)', color: 'var(--text-dark)', fontSize: '15px', fontFamily: 'inherit', outline: 'none', resize: 'none' }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <button type="submit" style={{ width: '100%', padding: '14px', borderRadius: '30px', background: 'var(--accent-orange)', color: '#fff', border: 'none', fontSize: '16px', fontWeight: 800, cursor: 'pointer', marginTop: '10px', transition: 'all 0.2s', boxShadow: 'var(--shadow-md)' }}>
                  Gửi xác nhận
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
