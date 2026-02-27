'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? 'glass border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-3 items-center">
        {/* Top left: All & New Post only */}
        <div className="flex items-center gap-4 justify-start">
          <Link
            href="/"
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${pathname === '/'
                ? 'bg-black text-white shadow-lg'
                : 'text-white hover:text-black hover:bg-gray-900'
              } hover:-translate-y-1 duration-200`}
          >
            Home
          </Link>
          <Link
            href="/create"
            className="flex items-center gap-2 bg-black hover:bg-gray-900 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-gray-500/25 hover:shadow-gray-400/40 hover:scale-105"
          >
            New Post
          </Link>
        </div>
        {/* Center: GameZone creative logo */}
        <div className="flex justify-center">
          <Link href="/" className="flex items-center gap-3 group">
            <span className="text-3xl font-extrabold tracking-tight text-white group-hover:text-gray-300 transition-colors">
              <span
                className="bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text text-transparent"
                style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
              >GAME</span><span className="text-white">ZONE</span>
            </span>
          </Link>
        </div>
        {/* Right: Empty for now */}
        <div></div>
      </div>
    </nav>
  );
}