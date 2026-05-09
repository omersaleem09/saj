import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, MessageCircle, Award, Shield, Gem } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import ProductCard from '@/components/ProductCard';
import { buildWhatsAppLink, cn } from '@/lib/utils';
import type { Product } from '@/lib/types';

export const revalidate = 60;

interface PageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: PageProps) {
  const supabase = createClient();
  const { data } = await supabase
    .from('products')
    .select('name, description')
    .eq('id', params.id)
    .single();
  return {
    title: data?.name || 'Product',
    description: data?.description || '',
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const supabase = createClient();

  const { data: product } = await supabase
    .from('products')
    .select('*, category:categories(*)')
    .eq('id', params.id)
    .eq('is_active', true)
    .single();

  if (!product) notFound();

  const p = product as Product;

  // Related products
  const { data: related } = await supabase
    .from('products')
    .select('*, category:categories(*)')
    .eq('is_active', true)
    .eq('category_id', p.category_id || '')
    .neq('id', p.id)
    .limit(4);

  const allImages = [
    p.image_url,
    ...((p.additional_images as string[]) || []),
  ].filter(Boolean) as string[];

  const whatsappLink = buildWhatsAppLink(p);

  return (
    <div className="pt-32 pb-24">
      {/* Breadcrumb */}
      <div className="container-luxe mb-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm text-silver-400 hover:text-gold-400 transition-colors uppercase tracking-widest"
        >
          <ArrowLeft size={14} /> Back to Collection
        </Link>
      </div>

      <div className="container-luxe grid lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Image gallery */}
        <div>
          <div className="relative aspect-square border border-gold-500/30 overflow-hidden bg-ink-800">
            {allImages.length > 0 ? (
              <Image
                src={allImages[0]}
                alt={p.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-serif text-8xl text-gold-500/20">
                  {p.metal_type === 'silver' ? 'Ag' : 'Au'}
                </span>
              </div>
            )}
            {/* Corner ornaments */}
            <div className="absolute top-3 left-3 w-6 h-6 border-t border-l border-gold-500" />
            <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-gold-500" />
            <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-gold-500" />
            <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-gold-500" />
          </div>

          {/* Thumbnails */}
          {allImages.length > 1 && (
            <div className="grid grid-cols-4 gap-3 mt-4">
              {allImages.map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-square border border-gold-500/20 overflow-hidden hover:border-gold-500 transition-colors cursor-pointer"
                >
                  <Image src={img} alt={`${p.name} ${i + 1}`} fill sizes="200px" className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          {p.category?.name && (
            <Link
              href={`/products?category=${p.category.slug}`}
              className="text-xs uppercase tracking-[0.3em] text-gold-500 hover:text-gold-400"
            >
              {p.category.name}
            </Link>
          )}

          <h1 className="font-serif text-4xl md:text-5xl text-white mt-4 leading-tight">
            {p.name}
          </h1>

          <div className="gold-divider mx-0 mt-6" />

          {/* Specs */}
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-gold-500">Metal</dt>
              <dd className="mt-1 text-white capitalize flex items-center gap-2">
                <span
                  className={cn(
                    'w-2 h-2 rounded-full',
                    p.metal_type === 'gold' ? 'bg-gold-500' : 'bg-silver-300'
                  )}
                />
                {p.metal_type}
              </dd>
            </div>
            {p.purity && (
              <div>
                <dt className="text-[10px] uppercase tracking-[0.3em] text-gold-500">Purity</dt>
                <dd className="mt-1 text-white">{p.purity}</dd>
              </div>
            )}
            {p.weight_grams && (
              <div>
                <dt className="text-[10px] uppercase tracking-[0.3em] text-gold-500">Weight</dt>
                <dd className="mt-1 text-white">{p.weight_grams} grams</dd>
              </div>
            )}
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-gold-500">Availability</dt>
              <dd
                className={cn(
                  'mt-1 capitalize',
                  p.stock_status === 'in_stock' ? 'text-green-400' : 'text-gold-400'
                )}
              >
                {p.stock_status.replace('_', ' ')}
              </dd>
            </div>
          </dl>

          {/* Description */}
          {p.description && (
            <div className="mt-10">
              <h3 className="text-xs uppercase tracking-[0.3em] text-gold-500 mb-3">Description</h3>
              <p className="text-silver-300 leading-relaxed whitespace-pre-line">
                {p.description}
              </p>
            </div>
          )}

          {/* CTA */}
          <div className="mt-10 space-y-4">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-gold w-full">
              <MessageCircle size={18} />
              Get Live Rate on WhatsApp
            </a>
            <p className="text-xs text-silver-500 text-center">
              Click to receive current pricing and availability directly via WhatsApp.
            </p>
          </div>

          {/* Trust badges */}
          <div className="mt-10 grid grid-cols-3 gap-3 pt-8 border-t border-gold-500/20">
            {[
              { icon: Award, label: 'Hallmark Certified' },
              { icon: Shield, label: 'Authenticity Guaranteed' },
              { icon: Gem, label: 'Master Crafted' },
            ].map((b, i) => (
              <div key={i} className="text-center">
                <b.icon className="text-gold-500 mx-auto mb-2" size={20} />
                <p className="text-[10px] uppercase tracking-wider text-silver-400">{b.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related */}
      {related && related.length > 0 && (
        <section className="container-luxe mt-24 pt-16 border-t border-gold-500/20">
          <h2 className="font-serif text-3xl md:text-4xl text-gold-gradient text-center mb-12">
            You May Also Love
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(related as Product[]).map((rp, idx) => (
              <ProductCard key={rp.id} product={rp} index={idx} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
