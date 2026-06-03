import type { ReactNode } from "react";

type Tone =
  | "primary"
  | "neutral"
  | "success"
  | "warning"
  | "danger"
  | "info";

type Props = {
  children: ReactNode;
  tone?: Tone;
  className?: string;
};

const tones: Record<Tone, string> = {
  primary: "bg-primary text-on-primary",
  neutral: "bg-border text-text",
  success: "bg-status-aprovado text-white",
  warning: "bg-status-analise text-white",
  danger: "bg-status-rejeitado text-white",
  info: "bg-status-entrevista text-white",
};

export function Badge({ children, tone = "primary", className = "" }: Props) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold",
        tones[tone],
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}
