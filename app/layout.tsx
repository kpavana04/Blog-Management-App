import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'GameZone Blog — Gaming Articles & Reviews',
  description: 'A premium gaming blog featuring reviews, indie spotlights, opinion pieces, and deep dives into gaming culture.',
  icons: {
    icon: '/favicon.ico',
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased relative overflow-x-hidden min-h-screen">
        {/* Cosmic star field background */}
        <div className="cosmic-bg fixed inset-0 z-[-1]"></div>

        {/* All pages flow through here */}
        {children}
      </body>
    </html>
  );
}