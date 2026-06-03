"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/contexts/AuthContext";
import { showToast } from "@/components/ui/Toast";

export function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();
  const [matricula, setMatricula] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const result = login(matricula, senha);
    setLoading(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    showToast("Login realizado com sucesso!", "success");
    router.push("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="Matrícula"
        name="matricula"
        type="text"
        autoComplete="username"
        placeholder="Ex.: 20231001"
        value={matricula}
        onChange={(e) => setMatricula(e.target.value)}
        required
      />
      <Input
        label="Senha"
        name="senha"
        type="password"
        autoComplete="current-password"
        placeholder="Sua senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        required
      />

      {error ? (
        <p className="rounded-lg bg-status-rejeitado/10 px-3 py-2 text-sm text-status-rejeitado">
          {error}
        </p>
      ) : null}

      <Button type="submit" disabled={loading} fullWidth size="lg">
        {loading ? "Entrando..." : "Entrar"}
      </Button>

      <p className="text-center text-sm text-muted">
        Não tem cadastro?{" "}
        <Link
          href="/cadastro"
          className="font-semibold text-primary hover:underline"
        >
          Crie sua conta
        </Link>
      </p>

      <div className="rounded-xl border border-dashed border-border bg-surface/60 p-3 text-xs text-muted">
        <p className="mb-1 font-semibold text-text">Credenciais de teste</p>
        <p>
          Matrícula: <code className="font-mono">20231001</code>
        </p>
        <p>
          Senha: <code className="font-mono">inatel123</code>
        </p>
      </div>
    </form>
  );
}
