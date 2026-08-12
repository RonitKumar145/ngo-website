interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  underline?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = false,
  underline = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      {eyebrow && (
        <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest block mb-4">
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-headline-md text-headline-md text-on-background ${
          underline ? "inline-block border-b-2 border-accent pb-2" : ""
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="font-body-md text-body-md text-on-surface-variant mt-4 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
