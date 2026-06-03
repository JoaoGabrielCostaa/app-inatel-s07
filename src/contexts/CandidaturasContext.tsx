"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { STORAGE_KEYS, readJSON, writeJSON } from "@/lib/storage";
import { NOTIFICACOES_INICIAIS } from "@/data/notificacoes-mock";
import type {
  Candidatura,
  CurriculoMeta,
  StatusCandidatura,
} from "@/types/candidatura";
import type { Notificacao } from "@/types/notificacao";

type CandidaturasContextValue = {
  candidaturas: Candidatura[];
  notificacoes: Notificacao[];
  candidaturasDoUsuario: (matricula: string) => Candidatura[];
  candidatar: (input: {
    vagaId: string;
    matricula: string;
    curriculo: CurriculoMeta;
    tituloVaga: string;
    empresa: string;
  }) => Candidatura;
  marcarNotificacaoLida: (id: string) => void;
  limparNotificacoes: () => void;
};

const CandidaturasContext = createContext<CandidaturasContextValue | undefined>(
  undefined,
);

const PROXIMOS_STATUS: StatusCandidatura[] = [
  "Em análise",
  "Entrevista",
  "Aprovado",
  "Rejeitado",
];

function genId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}

export function CandidaturasProvider({ children }: { children: ReactNode }) {
  const [candidaturas, setCandidaturas] = useState<Candidatura[]>([]);
  const [notificacoes, setNotificacoes] = useState<Notificacao[]>(
    NOTIFICACOES_INICIAIS,
  );

  useEffect(() => {
    setCandidaturas(readJSON<Candidatura[]>(STORAGE_KEYS.candidaturas, []));
    setNotificacoes(
      readJSON<Notificacao[]>(STORAGE_KEYS.notificacoes, NOTIFICACOES_INICIAIS),
    );
  }, []);

  const persistCandidaturas = useCallback((next: Candidatura[]) => {
    setCandidaturas(next);
    writeJSON(STORAGE_KEYS.candidaturas, next);
  }, []);

  const persistNotificacoes = useCallback((next: Notificacao[]) => {
    setNotificacoes(next);
    writeJSON(STORAGE_KEYS.notificacoes, next);
  }, []);

  const adicionarNotificacao = useCallback(
    (mensagem: string, icone: Notificacao["icone"] = "work") => {
      setNotificacoes((prev) => {
        const nova: Notificacao = {
          id: genId("notif"),
          icone,
          mensagem,
          lida: false,
          criadaEm: new Date().toISOString(),
        };
        const next = [nova, ...prev];
        writeJSON(STORAGE_KEYS.notificacoes, next);
        return next;
      });
    },
    [],
  );

  const atualizarStatus = useCallback(
    (candidaturaId: string, status: StatusCandidatura, mensagem: string) => {
      setCandidaturas((prev) => {
        const next = prev.map((c) =>
          c.id === candidaturaId
            ? {
                ...c,
                status,
                ultimaAtualizacao: new Date().toISOString(),
              }
            : c,
        );
        writeJSON(STORAGE_KEYS.candidaturas, next);
        return next;
      });
      adicionarNotificacao(mensagem, "work");
    },
    [adicionarNotificacao],
  );

  const candidatar = useCallback<CandidaturasContextValue["candidatar"]>(
    ({ vagaId, matricula, curriculo, tituloVaga, empresa }) => {
      const nova: Candidatura = {
        id: genId("cand"),
        vagaId,
        matricula,
        curriculo,
        enviadaEm: new Date().toISOString(),
        status: "Em análise",
        ultimaAtualizacao: new Date().toISOString(),
      };
      const next = [nova, ...candidaturas];
      persistCandidaturas(next);
      adicionarNotificacao(
        `Candidatura enviada para "${tituloVaga}" na ${empresa}.`,
        "work",
      );

      const tEntrevista = setTimeout(() => {
        atualizarStatus(
          nova.id,
          "Entrevista",
          `A ${empresa} convidou você para uma entrevista referente à vaga "${tituloVaga}".`,
        );
      }, 12000);

      const tFinal = setTimeout(() => {
        const aprovado = Math.random() > 0.4;
        atualizarStatus(
          nova.id,
          aprovado ? "Aprovado" : "Rejeitado",
          aprovado
            ? `Parabéns! Você foi aprovado(a) na vaga "${tituloVaga}" da ${empresa}.`
            : `Sua candidatura para "${tituloVaga}" na ${empresa} não avançou desta vez.`,
        );
      }, 30000);

      if (typeof window !== "undefined") {
        window.addEventListener(
          "beforeunload",
          () => {
            clearTimeout(tEntrevista);
            clearTimeout(tFinal);
          },
          { once: true },
        );
      }

      return nova;
    },
    [adicionarNotificacao, atualizarStatus, candidaturas, persistCandidaturas],
  );

  const candidaturasDoUsuario = useCallback(
    (matricula: string) =>
      candidaturas.filter((c) => c.matricula === matricula),
    [candidaturas],
  );

  const marcarNotificacaoLida = useCallback(
    (id: string) => {
      const next = notificacoes.map((n) => (n.id === id ? { ...n, lida: true } : n));
      persistNotificacoes(next);
    },
    [notificacoes, persistNotificacoes],
  );

  const limparNotificacoes = useCallback(() => {
    persistNotificacoes([]);
  }, [persistNotificacoes]);

  const value = useMemo<CandidaturasContextValue>(
    () => ({
      candidaturas,
      notificacoes,
      candidaturasDoUsuario,
      candidatar,
      marcarNotificacaoLida,
      limparNotificacoes,
    }),
    [
      candidaturas,
      notificacoes,
      candidaturasDoUsuario,
      candidatar,
      marcarNotificacaoLida,
      limparNotificacoes,
    ],
  );

  return (
    <CandidaturasContext.Provider value={value}>
      {children}
    </CandidaturasContext.Provider>
  );
}

export function useCandidaturas() {
  const ctx = useContext(CandidaturasContext);
  if (!ctx)
    throw new Error(
      "useCandidaturas deve ser usado dentro de CandidaturasProvider",
    );
  return ctx;
}

export { PROXIMOS_STATUS };
