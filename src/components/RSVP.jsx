import React, { useState, useEffect } from 'react';

const SHEET_URL = 'https://script.google.com/macros/s/AKfycbyke9-plEoIXq6sgUEUoYZCKqxo1yH5xUyp2sZ1Q6wH8EppdK9VeXj7wbMMOclAcaDlwA/exec';

const inputStyle = {
  width: '100%',
  padding: '13px 16px',
  borderRadius: '12px',
  border: '1.5px solid rgba(192,57,43,0.15)',
  background: '#fff',
  color: '#2C0D00',
  fontSize: '15px',
  outline: 'none',
  transition: 'border-color 0.2s',
};

export default function RSVP() {
  const [wishesList, setWishesList] = useState([]);
  const [formData, setFormData] = useState({ name: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  useEffect(() => {
    fetch(`${SHEET_URL}?t=${Date.now()}`)
      .then(r => r.json())
      .then(data => Array.isArray(data) && setWishesList(data.filter(d => d.message && d.message.trim()).reverse()))
      .catch(() => {});
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) return;

    const entry = { id: String(Date.now()), name: formData.name.trim(), message: formData.message.trim() };

    // Cập nhật UI ngay, không chờ server
    setWishesList(prev => [entry, ...prev]);
    setFormData({ name: '', message: '' });
    setStatus('success');
    setTimeout(() => setStatus('idle'), 3000);

    // Gửi lên sheet nền
    fetch(SHEET_URL, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(entry),
    }).catch(() => {});
  };

  return (
    <section style={{ background: 'var(--bg-cream)', padding: '60px 20px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{ fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--accent-orange)', fontWeight: 800, marginBottom: '8px' }}>
          Lời chúc
        </div>
        <div style={{ fontSize: '28px', fontWeight: 900, color: 'var(--text-dark)', lineHeight: 1.2, marginBottom: '6px' }}>
          Gửi lời chúc
        </div>
        <div style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
          Lời chúc của bạn là món quà ý nghĩa nhất
        </div>
        <div style={{ width: '40px', height: '3px', background: 'var(--accent-cyan)', margin: '14px auto 0', borderRadius: '2px' }} />
      </div>

      {/* Form card */}
      <div style={{
        background: '#fff',
        borderRadius: '20px',
        padding: '28px 22px',
        boxShadow: '0 8px 30px rgba(192,57,43,0.08)',
        border: '1px solid rgba(212,175,55,0.2)',
        marginBottom: '32px',
      }}>
        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>💌</div>
            <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--accent-orange)', marginBottom: '6px' }}>
              Cảm ơn bạn!
            </div>
            <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
              Lời chúc của bạn đã được gửi đến đôi uyên ương.
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '7px', fontSize: '13px', fontWeight: 700, color: 'var(--text-dark)', letterSpacing: '0.5px' }}>
                Tên của bạn
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData(f => ({ ...f, name: e.target.value }))}
                placeholder="Nhập tên của bạn..."
                required
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--accent-orange)'}
                onBlur={e => e.target.style.borderColor = 'rgba(192,57,43,0.15)'}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '7px', fontSize: '13px', fontWeight: 700, color: 'var(--text-dark)', letterSpacing: '0.5px' }}>
                Lời chúc
              </label>
              <textarea
                value={formData.message}
                onChange={e => setFormData(f => ({ ...f, message: e.target.value }))}
                placeholder="Viết lời chúc đến đôi uyên ương..."
                rows={4}
                required
                style={{ ...inputStyle, resize: 'none' }}
                onFocus={e => e.target.style.borderColor = 'var(--accent-orange)'}
                onBlur={e => e.target.style.borderColor = 'rgba(192,57,43,0.15)'}
              />
            </div>

            {status === 'error' && (
              <div style={{ fontSize: '13px', color: '#C0392B', textAlign: 'center' }}>
                Không thể gửi. Vui lòng kiểm tra kết nối và thử lại.
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              style={{
                width: '100%',
                padding: '15px',
                borderRadius: '30px',
                background: status === 'submitting' ? 'rgba(192,57,43,0.5)' : 'var(--accent-orange)',
                color: '#fff',
                border: 'none',
                fontSize: '16px',
                fontWeight: 800,
                cursor: status === 'submitting' ? 'not-allowed' : 'pointer',
                boxShadow: '0 4px 18px rgba(192,57,43,0.3)',
                transition: 'opacity 0.2s',
              }}
            >
              {status === 'submitting' ? 'Đang gửi...' : 'Gửi lời chúc 💌'}
            </button>
          </form>
        )}
      </div>

      {/* Wishes list */}
      {wishesList.length > 0 && (
        <div>
          <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: '16px' }}>
            {wishesList.length} lời chúc
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {wishesList.map(item => (
              <div
                key={item.id}
                style={{
                  background: '#fff',
                  borderRadius: '14px',
                  padding: '16px 18px',
                  borderLeft: '4px solid var(--accent-orange)',
                  boxShadow: '0 2px 10px rgba(192,57,43,0.05)',
                }}
              >
                <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--accent-orange)', marginBottom: '5px' }}>
                  {item.name}
                </div>
                <div style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {item.message}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
