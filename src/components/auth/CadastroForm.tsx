"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useAuth } from "@/contexts/AuthContext";
import { showToast } from "@/components/ui/Toast";
import type { Curso } from "@/types/auth";

const CURSOS: Curso[] = [
  "Engenharia de Software",
  "Engenharia de Computação",
  "Engenharia de Telecomunicações",
  "Engenharia Eletrônica",
  "Engenharia de Controle e Automação",
];

export function CadastroForm() {
  const { cadastrar } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    matricula: "",
    nome: "",
    email: "",
    senha: "",
    confirmar: "",
    curso: CURSOS[0] as Curso,
    periodo: 4,
  });
  const [error, setError] = useState<string | null>(null);

  const update = <K extends keyof typeof form>(key: K, value: typeof form[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (form.senha !== form.confirmar) {
      setError("As senhas não coincidem.");
      return;
    }

    const result = cadastrar({
      matricula: form.matricula,
      nome: form.nome,
      email: form.email,
      senha: form.senha,
      curso: form.curso,
      periodo: form.periodo,
    });

    if (!result.ok) {
      setError(result.error);
      return;
    }

    showToast("Cadastro realizado! Bem-vindo(a) ao App Inatel.", "success");
    router.push("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="Nome completo"
        name="nome"
        value={form.nome}
        onChange={(e) => update("nome", e.target.value)}
        required
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Matrícula"
          name="matricula"
          value={form.matricula}
          onChange={(e) => update("matricula", e.target.value)}
          required
        />
        <Input
          label="E-mail institucional"
          name="email"
          type="email"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          required
        />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          label="Curso"
          name="curso"
          value={form.curso}
          onChange={(e) => update("curso", e.target.value as Curso)}
          options={CURSOS.map((c) => ({ value: c, label: c }))}
        />
        <Input
          label="Período atual"
          name="periodo"
          type="number"
          min={1}
          max={10}
          value={form.periodo}
          onChange={(e) => update("periodo", Number(e.target.value))}
          required
        />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Senha"
          name="senha"
          type="password"
          value={form.senha}
          onChange={(e) => update("senha", e.target.value)}
          hint="Mínimo de 6 caracteres"
          required
        />
        <Input
          label="Confirmar senha"
          name="confirmar"
          type="password"
          value={form.confirmar}
          onChange={(e) => update("confirmar", e.target.value)}
          required
        />
      </div>

      {error ? (
        <p className="rounded-lg bg-status-rejeitado/10 px-3 py-2 text-sm text-status-rejeitado">
          {error}
        </p>
      ) : null}

      <Button type="submit" fullWidth size="lg">
        Criar conta
      </Button>

      <p className="text-center text-sm text-muted">
        Já tem conta?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Entrar
        </Link>
      </p>
    </form>
  );
}
