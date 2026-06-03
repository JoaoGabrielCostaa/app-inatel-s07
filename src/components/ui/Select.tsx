"use client";

import type { SelectHTMLAttributes } from "react";

type Option = { value: string; label: string };

type Props = Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> & {
  label?: string;
  options: Option[];
  placeholder?: string;
};

export function Select({
  label,
  options,
  placeholder,
  className = "",
  id,
  ...rest
}: Props) {
  const selectId = id ?? rest.name;
  return (
    <label htmlFor={selectId} className="flex flex-col gap-1.5 text-sm">
      {label ? (
        <span className="font-semibold text-text">{label}</span>
      ) : null}
      <select
        id={selectId}
        {...rest}
        className={[
          "rounded-xl border border-border bg-card px-4 py-2.5 text-text",
          "focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30",
          className,
        ].join(" ")}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}
