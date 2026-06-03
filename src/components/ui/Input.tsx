"use client";

import type { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
};

export function Input({ label, hint, error, className = "", id, ...rest }: Props) {
  const inputId = id ?? rest.name;
  return (
    <label htmlFor={inputId} className="flex flex-col gap-1.5 text-sm">
      {label ? (
        <span className="font-semibold text-text">{label}</span>
      ) : null}
      <input
        id={inputId}
        {...rest}
        className={[
          "rounded-xl border border-border bg-card px-4 py-2.5 text-text",
          "placeholder:text-muted",
          "focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30",
          error ? "border-status-rejeitado" : "",
          className,
        ].join(" ")}
      />
      {error ? (
        <span className="text-xs text-status-rejeitado">{error}</span>
      ) : hint ? (
        <span className="text-xs text-muted">{hint}</span>
      ) : null}
    </label>
  );
}
