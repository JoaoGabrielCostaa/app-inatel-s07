"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { showToast } from "@/components/ui/Toast";
import { useAuth } from "@/contexts/AuthContext";
import { useCandidaturas } from "@/contexts/CandidaturasContext";
import type { Vaga } from "@/types/vaga";
import type { CurriculoMeta } from "@/types/candidatura";

const TAMANHO_MAX_KB = 5 * 1024;

type Step = "upload" | "revisao" | "sucesso";

type Props = {
  vaga: Vaga;
};

function formatarTamanho(kb: number) {
  if (kb < 1024) return `${kb.toFixed(0)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function CandidaturaForm({ vaga }: Props) {
  const { user } = useAuth();
  const { candidatar } = useCandidaturas();
  const router = useRouter();

  const inputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<Step>("upload");
  const [curriculo, setCurriculo] = useState<CurriculoMeta | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  const handleFile = (file: File | null) => {
    setErro(null);
    if (!file) return;
    if (file.type !== "application/pdf") {
      setErro("Envie apenas arquivos no formato PDF.");
      return;
    }
    const tamanhoKb = file.size / 1024;
    if (tamanhoKb > TAMANHO_MAX_KB) {
      setErro("Arquivo deve ter no máximo 5MB.");
      return;
    }
    setCurriculo({ nome: file.name, tamanhoKb });
  };

  const irParaRevisao = () => {
    if (!curriculo) {
      setErro("Anexe seu currículo em PDF para continuar.");
      return;
    }
    setStep("revisao");
  };

  const confirmarCandidatura = () => {
    if (!user || !curriculo) return;
    setEnviando(true);
    candidatar({
      vagaId: vaga.id,
      matricula: user.matricula,
      curriculo,
      tituloVaga: vaga.titulo,
      empresa: vaga.empresa,
    });
    setEnviando(false);
    showToast("Candidatura enviada com sucesso!", "success");
    setStep("sucesso");
  };

  const StepIndicator = () => (
    <ol className="flex items-center gap-2 text-xs font-semibold">
      {(["upload", "revisao", "sucesso"] as Step[]).map((s, i) => {
        const isActive = step === s;
        const labels: Record<Step, string> = {
          upload: "Currículo",
          revisao: "Revisão",
          sucesso: "Confirmação",
        };
        return (
          <li key={s} className="flex items-center gap-2">
            <span
              className={[
                "flex h-6 w-6 items-center justify-center rounded-full text-[11px]",
                isActive
                  ? "bg-primary text-on-primary"
                  : "bg-border text-muted",
              ].join(" ")}
            >
              {i + 1}
            </span>
            <span className={isActive ? "text-text" : "text-muted"}>
              {labels[s]}
            </span>
            {i < 2 ? <span className="mx-1 text-muted">›</span> : null}
          </li>
        );
      })}
    </ol>
  );

  return (
    <div className="grid gap-5">
      <Link
        href={`/mercado-trabalho/${vaga.id}`}
        className="flex w-fit items-center gap-1 text-sm font-semibold text-primary hover:underline"
      >
        <Icon name="arrow_back" size={18} />
        Voltar para a vaga
      </Link>

      <Card className="grid gap-4">
        <div>
          <h1 className="text-xl font-bold text-text">
            Candidatar-se: {vaga.titulo}
          </h1>
          <p className="text-sm text-muted">{vaga.empresa}</p>
        </div>
        <StepIndicator />
      </Card>

      {step === "upload" ? (
        <Card className="grid gap-4">
          <h2 className="text-base font-bold text-text">
            1. Anexar currículo
          </h2>
          <p className="text-sm text-muted">
            Envie seu currículo em PDF (até 5MB). Ele ficará salvo no seu
            perfil para futuras candidaturas.
          </p>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="grid w-full place-items-center gap-2 rounded-2xl border-2 border-dashed border-border bg-surface/40 p-8 text-center transition-colors hover:border-primary hover:bg-primary/5"
          >
            <Icon name="upload_file" size={36} className="text-primary" />
            <p className="text-sm font-semibold text-text">
              {curriculo
                ? "Trocar arquivo"
                : "Clique para selecionar seu currículo"}
            </p>
            <p className="text-xs text-muted">PDF até 5MB</p>
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
          />

          {curriculo ? (
            <div className="flex items-center gap-3 rounded-xl bg-primary/10 p-3">
              <Icon name="picture_as_pdf" size={28} className="text-primary" />
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-semibold text-text">
                  {curriculo.nome}
                </p>
                <p className="text-xs text-muted">
                  {formatarTamanho(curriculo.tamanhoKb)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCurriculo(null)}
                className="text-xs font-semibold text-status-rejeitado hover:underline"
              >
                Remover
              </button>
            </div>
          ) : null}

          {erro ? (
            <p className="rounded-lg bg-status-rejeitado/10 px-3 py-2 text-sm text-status-rejeitado">
              {erro}
            </p>
          ) : null}

          <Button onClick={irParaRevisao} fullWidth size="lg">
            Continuar
          </Button>
        </Card>
      ) : null}

      {step === "revisao" ? (
        <Card className="grid gap-4">
          <h2 className="text-base font-bold text-text">
            2. Revisar candidatura
          </h2>
          <p className="text-sm text-muted">
            Confira os dados antes de confirmar o envio.
          </p>

          <div className="grid gap-3 rounded-xl bg-surface/50 p-4 text-sm">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted">
                Vaga
              </p>
              <p className="font-semibold text-text">
                {vaga.titulo} · {vaga.empresa}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted">
                Aluno
              </p>
              <p className="font-semibold text-text">
                {user?.nome} · {user?.matricula}
              </p>
              <p className="text-xs text-muted">
                {user?.curso} · {user?.periodo}º período
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted">
                Currículo
              </p>
              <p className="flex items-center gap-2 font-semibold text-text">
                <Icon name="picture_as_pdf" size={18} className="text-primary" />
                {curriculo?.nome}{" "}
                <span className="text-xs text-muted">
                  ({curriculo ? formatarTamanho(curriculo.tamanhoKb) : "-"})
                </span>
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => setStep("upload")}
              fullWidth
            >
              Voltar
            </Button>
            <Button
              onClick={confirmarCandidatura}
              fullWidth
              disabled={enviando}
            >
              {enviando ? "Enviando..." : "Confirmar candidatura"}
            </Button>
          </div>
        </Card>
      ) : null}

      {step === "sucesso" ? (
        <Card className="grid place-items-center gap-3 py-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-status-aprovado text-white">
            <Icon name="check" size={36} />
          </div>
          <h2 className="text-xl font-bold text-text">
            Candidatura enviada!
          </h2>
          <p className="max-w-sm text-sm text-muted">
            Você receberá notificações no app conforme o processo seletivo for
            evoluindo. Boa sorte!
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Button
              variant="secondary"
              onClick={() => router.push("/mercado-trabalho")}
            >
              Ver outras vagas
            </Button>
            <Button
              onClick={() =>
                router.push("/mercado-trabalho/minhas-candidaturas")
              }
            >
              Acompanhar candidatura
            </Button>
          </div>
        </Card>
      ) : null}
    </div>
  );
}
