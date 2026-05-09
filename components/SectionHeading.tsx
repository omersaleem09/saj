interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-3xl ${alignClasses} mb-12 md:mb-16`}>
      {eyebrow && (
        <p className="section-eyebrow mb-4 animate-fade-in">{eyebrow}</p>
      )}
      <h2 className="section-title text-white animate-fade-up">
        <span className="text-gold-gradient">{title}</span>
      </h2>
      {align === 'center' && <div className="gold-divider mt-6" />}
      {description && (
        <p className="mt-6 text-silver-300 leading-relaxed animate-fade-up">
          {description}
        </p>
      )}
    </div>
  );
}
