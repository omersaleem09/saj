'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin, Phone, Mail, MessageCircle, Instagram, Facebook } from 'lucide-react';
import { buildGeneralWhatsAppLink } from '@/lib/utils';

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;

  const businessName =
    process.env.NEXT_PUBLIC_BUSINESS_NAME || 'Aurum & Argentum';
  const tagline =
    process.env.NEXT_PUBLIC_BUSINESS_TAGLINE ||
    'Timeless Elegance in Gold & Silver';
  const email =
    process.env.NEXT_PUBLIC_BUSINESS_EMAIL || 'info@aurumandargentum.com';
  const address =
    process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || 'Karachi, Pakistan';
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '92335305348';

  return (
    <footer className="relative bg-ink-900 border-t border-gold-500/20 mt-24">
      {/* Top gold line */}
      <div className="h-px bg-gold-shimmer animate-shimmer" />

      <div className="container-luxe py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <h3 className="font-serif text-3xl text-gold-gradient mb-3">
            {businessName}
          </h3>
          <p className="text-silver-400 text-sm leading-relaxed">{tagline}</p>
          <div className="mt-6 flex gap-3">
            <a
              href="#"
              className="w-10 h-10 border border-gold-500/30 flex items-center justify-center text-gold-500 hover:bg-gold-500 hover:text-ink-900 transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
            <a
              href="#"
              className="w-10 h-10 border border-gold-500/30 flex items-center justify-center text-gold-500 hover:bg-gold-500 hover:text-ink-900 transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={16} />
            </a>
            <a
              href={buildGeneralWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-gold-500/30 flex items-center justify-center text-gold-500 hover:bg-gold-500 hover:text-ink-900 transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle size={16} />
            </a>
          </div>
        </div>

        {/* Explore */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-gold-500 mb-5">
            Explore
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/" className="text-silver-300 hover:text-gold-400 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/products" className="text-silver-300 hover:text-gold-400 transition-colors">
                Collection
              </Link>
            </li>
            <li>
              <Link href="/categories" className="text-silver-300 hover:text-gold-400 transition-colors">
                Categories
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-silver-300 hover:text-gold-400 transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-silver-300 hover:text-gold-400 transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-gold-500 mb-5">
            Contact
          </h4>
          <ul className="space-y-3 text-sm text-silver-300">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="text-gold-500 mt-0.5 shrink-0" />
              <span>{address}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone size={16} className="text-gold-500 mt-0.5 shrink-0" />
              <a href={`tel:+${phone}`} className="hover:text-gold-400 transition-colors">
                +{phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={16} className="text-gold-500 mt-0.5 shrink-0" />
              <a href={`mailto:${email}`} className="hover:text-gold-400 transition-colors break-all">
                {email}
              </a>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-gold-500 mb-5">
            Visit Us
          </h4>
          <ul className="space-y-2 text-sm text-silver-300">
            <li className="flex justify-between">
              <span>Mon — Fri</span>
              <span className="text-gold-400">10:00 — 20:00</span>
            </li>
            <li className="flex justify-between">
              <span>Saturday</span>
              <span className="text-gold-400">10:00 — 22:00</span>
            </li>
            <li className="flex justify-between">
              <span>Sunday</span>
              <span className="text-gold-400">Closed</span>
            </li>
          </ul>
          <a
            href={buildGeneralWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-gold mt-6 w-full text-xs"
          >
            <MessageCircle size={14} />
            Chat with us
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gold-500/10">
        <div className="container-luxe py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-silver-500">
          <p>© {new Date().getFullYear()} {businessName}. All rights reserved.</p>
          <p className="uppercase tracking-[0.2em]">Crafted with elegance</p>
        </div>
      </div>
    </footer>
  );
}
