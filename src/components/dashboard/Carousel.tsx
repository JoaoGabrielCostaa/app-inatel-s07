"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

type Slide = {
  id: number;
  titulo: string;
  descricao: string;
  emoji: string;
};

const SLIDES: Slide[] = [
  {
    id: 1,
    titulo: "Semana de Inovação Inatel",
    descricao:
      "Inscreva-se nas oficinas de IA, robótica e empreendedorismo de 10 a 14 de junho.",
    emoji: "🚀",
  },
  {
    id: 2,
    titulo: "Feira de Estágios",
    descricao:
      "Confira as 30+ empresas presentes no campus na próxima sexta-feira.",
    emoji: "💼",
  },
  {
    id: 3,
    titulo: "Inatel Open Day",
    descricao:
      "Convide um amigo para conhecer o Inatel no próximo sábado das 9h às 16h.",
    emoji: "🎓",
  },
];

export function Carousel() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <section className="relative overflow-hidden rounded-2xl bg-card shadow-[0_4px_8px_rgba(0,0,0,0.08)]">
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {SLIDES.map((s) => (
          <div
            key={s.id}
            className="grid w-full shrink-0 grid-cols-[auto_1fr] items-center gap-4 p-6"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 text-4xl">
              {s.emoji}
            </div>
            <div>
              <h3 className="text-base font-bold text-text">{s.titulo}</h3>
              <p className="mt-1 text-xs text-muted">{s.descricao}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={prev}
        aria-label="Anterior"
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-1.5 text-white hover:bg-black/70"
      >
        <Icon name="chevron_left" size={20} />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Próximo"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-1.5 text-white hover:bg-black/70"
      >
        <Icon name="chevron_right" size={20} />
      </button>

      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1">
        {SLIDES.map((s, i) => (
          <span
            key={s.id}
            className={[
              "h-1.5 w-1.5 rounded-full transition-colors",
              i === index ? "bg-primary" : "bg-border",
            ].join(" ")}
          />
        ))}
      </div>
    </section>
  );
}
