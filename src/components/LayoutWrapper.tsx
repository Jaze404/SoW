'use client';

import { usePathname } from 'next/navigation';
import SimpleHeader from './SimpleHeader';
import Footer from './Footer';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminPage = pathname?.startsWith('/admin');
  const hideHeaderRoutes = new Set(['/','/meow']);
  const shouldShowHeader = !isAdminPage && !hideHeaderRoutes.has(pathname ?? '');
  
  return (
    <>
      {shouldShowHeader && <SimpleHeader />}
      <main className={isAdminPage ? "min-h-screen" : "min-h-screen relative"}>
        {shouldShowHeader && (
          <>
            {/* Modern Duotone Background pattern */}
            <div className="fixed inset-0 -z-10">
              <div className="absolute inset-0 gradient-hero" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.08),transparent_50%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.05),transparent_50%)]" />
            </div>
          </>
        )}
        {children}
      </main>
      {!isAdminPage && <Footer />}
    </>
  );
}


