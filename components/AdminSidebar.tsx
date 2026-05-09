'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  Tags,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/categories', label: 'Categories', icon: Tags },
  { href: '/admin/settings', label: 'Settings & Rates', icon: Settings },
];

export default function AdminSidebar({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [open, setOpen] = useState(false);

  // Don't render sidebar on login page
  if (pathname === '/admin/login') return null;

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success('Signed out');
    router.push('/admin/login');
    router.refresh();
  };

  const businessName =
    process.env.NEXT_PUBLIC_BUSINESS_NAME || 'Aurum & Argentum';

  return (
    <>
      {/* Mobile menu toggle */}
      <button
        className="fixed top-4 left-4 z-50 lg:hidden bg-ink-800 border border-gold-500/30 p-3 text-gold-500"
        onClick={() => setOpen(!open)}
        aria-label="Menu"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 z-40 w-64 h-screen bg-ink-800 border-r border-gold-500/20',
          'flex flex-col transition-transform duration-300',
          'lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Brand */}
        <div className="p-6 border-b border-gold-500/20">
          <Link href="/admin/dashboard" className="block">
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold-500">
              Admin Portal
            </p>
            <p className="font-serif text-xl text-gold-gradient mt-1 truncate">
              {businessName}
            </p>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 text-sm transition-all',
                  active
                    ? 'bg-gold-500/10 text-gold-400 border-l-2 border-gold-500'
                    : 'text-silver-300 hover:text-gold-400 hover:bg-ink-700 border-l-2 border-transparent'
                )}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gold-500/20 space-y-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-4 py-2.5 text-xs text-silver-400 hover:text-gold-400 transition-colors uppercase tracking-widest"
          >
            <ExternalLink size={14} />
            View Site
          </Link>

          <div className="px-4 py-2 text-[10px] text-silver-500 truncate">
            {userEmail}
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors uppercase tracking-widest"
          >
            <LogOut size={14} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}
