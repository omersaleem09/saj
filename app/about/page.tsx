import Image from 'next/image';
import Link from 'next/link';
import { Award, Crown, Gem, Heart, Shield, Sparkles } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { buildGeneralWhatsAppLink } from '@/lib/utils';

export const metadata = {
  title: 'About Us',
  description: 'Discover our heritage of craftsmanship in gold and silver.',
};

export default function AboutPage() {
  const businessName =
    process.env.NEXT_PUBLIC_BUSINESS_NAME || 'Aurum & Argentum';

  return (
    <div className="pt-32 pb-24">
      {/* Hero */}
      <section className="container-luxe text-center max-w-4xl mx-auto mb-24">
        <p className="section-eyebrow mb-6">Our Story</p>
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-gold-gradient leading-tight">
          A Heritage Forged in Gold
        </h1>
        <div className="gold-divider mt-8" />
        <p className="mt-8 text-lg text-silver-300 leading-relaxed">
          For over two decades, {businessName} has been the trusted name for
          discerning collectors and families seeking timeless pieces of gold
          and silver. We bridge the artistry of traditional craftsmanship with
          the precision of modern excellence.
        </p>
      </section>

      {/* Image + story */}
      <section className="container-luxe grid lg:grid-cols-2 gap-16 items-center mb-24">
        <div className="relative aspect-square">
          <div className="absolute inset-0 border border-gold-500/30" />
          <div className="absolute inset-6 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=900&q=80"
              alt="Master craftsman at work"
              fill
              sizes="600px"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-gold-gradient p-6 hidden md:block">
            <p className="font-serif text-3xl text-ink-900">10,000+</p>
            <p className="text-xs uppercase tracking-widest text-ink-900 mt-1">
              Happy Patrons
            </p>
          </div>
        </div>

        <div>
          <p className="section-eyebrow mb-4">The Beginning</p>
          <h2 className="font-serif text-4xl text-white leading-tight">
            From a Single Anvil to a <span className="text-gold-gradient italic">Legacy</span>
          </h2>
          <p className="mt-6 text-silver-300 leading-relaxed">
            What began in a small workshop has grown into one of the region's
            most respected names in fine metals. Three generations of artisans
            have shaped our reputation — each pouring their soul into pieces
            that become heirlooms.
          </p>
          <p className="mt-4 text-silver-400 leading-relaxed">
            We source only the finest raw materials, certified for purity, and
            transform them with techniques refined over centuries. From bridal
            sets that grace the most cherished moments to investment-grade
            bullion that secures futures, every gram is treated with reverence.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="container-luxe mb-24">
        <SectionHeading eyebrow="What Drives Us" title="Our Values" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Crown, title: 'Uncompromising Quality', desc: 'Every piece passes a 27-point inspection before leaving our atelier.' },
            { icon: Heart, title: 'Honest Craftsmanship', desc: 'No shortcuts. No imitations. Just pure, certified metal and time-honored skill.' },
            { icon: Shield, title: 'Lifelong Trust', desc: 'Buy-back guarantees, lifetime warranties, and a relationship that lasts.' },
            { icon: Gem, title: 'Curated Selection', desc: 'From classical to contemporary, we choose only what meets our high standards.' },
            { icon: Award, title: 'Certified Authenticity', desc: 'Every piece comes with hallmark certification and a guarantee of purity.' },
            { icon: Sparkles, title: 'Personal Touch', desc: 'Bespoke designs and personalized service — because every piece tells your story.' },
          ].map((v, i) => (
            <div
              key={i}
              className="luxe-card p-8 animate-fade-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="inline-flex w-14 h-14 items-center justify-center border border-gold-500/30 mb-5">
                <v.icon className="text-gold-500" size={22} />
              </div>
              <h3 className="font-serif text-xl text-white mb-2">{v.title}</h3>
              <p className="text-sm text-silver-400 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ink-800/50 border-y border-gold-500/20 py-20 mb-24">
        <div className="container-luxe grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '25+', label: 'Years of Heritage' },
            { value: '10K+', label: 'Pieces Crafted' },
            { value: '500+', label: 'Master Designs' },
            { value: '24K', label: 'Pure Standards' },
          ].map((s, i) => (
            <div key={i} className="animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
              <p className="font-serif text-4xl md:text-5xl text-gold-gradient">{s.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-silver-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-luxe text-center max-w-3xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight">
          Begin Your Own <span className="text-gold-gradient italic">Story</span>
        </h2>
        <p className="mt-6 text-silver-300">
          Whether you're searching for the perfect gift, a piece for a special
          occasion, or a sound investment, our team is here to guide you.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/products" className="btn-gold">
            View Collection
          </Link>
          <a href={buildGeneralWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn-outline-gold">
            Speak with an Expert
          </a>
        </div>
      </section>
    </div>
  );
}
