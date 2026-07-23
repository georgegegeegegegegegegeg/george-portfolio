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
        "rounded-xl px-7 py-3 font-semibold transition duration-300 hover:scale-105",

        variant === "primary"
          ? "bg-cyan-400 text-slate-900 hover:bg-cyan-300"
          : "border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900"
      )}
    >
      {children}
    </button>
  );
};

export default Button;