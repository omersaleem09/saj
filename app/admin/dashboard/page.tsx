import Link from 'next/link';
import { Package, Tags, Star, Eye, Plus, ArrowRight } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';

export default async function AdminDashboard() {
  const supabase = createClient();

  const [
    { count: productCount },
    { count: categoryCount },
    { count: featuredCount },
    { data: recentProducts },
  ] = await Promise.all([
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('categories').select('*', { count: 'exact', head: true }),
    supabase
      .from('products')
      .select('*', { count: 'exact', head: true })
      .eq('is_featured', true),
    supabase
      .from('products')
      .select('id, name, image_url, created_at, is_active')
      .order('created_at', { ascending: false })
      .limit(5),
  ]);

  const stats = [
    { label: 'Total Products', value: productCount || 0, icon: Package, href: '/admin/products', color: 'text-gold-500' },
    { label: 'Categories', value: categoryCount || 0, icon: Tags, href: '/admin/categories', color: 'text-gold-500' },
    { label: 'Featured Items', value: featuredCount || 0, icon: Star, href: '/admin/products', color: 'text-gold-400' },
    { label: 'View Site', value: '↗', icon: Eye, href: '/', color: 'text-silver-300' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-10">
        <p className="section-eyebrow mb-3">Welcome Back</p>
        <h1 className="font-serif text-4xl md:text-5xl text-gold-gradient">
          Dashboard
        </h1>
        <p className="mt-3 text-silver-400">
          Here's what's happening in your store today.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
        {stats.map((stat, i) => (
          <Link
            key={i}
            href={stat.href}
            className="group luxe-card p-6 hover:border-gold-500/50 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <stat.icon className={stat.color} size={22} />
              <ArrowRight
                className="text-silver-500 group-hover:text-gold-500 transition-colors"
                size={16}
              />
            </div>
            <p className="font-serif text-3xl md:text-4xl text-white">
              {stat.value}
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-silver-400">
              {stat.label}
            </p>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid lg:grid-cols-3 gap-5 mb-12">
        <Link
          href="/admin/products/new"
          className="luxe-card p-6 flex items-center justify-between group hover:border-gold-500/50"
        >
          <div>
            <p className="font-serif text-xl text-white">Add New Product</p>
            <p className="text-xs text-silver-400 mt-1">Upload a new piece to your collection</p>
          </div>
          <div className="w-12 h-12 border border-gold-500 rotate-45 flex items-center justify-center group-hover:bg-gold-500 transition-colors">
            <Plus className="text-gold-500 group-hover:text-ink-900 -rotate-45" size={20} />
          </div>
        </Link>

        <Link
          href="/admin/categories/new"
          className="luxe-card p-6 flex items-center justify-between group hover:border-gold-500/50"
        >
          <div>
            <p className="font-serif text-xl text-white">Add Category</p>
            <p className="text-xs text-silver-400 mt-1">Organize products into collections</p>
          </div>
          <div className="w-12 h-12 border border-gold-500 rotate-45 flex items-center justify-center group-hover:bg-gold-500 transition-colors">
            <Tags className="text-gold-500 group-hover:text-ink-900 -rotate-45" size={18} />
          </div>
        </Link>

        <Link
          href="/admin/settings"
          className="luxe-card p-6 flex items-center justify-between group hover:border-gold-500/50"
        >
          <div>
            <p className="font-serif text-xl text-white">Update Rates</p>
            <p className="text-xs text-silver-400 mt-1">Set live gold & silver rates</p>
          </div>
          <div className="w-12 h-12 border border-gold-500 rotate-45 flex items-center justify-center group-hover:bg-gold-500 transition-colors">
            <Star className="text-gold-500 group-hover:text-ink-900 -rotate-45" size={18} />
          </div>
        </Link>
      </div>

      {/* Recent products */}
      <div className="luxe-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-2xl text-gold-gradient">Recent Products</h2>
          <Link href="/admin/products" className="text-xs uppercase tracking-widest text-gold-500 hover:text-gold-400">
            View all →
          </Link>
        </div>

        {!recentProducts || recentProducts.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-silver-400 mb-4">No products yet</p>
            <Link href="/admin/products/new" className="btn-outline-gold">
              Add Your First Product
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentProducts.map((p: any) => (
              <Link
                key={p.id}
                href={`/admin/products/${p.id}/edit`}
                className="flex items-center gap-4 p-3 hover:bg-ink-700 transition-colors border border-transparent hover:border-gold-500/30"
              >
                <div className="w-12 h-12 bg-ink-700 border border-gold-500/20 overflow-hidden shrink-0">
                  {p.image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image_url} alt={p.name} className="w-full h-full object-cover" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white truncate">{p.name}</p>
                  <p className="text-xs text-silver-500">
                    {new Date(p.created_at).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={`text-[10px] uppercase tracking-widest px-2 py-1 ${
                    p.is_active ? 'text-green-400 border border-green-500/30' : 'text-silver-500 border border-silver-500/30'
                  }`}
                >
                  {p.is_active ? 'Active' : 'Hidden'}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
