"use client";

import { useTheme, type Theme } from "@/contexts/ThemeContext";

const OPCOES: { value: Theme; label: string }[] = [
  { value: "inatel", label: "Tema Inatel" },
  { value: "limao", label: "Tema Limão" },
  { value: "dark", label: "Tema Dark" },
];

type Props = {
  onSelect?: () => void;
};

export function ThemeSwitcher({ onSelect }: Props) {
  const { theme, setTheme } = useTheme();
  return (
    <div className="flex flex-col">
      {OPCOES.map((opt) => {
        const active = theme === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => {
              setTheme(opt.value);
              onSelect?.();
            }}
            className={[
              "px-6 py-5 text-left text-lg font-bold transition-colors",
              active
                ? "bg-primary/10 text-primary"
                : "text-primary hover:bg-primary/5",
            ].join(" ")}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
