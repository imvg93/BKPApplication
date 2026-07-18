
interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="text-center mb-8">
      {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
      <h2 className="text-2xl font-display font-semibold mb-3">{title}</h2>
      {subtitle && <p className="text-taupe-600 text-sm max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}
