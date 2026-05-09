import Link from 'next/link';
import { Plus } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import type { Category } from '@/lib/types';
import CategoryRowActions from './CategoryRowActions';

export const dynamic = 'force-dynamic';

export default async function AdminCategoriesPage() {
  const supabase = createClient();
  const { data } = await supabase
    .from('categories')
    .select('*')
    .order('display_order');

  const categories = (data as Category[]) || [];

  // Get product counts per category
  const counts: Record<string, number> = {};
  await Promise.all(
    categories.map(async (cat) => {
      const { count } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true })
        .eq('category_id', cat.id);
      counts[cat.id] = count || 0;
    })
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
        <div>
          <p className="section-eyebrow mb-3">Manage</p>
          <h1 className="font-serif text-4xl md:text-5xl text-gold-gradient">Categories</h1>
          <p className="mt-3 text-silver-400">
            {categories.length} {categories.length === 1 ? 'category' : 'categories'}
          </p>
        </div>
        <Link href="/admin/categories/new" className="btn-gold">
          <Plus size={16} /> Add Category
        </Link>
      </div>

      {categories.length === 0 ? (
        <div className="luxe-card p-16 text-center">
          <p className="font-serif text-2xl text-gold-gradient mb-3">No categories yet</p>
          <p className="text-silver-400 text-sm mb-6">
            Create categories to organize your collection.
          </p>
          <Link href="/admin/categories/new" className="btn-gold">
            <Plus size={16} /> Add First Category
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <div key={cat.id} className="luxe-card overflow-hidden">
              <div className="aspect-video bg-ink-700 relative overflow-hidden">
                {cat.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={cat.image_url} alt={cat.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-gold-900/30 to-ink-800 flex items-center justify-center">
                    <span className="font-serif text-3xl text-gold-500/30">{cat.name.charAt(0)}</span>
                  </div>
                )}
                <div className="absolute top-3 right-3 bg-ink-900/90 border border-gold-500/30 px-3 py-1 text-[10px] uppercase tracking-widest text-gold-400">
                  {counts[cat.id] || 0} {counts[cat.id] === 1 ? 'product' : 'products'}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-serif text-lg text-white">{cat.name}</h3>
                  <span
                    className={`text-[10px] uppercase tracking-widest px-2 py-1 shrink-0 ${
                      cat.is_active
                        ? 'text-green-400 border border-green-500/30'
                        : 'text-silver-500 border border-silver-500/30'
                    }`}
                  >
                    {cat.is_active ? 'Active' : 'Hidden'}
                  </span>
                </div>
                <p className="text-xs text-silver-500 mb-2">/{cat.slug}</p>
                {cat.description && (
                  <p className="text-sm text-silver-400 line-clamp-2 mb-4">
                    {cat.description}
                  </p>
                )}
                <div className="flex justify-end pt-3 border-t border-gold-500/10">
                  <CategoryRowActions categoryId={cat.id} categoryName={cat.name} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
