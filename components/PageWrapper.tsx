'use client';

import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Header from './Header';
import Footer from './Footer';

export default function PageWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isContactPage = pathname === '/contact';

  return (
    <div className="flex flex-col min-h-screen relative">
      <Header />
      <main className="flex-1 relative z-10">
      {!isContactPage && (
        <div className="fixed inset-0 pointer-events-none z-1 opacity-15">
          <Image
            src="/HIER_BACKGROUND_SYMBOL.png"
            alt="Background Symbol"
            fill
            className="object-contain object-center"
            priority
          />
        </div>
      )}
        {children}
      </main>
      <Footer />
    </div>
  );
}
