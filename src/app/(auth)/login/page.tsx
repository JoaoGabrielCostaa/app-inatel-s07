import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-text">Entrar</h1>
        <p className="text-sm text-muted">
          Acesse com sua matrícula e senha do Inatel.
        </p>
      </div>
      <LoginForm />
    </div>
  );
}
