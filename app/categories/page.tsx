import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import SectionHeading from '@/components/SectionHeading';
import type { Category } from '@/lib/types';

export const revalidate = 60;

export default async function CategoriesPage() {
  const supabase = createClient();
  const { data } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('display_order');

  const categories = (data as Category[]) || [];

  // Get product counts per category
  const counts: Record<string, number> = {};
  await Promise.all(
    categories.map(async (cat) => {
      const { count } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true })
        .eq('category_id', cat.id)
        .eq('is_active', true);
      counts[cat.id] = count || 0;
    })
  );

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <section className="container-luxe">
        <SectionHeading
          eyebrow="Browse by Type"
          title="All Categories"
          description="Each collection tells its own story. Discover the perfect piece, sorted by craft, style, and metal."
        />

        {categories.length === 0 ? (
          <div className="text-center py-24 border border-gold-500/20">
            <p className="text-silver-400">No categories available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, idx) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className="luxe-card group block aspect-[4/5] relative overflow-hidden zoom-hover animate-fade-up"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                {cat.image_url ? (
                  <Image
                    src={cat.image_url}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-gold-900/40 via-ink-800 to-ink-900" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/60 to-transparent" />

                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-xs uppercase tracking-widest text-gold-500 border border-gold-500/40 px-3 py-1">
                      {counts[cat.id] || 0} {counts[cat.id] === 1 ? 'piece' : 'pieces'}
                    </span>
                    <div className="w-8 h-8 border-t border-r border-gold-500/40" />
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl md:text-3xl text-white mb-2 group-hover:text-gold-400 transition-colors">
                      {cat.name}
                    </h3>
                    {cat.description && (
                      <p className="text-sm text-silver-300 line-clamp-2 mb-4">
                        {cat.description}
                      </p>
                    )}
                    <span className="inline-flex items-center gap-2 text-gold-500 text-xs uppercase tracking-[0.2em]">
                      Explore <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
