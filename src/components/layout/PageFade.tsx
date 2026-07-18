import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface PageFadeProps {
  children: React.ReactNode;
}

export function PageFade({ children }: PageFadeProps) {
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-ivory animate-fade-in">
        <div className="relative w-20 h-20">
          <div className="absolute -inset-2 rounded-full border-2 border-stone-300 border-t-charcoal animate-spin" />
          <img
            src="/bkplogo.jpg"
            alt="BKP Homes loading"
            className="w-20 h-20 rounded-full object-cover shadow-elegant animate-logo-pulse"
          />
        </div>
        <p className="eyebrow mt-6 animate-fade-in">BKP Homes</p>
      </div>
    );
  }

  return (
    <div key={location.pathname} className="min-h-full animate-page-enter">
      {children}
    </div>
  );
}
