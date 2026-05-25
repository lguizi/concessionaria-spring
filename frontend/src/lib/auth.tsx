import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { api } from "./api";

type User = {
  nome: string;
  email: string;
  role: string;
};

type AuthContextValue = {
  user: User | null;
  login: (email: string, senha: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    if (localStorage.getItem("lux_token") === "preview-token") {
      localStorage.removeItem("lux_token");
      localStorage.removeItem("lux_user");
      return null;
    }
    const raw = localStorage.getItem("lux_user");
    return raw ? JSON.parse(raw) : null;
  });

  const value = useMemo<AuthContextValue>(() => ({
    user,
    async login(email, senha) {
      const { data } = await api.post("/auth/login", { email, senha });
      localStorage.setItem("lux_token", data.token);
      localStorage.setItem("lux_user", JSON.stringify({ nome: data.nome, email: data.email, role: data.role }));
      setUser({ nome: data.nome, email: data.email, role: data.role });
    },
    logout() {
      localStorage.removeItem("lux_token");
      localStorage.removeItem("lux_user");
      setUser(null);
    }
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider");
  }
  return context;
}
