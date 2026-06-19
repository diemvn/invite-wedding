import React, { useRef, useState, useEffect } from 'react';

export default function AudioPlayer({ src }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let interacted = false;

    const tryPlay = () => {
      if (audioRef.current && audioRef.current.paused) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsPlaying(true);
              interacted = true;
              cleanup(); // Remove listeners once successfully playing
            })
            .catch(() => {
              // Autoplay blocked, wait for interaction
            });
        }
      }
    };

    const handleInteraction = () => {
      if (!interacted) {
        tryPlay();
      }
    };

    const cleanup = () => {
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('pointerdown', handleInteraction);
      document.removeEventListener('touchend', handleInteraction);
      document.removeEventListener('keydown', handleInteraction);
    };

    // Browsers require explicit "user gestures" (like clicks, touches, keypresses) to allow audio play.
    // Scroll and wheel events are not considered user gestures.
    document.addEventListener('click', handleInteraction);
    document.addEventListener('pointerdown', handleInteraction, { passive: true });
    document.addEventListener('touchend', handleInteraction, { passive: true });
    document.addEventListener('keydown', handleInteraction, { passive: true });

    // Try immediately
    tryPlay();

    return cleanup;
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => { });
    }
  };

  return (
    <>
      <button
        onClick={toggleMusic}
        aria-label="Nhạc nền"
        style={{
          position: 'fixed', bottom: '18px', right: 'max(18px, calc(50% - 240px + 18px))',
          zIndex: 50, width: '46px', height: '46px', borderRadius: '50%', border: 'none',
          background: 'var(--accent-orange)', color: 'var(--bg-dark)', cursor: 'pointer',
          boxShadow: 'var(--shadow-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px',
          transition: 'transform 0.2s ease'
        }}
      >
        {[1, 2, 3].map((i) => (
          <span
            key={i}
            style={{
              display: 'inline-block', width: '3px', height: '14px', background: 'var(--bg-dark)',
              borderRadius: '2px', transformOrigin: 'center',
              animation: isPlaying ? `snpWave ${0.6 + i * 0.15}s ease-in-out infinite` : 'none',
              transform: isPlaying ? 'scaleY(1)' : 'scaleY(0.5)'
            }}
          />
        ))}
      </button>
      <audio ref={audioRef} src={"./assets/sound.mp3"} loop preload="none" />
      <style>{`
        @keyframes snpWave { 
          0%, 100% { transform: scaleY(0.4); } 
          50% { transform: scaleY(1); } 
        }
      `}</style>
    </>
  );
}
