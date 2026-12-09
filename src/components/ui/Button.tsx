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
          ? "bg-cyan-400/90 text-slate-950 border border-cyan-200/60 shadow-lg shadow-cyan-500/20 hover:bg-cyan-300"
          : "glass-panel border border-cyan-300/60 text-cyan-200 hover:bg-cyan-400/15 hover:text-white"
      )}
    >
      {children}
    </button>
  );
};

export default Button;
