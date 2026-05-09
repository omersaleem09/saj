'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import type { Product } from '@/lib/types';
import { buildWhatsAppLink, cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  // Build WhatsApp link without site URL to avoid SSR/hydration mismatch.
  // The message still includes product image URL & full details.
  const whatsappLink = buildWhatsAppLink(product);

  return (
    <div
      className="luxe-card group flex flex-col animate-fade-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Image */}
      <Link href={`/products/${product.id}`} className="relative block aspect-square overflow-hidden zoom-hover bg-ink-700">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-ink-700 to-ink-800">
            <span className="font-serif text-6xl text-gold-500/30">
              {product.metal_type === 'silver' ? 'Ag' : 'Au'}
            </span>
          </div>
        )}

        {/* Featured badge */}
        {product.is_featured && (
          <div className="absolute top-4 left-4 bg-gold-gradient text-ink-900 text-[10px] uppercase tracking-widest px-3 py-1.5 font-medium">
            Featured
          </div>
        )}

        {/* Stock status */}
        {product.stock_status === 'out_of_stock' && (
          <div className="absolute top-4 right-4 bg-ink-900/90 border border-red-500/40 text-red-400 text-[10px] uppercase tracking-widest px-3 py-1.5">
            Sold Out
          </div>
        )}
        {product.stock_status === 'made_to_order' && (
          <div className="absolute top-4 right-4 bg-ink-900/90 border border-gold-500/40 text-gold-400 text-[10px] uppercase tracking-widest px-3 py-1.5">
            Made to Order
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </Link>

      {/* Info */}
      <div className="p-5 flex-1 flex flex-col">
        {product.category?.name && (
          <p className="text-[10px] uppercase tracking-[0.25em] text-gold-500 mb-2">
            {product.category.name}
          </p>
        )}

        <Link href={`/products/${product.id}`}>
          <h3 className="font-serif text-xl text-white group-hover:text-gold-400 transition-colors line-clamp-2 leading-tight">
            {product.name}
          </h3>
        </Link>

        <div className="mt-3 flex items-center gap-3 text-xs text-silver-400">
          {product.purity && (
            <span className="flex items-center gap-1.5">
              <span className={cn(
                'w-1.5 h-1.5 rounded-full',
                product.metal_type === 'gold' ? 'bg-gold-500' : 'bg-silver-300'
              )} />
              {product.purity}
            </span>
          )}
          {product.weight_grams && (
            <span className="flex items-center gap-1.5 before:content-['•'] before:text-gold-500/40">
              <span>{product.weight_grams}g</span>
            </span>
          )}
        </div>

        {product.description && (
          <p className="mt-3 text-sm text-silver-400 line-clamp-2 flex-1">
            {product.description}
          </p>
        )}
      </div>

      {/* RATES button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp"
      >
        <MessageCircle size={14} />
        <span>Get Rates</span>
      </a>
    </div>
  );
}
