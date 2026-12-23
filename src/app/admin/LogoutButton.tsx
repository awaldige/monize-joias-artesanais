
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  const [carregando, setCarregando] = useState(false);

  async function sair() {
    if (carregando) return;

    setCarregando(true);

    try {
      const resposta = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      if (!resposta.ok) {
        throw new Error("Não foi possível encerrar a sessão.");
      }

      router.replace("/admin/login");
      router.refresh();
    } catch (erro) {
      console.error("Erro ao sair:", erro);
      alert("Não foi possível sair do painel. Tente novamente.");
      setCarregando(false);
    }
  }

  return (
    <button
      type="button"
      onClick={sair}
      disabled={carregando}
      className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#B99A62] px-4 py-2 text-sm font-medium text-[#8A6D3B] transition hover:bg-[#B99A62] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
    >
      {carregando ? "Saindo..." : "Sair"}
    </button>
  );
}
