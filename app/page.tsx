import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Award, Gem, Shield, Sparkles } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import ProductCard from '@/components/ProductCard';
import SectionHeading from '@/components/SectionHeading';
import { buildGeneralWhatsAppLink } from '@/lib/utils';
import type { Product, Category } from '@/lib/types';

export const revalidate = 60;

export default async function HomePage() {
  const supabase = createClient();

  const [{ data: featured }, { data: categories }, { data: settings }] =
    await Promise.all([
      supabase
        .from('products')
        .select('*, category:categories(*)')
        .eq('is_active', true)
        .eq('is_featured', true)
        .order('created_at', { ascending: false })
        .limit(8),
      supabase
        .from('categories')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true })
        .limit(6),
      supabase.from('site_settings').select('*'),
    ]);

  const featuredProducts = (featured as Product[]) || [];
  const categoryList = (categories as Category[]) || [];
  const settingsMap = (settings || []).reduce<Record<string, string>>(
    (acc, s) => ({ ...acc, [s.key]: s.value || '' }),
    {}
  );

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900" />
          {/* Decorative gold elements */}
          <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-10 w-[400px] h-[400px] bg-gold-600/10 rounded-full blur-3xl" />
          {/* Pattern */}
          <svg
            className="absolute inset-0 w-full h-full opacity-[0.03]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#D4AF37" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="container-luxe relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <p className="section-eyebrow mb-6">
              ★ Est. Heritage Collection ★
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-tight">
              <span className="block text-white">Where</span>
              <span className="block text-gold-gradient">Gold Meets</span>
              <span className="block text-white italic font-display font-light">eternity</span>
            </h1>
            <p className="mt-8 text-lg text-silver-300 max-w-xl leading-relaxed">
              Each piece in our collection is a testament to centuries of
              craftsmanship — pure gold and sterling silver, sculpted into
              heirlooms that transcend time.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/products" className="btn-gold">
                Explore Collection <ArrowRight size={16} />
              </Link>
              <a
                href={buildGeneralWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold"
              >
                Get Live Rates
              </a>
            </div>

            {/* Live rates strip */}
            {(settingsMap.gold_rate_24k || settingsMap.silver_rate) && (
              <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-2xl">
                {settingsMap.gold_rate_24k && Number(settingsMap.gold_rate_24k) > 0 && (
                  <div className="border border-gold-500/30 px-4 py-3 bg-ink-800/40 backdrop-blur-sm">
                    <p className="text-[10px] uppercase tracking-widest text-gold-500">Gold 24K</p>
                    <p className="font-serif text-xl text-white mt-1">
                      {settingsMap.rate_currency || 'PKR'}{' '}
                      {Number(settingsMap.gold_rate_24k).toLocaleString()}
                    </p>
                  </div>
                )}
                {settingsMap.gold_rate_22k && Number(settingsMap.gold_rate_22k) > 0 && (
                  <div className="border border-gold-500/30 px-4 py-3 bg-ink-800/40 backdrop-blur-sm">
                    <p className="text-[10px] uppercase tracking-widest text-gold-500">Gold 22K</p>
                    <p className="font-serif text-xl text-white mt-1">
                      {settingsMap.rate_currency || 'PKR'}{' '}
                      {Number(settingsMap.gold_rate_22k).toLocaleString()}
                    </p>
                  </div>
                )}
                {settingsMap.silver_rate && Number(settingsMap.silver_rate) > 0 && (
                  <div className="border border-silver-300/30 px-4 py-3 bg-ink-800/40 backdrop-blur-sm">
                    <p className="text-[10px] uppercase tracking-widest text-silver-300">Silver</p>
                    <p className="font-serif text-xl text-white mt-1">
                      {settingsMap.rate_currency || 'PKR'}{' '}
                      {Number(settingsMap.silver_rate).toLocaleString()}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right visual */}
          <div className="hidden lg:block animate-scale-in">
            <div className="relative aspect-[4/5] max-w-md ml-auto">
              <div className="absolute inset-0 border border-gold-500/30" />
              <div className="absolute inset-4 border border-gold-500/20" />
              <div className="absolute inset-8 bg-gradient-to-br from-ink-700 to-ink-900 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&q=80"
                  alt="Luxury gold jewelry"
                  fill
                  sizes="500px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 to-transparent" />
              </div>
              {/* Corner ornaments */}
              <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-gold-500" />
              <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-gold-500" />
              <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-gold-500" />
              <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-gold-500" />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 animate-fade-in">
          <span className="text-[10px] uppercase tracking-[0.3em] text-gold-500">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gold-500 to-transparent" />
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 bg-ink-800/50 border-y border-gold-500/10">
        <div className="container-luxe grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Award, title: 'Hallmark Certified', desc: 'Every piece authenticated' },
            { icon: Gem, title: 'Pure Craftsmanship', desc: 'Hand-finished perfection' },
            { icon: Shield, title: 'Lifetime Warranty', desc: 'Built to last generations' },
            { icon: Sparkles, title: 'Live Market Rates', desc: 'Transparent pricing' },
          ].map((f, i) => (
            <div
              key={i}
              className="text-center animate-fade-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="inline-flex w-14 h-14 items-center justify-center border border-gold-500/30 mb-4">
                <f.icon className="text-gold-500" size={22} />
              </div>
              <h3 className="font-serif text-lg text-white mb-1">{f.title}</h3>
              <p className="text-xs text-silver-400 uppercase tracking-wider">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      {categoryList.length > 0 && (
        <section className="py-24">
          <div className="container-luxe">
            <SectionHeading
              eyebrow="Curated Collections"
              title="Explore Categories"
              description="From everyday elegance to investment-grade bullion, find your perfect piece across our distinguished categories."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoryList.map((cat, idx) => (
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
                    <div className="absolute inset-0 bg-gradient-to-br from-gold-900/30 to-ink-900" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/60 to-transparent" />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <h3 className="font-serif text-2xl md:text-3xl text-white mb-2 group-hover:text-gold-400 transition-colors">
                      {cat.name}
                    </h3>
                    {cat.description && (
                      <p className="text-sm text-silver-300 line-clamp-2 mb-3">{cat.description}</p>
                    )}
                    <span className="inline-flex items-center gap-2 text-gold-500 text-xs uppercase tracking-[0.2em]">
                      Discover <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                  {/* Corner ornaments */}
                  <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-gold-500/40" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FEATURED PRODUCTS */}
      {featuredProducts.length > 0 && (
        <section className="py-24 bg-ink-800/30 border-y border-gold-500/10">
          <div className="container-luxe">
            <SectionHeading
              eyebrow="Signature Pieces"
              title="Featured Collection"
              description="Handpicked masterpieces representing the pinnacle of our craftsmanship."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((p, idx) => (
                <ProductCard key={p.id} product={p} index={idx} />
              ))}
            </div>

            <div className="mt-14 text-center">
              <Link href="/products" className="btn-outline-gold">
                View Full Collection <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* HERITAGE / ABOUT TEASER */}
      <section className="py-24">
        <div className="container-luxe grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square">
            <div className="absolute inset-0 border border-gold-500/30" />
            <div className="absolute inset-6 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1535632066274-36f8b4dc1f87?w=900&q=80"
                alt="Craftsmanship"
                fill
                sizes="600px"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gold-gradient p-6 max-w-[200px] hidden md:block">
              <p className="font-serif text-4xl text-ink-900">25+</p>
              <p className="text-xs uppercase tracking-widest text-ink-900 mt-1">
                Years of Heritage
              </p>
            </div>
          </div>

          <div>
            <p className="section-eyebrow mb-4">Our Legacy</p>
            <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight">
              <span className="text-gold-gradient">A Tradition</span> of
              <br />
              <span className="italic font-display font-light">Excellence</span>
            </h2>
            <div className="gold-divider mx-0 mt-6" />
            <p className="mt-6 text-silver-300 leading-relaxed">
              For over two decades, we have been dedicated to the art of fine
              jewelry. Every piece is meticulously crafted by master artisans
              who pour generations of expertise into every gram of gold and
              silver.
            </p>
            <p className="mt-4 text-silver-400 leading-relaxed">
              From traditional bridal sets to contemporary investment pieces,
              our collection celebrates timeless beauty backed by unwavering
              authenticity.
            </p>
            <Link href="/about" className="btn-outline-gold mt-8">
              Our Story <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold-900/20 via-ink-900 to-ink-900" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-500 rounded-full blur-3xl" />
        </div>
        <div className="container-luxe relative text-center max-w-3xl">
          <Sparkles className="text-gold-500 mx-auto mb-6" size={32} />
          <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight">
            Ready to Find Your <span className="text-gold-gradient italic">Piece?</span>
          </h2>
          <p className="mt-6 text-silver-300 text-lg">
            Get instant rates and personalized assistance directly on WhatsApp.
            Our experts are ready to help you choose your perfect investment or heirloom.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href={buildGeneralWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn-gold">
              Chat on WhatsApp
            </a>
            <Link href="/products" className="btn-outline-gold">
              Browse Collection
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
