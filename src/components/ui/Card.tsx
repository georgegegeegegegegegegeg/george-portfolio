import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
}

const Card = ({ children }: CardProps) => {
  return (
    <div
      className="
        glass-card
        group
        rounded-3xl
        p-6
        transition-all
        duration-500
        hover:-translate-y-3
      "
    >
      {children}
    </div>
  );
};

export default Card;
