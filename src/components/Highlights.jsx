import React, { useState, useEffect } from 'react';

const photos = Array.from({ length: 13 }, (_, i) => `/assets/${i + 1}.jpeg`);

export default function Highlights() {
  const [lightbox, setLightbox] = useState(null);

  const prev = (e) => { e?.stopPropagation(); setLightbox(i => (i - 1 + photos.length) % photos.length); };
  const next = (e) => { e?.stopPropagation(); setLightbox(i => (i + 1) % photos.length); };

  const touchStart = React.useRef(null);

  const onTouchStart = (e) => { touchStart.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchStart.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(dx) > 50) dx < 0 ? next() : prev();
    touchStart.current = null;
  };

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <section style={{ background: 'var(--bg-cream)', padding: '60px 20px' }}>
      <style>{`
        @keyframes hlFade { from { opacity: 0; } to { opacity: 1; } }
        .hl-header { animation: hlFade 0.8s ease forwards; }
        .hl-masonry { animation: hlFade 1s ease 0.2s both; }
        .hl-item { break-inside: avoid; margin-bottom: 10px; cursor: pointer; }
        .hl-item img { width: 100%; display: block; border-radius: 10px; border: 3px solid #fff; box-shadow: var(--shadow-sm); transition: transform 0.25s ease, box-shadow 0.25s ease; }
        .hl-item:hover img { transform: scale(1.02); box-shadow: 0 6px 20px rgba(192,57,43,0.25); }
        .hl-lightbox { position: fixed; inset: 0; background: rgba(0,0,0,0.93); z-index: 1000; display: flex; align-items: center; justify-content: center; animation: hlFade 0.2s ease; }
        .hl-lb-img { max-width: 92vw; max-height: 86vh; object-fit: contain; border-radius: 8px; }
        .hl-lb-wrap { position: relative; display: inline-flex; align-items: center; justify-content: center; max-width: 92vw; }
        .hl-lb-nav { position: absolute; top: 50%; transform: translateY(-50%); background: rgba(0,0,0,0.4); border: none; color: #fff; font-size: 24px; width: 40px; height: 40px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: background 0.2s; z-index: 2; }
        .hl-lb-nav:hover { background: rgba(0,0,0,0.65); }
        .hl-lb-close { position: absolute; top: 10px; right: 10px; background: rgba(0,0,0,0.4); border: none; color: #fff; font-size: 16px; width: 34px; height: 34px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; z-index: 2; }
        .hl-lb-counter { position: absolute; bottom: 12px; left: 50%; transform: translateX(-50%); color: rgba(255,255,255,0.85); font-size: 12px; letter-spacing: 1px; white-space: nowrap; background: rgba(0,0,0,0.35); padding: 3px 10px; border-radius: 20px; }
      `}</style>

      <div className="hl-header" style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{ fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--accent-orange)', fontWeight: 800, marginBottom: '8px' }}>
          Khoảnh khắc
        </div>
        <div style={{ fontSize: '28px', fontWeight: 900, color: 'var(--text-dark)', lineHeight: 1.2 }}>
          Album cưới
        </div>
        <div style={{ width: '40px', height: '3px', background: 'var(--accent-cyan)', margin: '12px auto 0', borderRadius: '2px' }} />
      </div>

      <div className="hl-masonry" style={{ columns: 2, columnGap: '10px' }}>
        {photos.map((src, i) => (
          <div key={i} className="hl-item" onClick={() => setLightbox(i)}>
            <img src={src} alt={`Ảnh cưới ${i + 1}`} loading="lazy" />
          </div>
        ))}
      </div>

      {lightbox !== null && (
        <div className="hl-lightbox" onClick={() => setLightbox(null)}
          onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
        >
          <div className="hl-lb-wrap" onClick={e => e.stopPropagation()}>
            <img src={photos[lightbox]} alt={`Ảnh cưới ${lightbox + 1}`} className="hl-lb-img" />
            <button className="hl-lb-nav" style={{ left: '10px' }} onClick={prev}>‹</button>
            <button className="hl-lb-nav" style={{ right: '10px' }} onClick={next}>›</button>
            <button className="hl-lb-close" onClick={() => setLightbox(null)}>✕</button>
            <div className="hl-lb-counter">{lightbox + 1} / {photos.length}</div>
          </div>
        </div>
      )}
    </section>
  );
}
