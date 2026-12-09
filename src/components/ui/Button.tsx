import clsx from "clsx";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  variant?: "primary" | "outline";
};

const Button = ({
  children,
  variant = "primary",
}: Props) => {
  return (
    <button
      className={clsx(
        "rounded-xl px-7 py-3 font-semibold transition duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300",
        variant === "primary"
          ? "glass-primary-button"
          : "glass-panel border border-cyan-300/60 text-cyan-100 hover:bg-white/10 hover:text-white"
      )}
    >
      {children}
    </button>
  );
};

export default Button;
