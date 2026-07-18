import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AppHeader } from './AppHeader';
import { BottomTabBar } from './BottomTabBar';
import { SplashScreen } from './SplashScreen';
import { PageFade } from './PageFade';

export function AppLayout() {
  const { pathname } = useLocation();
  const scrollRef = useRef<HTMLElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="flex flex-col flex-1 min-h-0 bg-ivory">
      <SplashScreen />
      <AppHeader />
      <main
        ref={scrollRef}
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain no-scrollbar"
      >
        <PageFade>
          <Outlet />
        </PageFade>
      </main>
      <BottomTabBar />
    </div>
  );
}
