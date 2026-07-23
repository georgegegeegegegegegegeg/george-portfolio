import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
}

const Card = ({ children }: CardProps) => {
  return (
    <div
      className="
        group
        rounded-3xl
        border
        border-slate-800
        bg-gradient-to-b
        from-slate-900
        to-slate-950
        p-6
        transition-all
        duration-500
        hover:-translate-y-3
        hover:border-cyan-400
        hover:shadow-[0_20px_60px_rgba(34,211,238,0.25)]
      "
    >
      {children}
    </div>
  );
};

export default Card;