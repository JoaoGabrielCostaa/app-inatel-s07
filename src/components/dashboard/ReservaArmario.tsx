"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { showToast } from "@/components/ui/Toast";

type Tipo = "padrao" | "duplo" | null;

const FAIXA: Record<Exclude<Tipo, null>, [number, number]> = {
  padrao: [1, 200],
  duplo: [201, 280],
};

export function ReservaArmario() {
  const [tipo, setTipo] = useState<Tipo>(null);
  const [numero, setNumero] = useState<number | null>(null);

  const reservar = () => {
    if (!tipo) {
      showToast("Selecione o tipo de armário antes de reservar.", "error");
      return;
    }
    const [min, max] = FAIXA[tipo];
    const sorteado = Math.floor(Math.random() * (max - min + 1)) + min;
    setNumero(sorteado);
    showToast(
      `Armário ${tipo === "padrao" ? "padrão" : "duplo"} #${sorteado} reservado!`,
      "success",
    );
  };

  return (
    <Card className="grid gap-4">
      <div>
        <h2 className="text-base font-bold text-text">Reserva de Armário</h2>
        <p className="mt-1 text-xs text-muted">Selecione o tipo de armário:</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setTipo("padrao")}
          className={[
            "flex-1 rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors",
            tipo === "padrao"
              ? "border-status-aprovado bg-status-aprovado text-white"
              : "border-primary bg-primary text-white hover:bg-primary-dark",
          ].join(" ")}
        >
          Padrão
        </button>
        <button
          type="button"
          onClick={() => setTipo("duplo")}
          className={[
            "flex-1 rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors",
            tipo === "duplo"
              ? "border-status-aprovado bg-status-aprovado text-white"
              : "border-primary bg-primary text-white hover:bg-primary-dark",
          ].join(" ")}
        >
          Duplo
        </button>
        <Button variant="primary" onClick={reservar} className="bg-status-aprovado">
          Reservar
        </Button>
      </div>

      {numero !== null ? (
        <div className="mx-auto w-fit rounded-full bg-primary px-6 py-3 text-lg font-bold text-on-primary shadow-md">
          Armário #{numero}
        </div>
      ) : null}
    </Card>
  );
}
