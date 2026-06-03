import { AULAS_MOCK, DIA_HOJE } from "@/data/aulas-mock";
import { AulaCard } from "./AulaCard";

export function AulasList() {
  const aulasDeHoje = AULAS_MOCK.filter((a) => a.data === DIA_HOJE);
  return (
    <section className="grid gap-3">
      <h2 className="px-2 text-base font-bold text-text">Aulas de hoje</h2>
      {aulasDeHoje.length === 0 ? (
        <p className="px-2 text-sm text-muted">Sem aulas para hoje.</p>
      ) : (
        aulasDeHoje.map((a) => <AulaCard key={a.id} aula={a} />)
      )}
    </section>
  );
}
