'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Collection' },
  { href: '/categories', label: 'Categories' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Don't show public navbar on admin pages
  if (pathname.startsWith('/admin')) return null;

  const businessName =
    process.env.NEXT_PUBLIC_BUSINESS_NAME || 'Aurum & Argentum';

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-ink-900/95 backdrop-blur-lg border-b border-gold-500/20 py-3'
          : 'bg-transparent py-5'
      )}
    >
      <div className="container-luxe flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="w-10 h-10 border border-gold-500 rotate-45 flex items-center justify-center transition-transform group-hover:rotate-[225deg] duration-700">
            <span className="-rotate-45 group-hover:-rotate-[225deg] duration-700 font-serif text-gold-500 text-xl">
              A
            </span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-serif text-xl md:text-2xl text-gold-gradient">
              {businessName}
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-silver-400 hidden sm:block">
              Fine Gold & Silver
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative text-sm uppercase tracking-[0.2em] transition-colors',
                  'after:absolute after:left-0 after:-bottom-1 after:h-px after:bg-gold-500',
                  'after:transition-all after:duration-300',
                  active
                    ? 'text-gold-500 after:w-full'
                    : 'text-silver-200 hover:text-gold-400 after:w-0 hover:after:w-full'
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-gold-500 p-2"
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-ink-900 border-t border-gold-500/20 animate-fade-in">
          <nav className="container-luxe py-6 flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.2em] text-silver-200 hover:text-gold-400 transition-colors py-2 border-b border-gold-500/10"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
