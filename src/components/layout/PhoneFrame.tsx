import { ReactNode, useEffect, useState } from 'react';
import { Signal, Wifi, BatteryFull, Sparkles } from 'lucide-react';

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);
  const hours = now.getHours() % 12 || 12;
  const minutes = now.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

function StatusBar() {
  const time = useClock();
  return (
    <div className="relative flex items-center justify-between px-8 pt-3.5 pb-1.5 bg-ivory text-charcoal select-none flex-shrink-0">
      <span className="text-[13px] font-semibold w-12">{time}</span>
      <div className="absolute left-1/2 top-2.5 -translate-x-1/2 w-[110px] h-[26px] bg-black rounded-full" />
      <div className="flex items-center gap-1.5">
        <Signal size={14} strokeWidth={2.5} />
        <Wifi size={14} strokeWidth={2.5} />
        <BatteryFull size={18} strokeWidth={2} />
      </div>
    </div>
  );
}

interface PhoneFrameProps {
  children: ReactNode;
}

export function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div className="md:h-screen md:overflow-hidden md:bg-gradient-to-br md:from-[#1c1815] md:via-charcoal md:to-[#4a4037] md:flex md:items-center md:justify-center md:gap-20 md:px-10">
      {/* Presentation caption — desktop stage only */}
      <aside className="hidden lg:block max-w-sm text-ivory animate-fade-up">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-eyebrow uppercase text-ivory/60 mb-6">
          <Sparkles size={14} /> Mobile App Concept
        </p>
        <img
          src="/bkplogo.jpg"
          alt="BKP Homes Furniture logo"
          className="w-20 h-20 rounded-full object-cover mb-6 shadow-elegant"
        />
        <h1 className="font-display text-5xl font-semibold leading-tight mb-5">
          BKP Homes
        </h1>
        <p className="text-ivory/70 leading-relaxed mb-8">
          A curated furniture shopping experience — browse collections, preview
          pieces in your room, sketch your floor plan, and book an interior
          designer, all from your pocket.
        </p>
        <ul className="space-y-3 text-sm text-ivory/80">
          <li className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-taupe-400" /> Shop &amp; AR room preview
          </li>
          <li className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-taupe-400" /> Interactive room planner
          </li>
          <li className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-taupe-400" /> Designer consultations
          </li>
          <li className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-taupe-400" /> Seamless checkout
          </li>
        </ul>
        <p className="mt-10 text-xs text-ivory/40">
          Interactive prototype — click and drag inside the phone to explore.
        </p>
      </aside>

      {/* Device */}
      <div className="md:relative md:rounded-[3.4rem] md:bg-[#14110f] md:p-[11px] md:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7)] md:ring-1 md:ring-white/15">
        {/* Side buttons */}
        <div className="hidden md:block absolute -left-[2px] top-28 w-[3px] h-8 bg-[#2a2521] rounded-l" />
        <div className="hidden md:block absolute -left-[2px] top-40 w-[3px] h-14 bg-[#2a2521] rounded-l" />
        <div className="hidden md:block absolute -left-[2px] top-[232px] w-[3px] h-14 bg-[#2a2521] rounded-l" />
        <div className="hidden md:block absolute -right-[2px] top-44 w-[3px] h-20 bg-[#2a2521] rounded-r" />

        {/* Screen — transform makes it the containing block for fixed overlays */}
        <div
          id="phone-screen"
          className="relative transform-gpu flex flex-col bg-ivory overflow-hidden h-[100dvh] w-full md:w-[390px] md:h-[min(844px,calc(100vh-3.5rem))] md:rounded-[2.8rem]"
        >
          <div className="hidden md:block flex-shrink-0">
            <StatusBar />
          </div>

          <div className="flex-1 min-h-0 flex flex-col">{children}</div>

          {/* Home indicator */}
          <div className="hidden md:block absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-[5px] rounded-full bg-charcoal/60 z-50 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
