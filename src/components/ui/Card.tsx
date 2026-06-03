import type { HTMLAttributes, ReactNode } from "react";

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  padding?: "sm" | "md" | "lg";
};

const paddings = {
  sm: "p-3",
  md: "p-5",
  lg: "p-6",
};

export function Card({ children, padding = "md", className = "", ...rest }: Props) {
  return (
    <div
      {...rest}
      className={[
        "rounded-2xl bg-card shadow-[0_4px_8px_rgba(0,0,0,0.08)]",
        paddings[padding],
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}
