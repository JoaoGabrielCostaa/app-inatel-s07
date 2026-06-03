import { Badge } from "@/components/ui/Badge";
import type { StatusCandidatura } from "@/types/candidatura";

const TONES: Record<StatusCandidatura, "warning" | "info" | "success" | "danger"> = {
  "Em análise": "warning",
  Entrevista: "info",
  Aprovado: "success",
  Rejeitado: "danger",
};

type Props = {
  status: StatusCandidatura;
};

export function StatusBadge({ status }: Props) {
  return <Badge tone={TONES[status]}>{status}</Badge>;
}
