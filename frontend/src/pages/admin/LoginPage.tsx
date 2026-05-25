import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, ShieldCheck } from "lucide-react";
import { useAuth } from "../../lib/auth";
import { Button } from "../../components/ui/button";
import { AdminInput } from "../../components/ui/input";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@luxmotors.com");
  const [senha, setSenha] = useState("admin123");
  const [error, setError] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await login(email, senha);
      navigate("/admin");
    } catch {
      setError("Nao foi possivel entrar. Confira o backend, email e senha.");
    }
  }

  return (
    <main className="grid min-h-screen bg-zinc-950 text-white lg:grid-cols-[1.1fr_0.9fr]">
      <section className="relative hidden overflow-hidden lg:block">
        <img src="https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1600&q=85" alt="Showroom" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/20" />
        <div className="relative flex h-full flex-col justify-end p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-champagne">Painel seguro</p>
          <h1 className="mt-3 text-5xl font-extrabold">Controle total da loja em um unico lugar.</h1>
        </div>
      </section>
      <section className="flex items-center justify-center px-4">
        <form onSubmit={submit} className="w-full max-w-md rounded-lg border border-white/10 bg-white/[0.04] p-8">
          <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-md bg-champagne text-zinc-950">
            <ShieldCheck />
          </div>
          <h2 className="text-2xl font-bold">Entrar no admin</h2>
          <p className="mt-2 text-sm text-zinc-400">Acesse estoque, vendas, caixa e propostas dos clientes.</p>
          <div className="mt-8 space-y-4">
            <AdminInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <AdminInput type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />
            <Button className="w-full" type="submit"><LockKeyhole size={18} /> Entrar</Button>
            {error && <p className="rounded-md bg-red-500/15 px-3 py-2 text-sm text-red-200">{error}</p>}
          </div>
        </form>
      </section>
    </main>
  );
}

