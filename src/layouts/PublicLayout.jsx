import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { ScrollProgressBar, PageTransition } from '../components/ui/MotionPrimitives';
import { FloatingActions } from '../components/ui/FloatingActions';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

export function PublicLayout() {
  const { pathname } = useLocation();
  useSmoothScroll(true);

  const hasDarkHero = [
    '/',
    '/about',
    '/owner',
    '/services',
    '/projects',
    '/team',
    '/gallery',
    '/contact',
  ].includes(pathname);

  useEffect(() => {
    if (window.__tawakkalLenis) {
      window.__tawakkalLenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F1EB] text-[#101E2B]">
      <ScrollProgressBar />
      <Navbar />
      <main className={`flex-1 ${hasDarkHero ? '' : 'pt-28'}`}>
        <PageTransition key={pathname}>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
