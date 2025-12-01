'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Camera, History, User } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: '/', icon: Home, label: 'Início' },
    { href: '/scan', icon: Camera, label: 'Escanear' },
    { href: '/history', icon: History, label: 'Histórico' },
    { href: '/profile', icon: User, label: 'Perfil' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#0D0D0D] border-t border-[#00FF7F]/20 z-50 md:top-0 md:bottom-auto md:border-t-0 md:border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-around md:justify-center md:gap-8 py-3 md:py-4">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex flex-col md:flex-row items-center gap-1 md:gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                  isActive
                    ? 'text-[#00FF7F] bg-[#00FF7F]/10'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-5 h-5 md:w-6 md:h-6 ${isActive ? 'drop-shadow-[0_0_8px_rgba(0,255,127,0.6)]' : ''}`} />
                <span className="text-xs md:text-sm font-inter">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
