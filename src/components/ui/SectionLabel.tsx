interface SectionLabelProps {
  text: string;
  className?: string;
}

export default function SectionLabel({ text, className = "" }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-2 mb-3 ${className}`}>
      <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#003366]">
        ✦ {text}
      </span>
    </div>
  );
}