import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  background?: "white" | "light" | "dark" | "navy";
}

const bgMap = {
  white: "bg-white",
  light: "bg-[#F4F7FB]",
  dark: "bg-[#0a0a0a]",
  navy: "bg-[#0D1B2A]",
};

export default function Section({
  children,
  className = "",
  id,
  background = "white",
}: SectionProps) {
  return (
    <section id={id} className={`py-20 ${bgMap[background]} ${className}`}>
      <div className="max-w-6xl mx-auto px-6">{children}</div>
    </section>
  );
}