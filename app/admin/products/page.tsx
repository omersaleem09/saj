import Link from 'next/link';
import { Plus, Edit, Search } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import type { Product } from '@/lib/types';
import ProductRowActions from './ProductRowActions';

export const dynamic = 'force-dynamic';

export default async function AdminProductsPage() {
  const supabase = createClient();
  const { data } = await supabase
    .from('products')
    .select('*, category:categories(*)')
    .order('created_at', { ascending: false });

  const products = (data as Product[]) || [];

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
        <div>
          <p className="section-eyebrow mb-3">Manage</p>
          <h1 className="font-serif text-4xl md:text-5xl text-gold-gradient">Products</h1>
          <p className="mt-3 text-silver-400">
            {products.length} {products.length === 1 ? 'product' : 'products'} total
          </p>
        </div>
        <Link href="/admin/products/new" className="btn-gold">
          <Plus size={16} /> Add Product
        </Link>
      </div>

      {/* Table */}
      {products.length === 0 ? (
        <div className="luxe-card p-16 text-center">
          <p className="font-serif text-2xl text-gold-gradient mb-3">No products yet</p>
          <p className="text-silver-400 text-sm mb-6">
            Start building your collection by adding your first piece.
          </p>
          <Link href="/admin/products/new" className="btn-gold">
            <Plus size={16} /> Add Your First Product
          </Link>
        </div>
      ) : (
        <div className="luxe-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-ink-700/50 border-b border-gold-500/20">
                <tr className="text-left">
                  <th className="px-5 py-4 text-xs uppercase tracking-widest text-gold-500 font-medium">Product</th>
                  <th className="px-5 py-4 text-xs uppercase tracking-widest text-gold-500 font-medium hidden md:table-cell">Category</th>
                  <th className="px-5 py-4 text-xs uppercase tracking-widest text-gold-500 font-medium hidden lg:table-cell">Metal</th>
                  <th className="px-5 py-4 text-xs uppercase tracking-widest text-gold-500 font-medium hidden lg:table-cell">Weight</th>
                  <th className="px-5 py-4 text-xs uppercase tracking-widest text-gold-500 font-medium">Status</th>
                  <th className="px-5 py-4 text-xs uppercase tracking-widest text-gold-500 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold-500/10">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-ink-700/40 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-ink-700 border border-gold-500/20 overflow-hidden shrink-0">
                          {p.image_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={p.image_url} alt={p.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gold-500/30 font-serif text-xs">
                              {p.metal_type === 'silver' ? 'Ag' : 'Au'}
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-white truncate max-w-xs">{p.name}</p>
                          {p.is_featured && (
                            <span className="text-[10px] uppercase tracking-widest text-gold-400">★ Featured</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell text-silver-300">
                      {p.category?.name || '—'}
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell text-silver-300 capitalize">
                      {p.metal_type}
                      {p.purity && <span className="text-xs text-silver-500"> · {p.purity}</span>}
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell text-silver-300">
                      {p.weight_grams ? `${p.weight_grams}g` : '—'}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`text-[10px] uppercase tracking-widest px-2 py-1 ${
                          p.is_active
                            ? 'text-green-400 border border-green-500/30'
                            : 'text-silver-500 border border-silver-500/30'
                        }`}
                      >
                        {p.is_active ? 'Active' : 'Hidden'}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <ProductRowActions productId={p.id} productName={p.name} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
