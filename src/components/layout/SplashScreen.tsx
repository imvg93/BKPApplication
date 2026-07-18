import { useEffect, useState } from 'react';

export function SplashScreen() {
  const [phase, setPhase] = useState<'show' | 'fade' | 'gone'>('show');

  useEffect(() => {
    const fadeTimer = setTimeout(() => setPhase('fade'), 1500);
    const goneTimer = setTimeout(() => setPhase('gone'), 2100);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(goneTimer);
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div
      className={`fixed inset-0 z-[60] bg-ivory flex flex-col items-center justify-center transition-opacity duration-500 ${
        phase === 'fade' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <img
        src="/bkplogo.jpg"
        alt="BKP Homes Furniture logo"
        className="w-28 h-28 rounded-full object-cover shadow-elegant mb-6 animate-fade-up"
      />
      <h1 className="font-display text-3xl font-semibold text-charcoal animate-fade-up">
        BKP Homes
      </h1>
      <p className="eyebrow mt-3 animate-fade-up" style={{ animationDelay: '0.25s' }}>
        Homes &amp; Furniture
      </p>
      <div className="absolute bottom-14 w-24 h-[3px] bg-stone-300 overflow-hidden rounded-full">
        <div className="h-full w-full bg-charcoal origin-left animate-[splash-load_1.4s_ease-out_forwards]" />
      </div>
    </div>
  );
}
