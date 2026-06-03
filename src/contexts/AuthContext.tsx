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
import { STORAGE_KEYS, readJSON, removeKey, writeJSON } from "@/lib/storage";
import { USUARIOS_INICIAIS } from "@/data/usuarios-mock";
import type { Usuario, UsuarioPublico } from "@/types/auth";

type CadastroInput = Omit<Usuario, "periodo"> & { periodo: number };

type AuthContextValue = {
  user: UsuarioPublico | null;
  ready: boolean;
  login: (matricula: string, senha: string) => { ok: true } | { ok: false; error: string };
  cadastrar: (
    dados: CadastroInput,
  ) => { ok: true } | { ok: false; error: string };
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function toPublic(u: Usuario): UsuarioPublico {
  return {
    matricula: u.matricula,
    nome: u.nome,
    email: u.email,
    curso: u.curso,
    periodo: u.periodo,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UsuarioPublico | null>(null);
  const [usuarios, setUsuarios] = useState<Usuario[]>(USUARIOS_INICIAIS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const persistedUser = readJSON<UsuarioPublico | null>(STORAGE_KEYS.user, null);
    const persistedUsuarios = readJSON<Usuario[]>(
      STORAGE_KEYS.usuarios,
      USUARIOS_INICIAIS,
    );
    setUsuarios(persistedUsuarios);
    setUser(persistedUser);
    setReady(true);
  }, []);

  const login = useCallback<AuthContextValue["login"]>(
    (matricula, senha) => {
      const found = usuarios.find(
        (u) => u.matricula === matricula.trim() && u.senha === senha,
      );
      if (!found) {
        return { ok: false, error: "Matrícula ou senha inválidos." };
      }
      const pub = toPublic(found);
      setUser(pub);
      writeJSON(STORAGE_KEYS.user, pub);
      return { ok: true };
    },
    [usuarios],
  );

  const cadastrar = useCallback<AuthContextValue["cadastrar"]>(
    (dados) => {
      const matricula = dados.matricula.trim();
      if (matricula.length < 6) {
        return { ok: false, error: "Matrícula deve ter ao menos 6 caracteres." };
      }
      if (dados.senha.length < 6) {
        return { ok: false, error: "Senha deve ter ao menos 6 caracteres." };
      }
      if (usuarios.some((u) => u.matricula === matricula)) {
        return { ok: false, error: "Já existe um cadastro com essa matrícula." };
      }
      const novo: Usuario = { ...dados, matricula };
      const novosUsuarios = [...usuarios, novo];
      setUsuarios(novosUsuarios);
      writeJSON(STORAGE_KEYS.usuarios, novosUsuarios);
      const pub = toPublic(novo);
      setUser(pub);
      writeJSON(STORAGE_KEYS.user, pub);
      return { ok: true };
    },
    [usuarios],
  );

  const logout = useCallback(() => {
    setUser(null);
    removeKey(STORAGE_KEYS.user);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, ready, login, cadastrar, logout }),
    [user, ready, login, cadastrar, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve ser usado dentro de AuthProvider");
  return ctx;
}
