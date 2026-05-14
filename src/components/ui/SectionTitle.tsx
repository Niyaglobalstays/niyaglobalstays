import { cn } from "@/lib/utils";

interface SectionTitleProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionTitle({
  label,
  title,
  subtitle,
  centered = false,
  className,
}: SectionTitleProps) {
  return (
    <div className={cn(centered && "text-center", className)}>
      {label && (
        <p className="text-gold text-xs font-sans font-semibold tracking-[0.3em] uppercase mb-3">
          {label}
        </p>
      )}
      <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-cream leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-cream/60 font-sans text-base leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
      <div className="mt-6 w-16 h-px bg-gold" />
    </div>
  );
}
