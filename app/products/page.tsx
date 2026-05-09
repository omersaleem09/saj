import { createClient } from '@/lib/supabase/server';
import ProductCard from '@/components/ProductCard';
import SectionHeading from '@/components/SectionHeading';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { Product, Category } from '@/lib/types';

export const revalidate = 60;

interface PageProps {
  searchParams: { category?: string; metal?: string; q?: string };
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const supabase = createClient();

  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('display_order');

  let query = supabase
    .from('products')
    .select('*, category:categories(*)')
    .eq('is_active', true)
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false });

  // Filter by category slug
  if (searchParams.category) {
    const cat = (categories as Category[] | null)?.find(
      (c) => c.slug === searchParams.category
    );
    if (cat) query = query.eq('category_id', cat.id);
  }

  if (searchParams.metal) {
    query = query.eq('metal_type', searchParams.metal);
  }

  if (searchParams.q) {
    query = query.ilike('name', `%${searchParams.q}%`);
  }

  const { data: products } = await query;
  const productList = (products as Product[]) || [];
  const categoryList = (categories as Category[]) || [];

  const activeCategory = searchParams.category;
  const activeMetal = searchParams.metal;

  return (
    <div className="pt-32 pb-24 min-h-screen">
      {/* Header */}
      <section className="container-luxe">
        <SectionHeading
          eyebrow="Our Collection"
          title="The Catalogue"
          description="Browse our complete range of gold and silver pieces — from delicate everyday jewelry to investment-grade bullion."
        />
      </section>

      {/* Filters */}
      <section className="container-luxe">
        <div className="border-y border-gold-500/20 py-6 mb-12">
          {/* Metal filter */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs uppercase tracking-[0.2em] text-gold-500 mr-2">Metal:</span>
            <Link
              href={`/products${activeCategory ? `?category=${activeCategory}` : ''}`}
              className={cn(
                'text-xs uppercase tracking-widest px-4 py-2 border transition-colors',
                !activeMetal
                  ? 'bg-gold-500 text-ink-900 border-gold-500'
                  : 'border-gold-500/30 text-silver-300 hover:border-gold-500'
              )}
            >
              All
            </Link>
            {[
              { value: 'gold', label: 'Gold' },
              { value: 'silver', label: 'Silver' },
              { value: 'mixed', label: 'Mixed' },
            ].map((m) => {
              const params = new URLSearchParams();
              if (activeCategory) params.set('category', activeCategory);
              params.set('metal', m.value);
              return (
                <Link
                  key={m.value}
                  href={`/products?${params.toString()}`}
                  className={cn(
                    'text-xs uppercase tracking-widest px-4 py-2 border transition-colors',
                    activeMetal === m.value
                      ? 'bg-gold-500 text-ink-900 border-gold-500'
                      : 'border-gold-500/30 text-silver-300 hover:border-gold-500'
                  )}
                >
                  {m.label}
                </Link>
              );
            })}
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs uppercase tracking-[0.2em] text-gold-500 mr-2">Category:</span>
            <Link
              href={`/products${activeMetal ? `?metal=${activeMetal}` : ''}`}
              className={cn(
                'text-xs uppercase tracking-widest px-4 py-2 border transition-colors',
                !activeCategory
                  ? 'bg-gold-500 text-ink-900 border-gold-500'
                  : 'border-gold-500/30 text-silver-300 hover:border-gold-500'
              )}
            >
              All
            </Link>
            {categoryList.map((cat) => {
              const params = new URLSearchParams();
              params.set('category', cat.slug);
              if (activeMetal) params.set('metal', activeMetal);
              return (
                <Link
                  key={cat.id}
                  href={`/products?${params.toString()}`}
                  className={cn(
                    'text-xs uppercase tracking-widest px-4 py-2 border transition-colors',
                    activeCategory === cat.slug
                      ? 'bg-gold-500 text-ink-900 border-gold-500'
                      : 'border-gold-500/30 text-silver-300 hover:border-gold-500'
                  )}
                >
                  {cat.name}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Result count */}
        <p className="text-sm text-silver-400 mb-8">
          Showing <span className="text-gold-400">{productList.length}</span>{' '}
          {productList.length === 1 ? 'piece' : 'pieces'}
        </p>

        {/* Grid */}
        {productList.length === 0 ? (
          <div className="text-center py-24 border border-gold-500/20">
            <p className="font-serif text-2xl text-gold-gradient mb-3">No pieces found</p>
            <p className="text-silver-400 text-sm">
              Try adjusting your filters or browse our full collection.
            </p>
            <Link href="/products" className="btn-outline-gold mt-6">
              Reset Filters
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {productList.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
