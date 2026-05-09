import { MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react';
import { buildGeneralWhatsAppLink } from '@/lib/utils';
import SectionHeading from '@/components/SectionHeading';

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch — visit our showroom or chat with us on WhatsApp.',
};

export default function ContactPage() {
  const email =
    process.env.NEXT_PUBLIC_BUSINESS_EMAIL || 'info@aurumandargentum.com';
  const address =
    process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || 'Karachi, Pakistan';
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '92335305348';

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <section className="container-luxe">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Visit. Call. Chat."
          description="We'd love to hear from you. Drop by our showroom, give us a call, or message us on WhatsApp for instant rates and personalized assistance."
        />

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {[
            {
              icon: MapPin,
              title: 'Our Showroom',
              lines: [address, 'Walk-ins welcome'],
              cta: { label: 'Get Directions', href: `https://maps.google.com/?q=${encodeURIComponent(address)}` },
            },
            {
              icon: Phone,
              title: 'Call Us',
              lines: [`+${phone}`, 'Mon — Sat, 10:00 — 20:00'],
              cta: { label: 'Call Now', href: `tel:+${phone}` },
            },
            {
              icon: Mail,
              title: 'Email',
              lines: [email, 'Response within 24 hours'],
              cta: { label: 'Send Email', href: `mailto:${email}` },
            },
          ].map((c, i) => (
            <div
              key={i}
              className="luxe-card p-8 text-center animate-fade-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="inline-flex w-16 h-16 items-center justify-center border border-gold-500/30 mb-5">
                <c.icon className="text-gold-500" size={24} />
              </div>
              <h3 className="font-serif text-2xl text-white mb-3">{c.title}</h3>
              {c.lines.map((line, j) => (
                <p key={j} className="text-sm text-silver-300 leading-relaxed">
                  {line}
                </p>
              ))}
              <a
                href={c.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold mt-6 w-full text-xs"
              >
                {c.cta.label}
              </a>
            </div>
          ))}
        </div>

        {/* WhatsApp Hero */}
        <div className="relative overflow-hidden border border-gold-500/30 p-10 md:p-16 text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-gold-900/20 via-ink-800 to-ink-900 -z-10" />
          <MessageCircle className="text-gold-500 mx-auto mb-6" size={40} />
          <h2 className="font-serif text-4xl md:text-5xl text-white">
            Quickest Response on{' '}
            <span className="text-gold-gradient italic">WhatsApp</span>
          </h2>
          <p className="mt-6 text-silver-300 max-w-2xl mx-auto leading-relaxed">
            Our WhatsApp line is staffed during business hours for instant
            quotations, image enquiries, and bespoke order requests. Click
            below to start a conversation.
          </p>
          <a
            href={buildGeneralWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-10"
          >
            <MessageCircle size={18} />
            Open WhatsApp
          </a>
        </div>

        {/* Hours */}
        <div className="mt-12 luxe-card p-8 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Clock className="text-gold-500" size={20} />
            <h3 className="font-serif text-2xl text-gold-gradient">Showroom Hours</h3>
          </div>
          <ul className="space-y-3 text-silver-300">
            <li className="flex justify-between border-b border-gold-500/10 pb-3">
              <span>Monday — Friday</span>
              <span className="text-gold-400">10:00 — 20:00</span>
            </li>
            <li className="flex justify-between border-b border-gold-500/10 pb-3">
              <span>Saturday</span>
              <span className="text-gold-400">10:00 — 22:00</span>
            </li>
            <li className="flex justify-between">
              <span>Sunday</span>
              <span className="text-silver-500">Closed</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
