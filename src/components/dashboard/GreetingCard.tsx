"use client";

import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { useAuth } from "@/contexts/AuthContext";
import { useCandidaturas } from "@/contexts/CandidaturasContext";
import { NotificationItem } from "./NotificationItem";

export function GreetingCard() {
  const { user } = useAuth();
  const { notificacoes } = useCandidaturas();

  const recentes = notificacoes.slice(0, 3);
  const primeiroNome = user?.nome.split(" ")[0] ?? "Estudante";

  return (
    <Card className="grid gap-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xl font-bold text-text">Olá, {primeiroNome}!</p>
          <p className="text-xs text-muted">
            {user?.curso} · {user?.periodo}º período
          </p>
        </div>
        <Icon name="waving_hand" size={28} className="text-primary" />
      </div>

      {recentes.length === 0 ? (
        <p className="text-sm text-muted">Sem notificações no momento.</p>
      ) : (
        <div className="grid gap-3">
          {recentes.map((n) => (
            <NotificationItem key={n.id} notificacao={n} />
          ))}
        </div>
      )}
    </Card>
  );
}
