
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginAdmin() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function entrar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErro("");
    setCarregando(true);

    try {
      const resposta = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, senha }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        setErro(dados.erro || "Não foi possível entrar.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setErro("Erro de conexão. Tente novamente.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f0e8] px-5 py-10">
      <section className="w-full max-w-md rounded-2xl border border-[#dfd2bd] bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#a3844f]">
            Monize Joias Artesanais
          </p>

          <h1 className="font-serif text-3xl text-[#3d3028]">
            Área administrativa
          </h1>

          <p className="mt-3 text-sm text-[#82766b]">
            Entre com seus dados para acessar o painel.
          </p>
        </div>

        <form onSubmit={entrar} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#3d3028]">
              E-mail
            </label>

            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Seu e-mail"
              className="w-full rounded-lg border border-[#dfd2bd] px-4 py-3 text-sm outline-none transition focus:border-[#a3844f]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#3d3028]">
              Senha
            </label>

            <input
              type="password"
              required
              autoComplete="current-password"
              value={senha}
              onChange={(event) => setSenha(event.target.value)}
              placeholder="Sua senha"
              className="w-full rounded-lg border border-[#dfd2bd] px-4 py-3 text-sm outline-none transition focus:border-[#a3844f]"
            />
          </div>

          {erro && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {erro}
            </p>
          )}

          <div className="rounded-xl border border-[#dfd2bd] bg-[#fdfbf8] p-4 text-sm text-[#6f5937]">
            <strong className="block">Acesso demonstrativo — somente leitura</strong>
            <span className="mt-2 block">E-mail: visitante@monizejoias.com</span>
            <span className="block">Senha: MonizeLeitura#2026</span>
          </div>

          <button
            type="submit"
            disabled={carregando}
            className="w-full rounded-lg bg-[#a3844f] px-5 py-3 font-medium text-white transition hover:bg-[#896c3d] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {carregando ? "Entrando..." : "Entrar no painel"}
          </button>
        </form>

        <a
          href="/"
          className="mt-7 block text-center text-sm text-[#82766b] transition hover:text-[#a3844f]"
        >
          Voltar para a loja
        </a>
      </section>
    </main>
  );
}
