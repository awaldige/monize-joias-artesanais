
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type ProdutoExclusaoProps = {
  id: string;
  nome: string;
};

export default function ProdutoExclusao({
  id,
  nome,
}: ProdutoExclusaoProps) {
  const router = useRouter();

  const [aberto, setAberto] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  async function excluirProduto() {
    try {
      setCarregando(true);
      setErro("");

      const resposta = await fetch(`/api/produtos/${id}`, {
        method: "DELETE",
      });

      const resultado = await resposta.json();

      if (!resposta.ok) {
        throw new Error(
          resultado.erro || "Não foi possível excluir o produto."
        );
      }

      setAberto(false);
      router.refresh();
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Não foi possível excluir o produto."
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="w-full sm:w-auto">
      <button
        type="button"
        onClick={() => {
          setErro("");
          setAberto(true);
        }}
        className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50"
      >
        Excluir
      </button>

      {aberto && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-xl">
            <h3 className="font-serif text-2xl text-[#3d3028]">
              Excluir produto?
            </h3>

            <p className="mt-4 text-sm leading-6 text-[#82766b]">
              Tem certeza de que deseja excluir{" "}
              <strong className="text-[#3d3028]">{nome}</strong>?
            </p>

            <p className="mt-2 text-xs text-red-600">
              Essa ação removerá permanentemente o produto do banco de dados.
            </p>

            {erro && (
              <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {erro}
              </div>
            )}

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                disabled={carregando}
                onClick={() => setAberto(false)}
                className="rounded-lg border border-[#dfd2bd] px-5 py-3 text-sm text-[#3d3028] transition hover:bg-[#f5f0e8] disabled:opacity-60"
              >
                Cancelar
              </button>

              <button
                type="button"
                disabled={carregando}
                onClick={excluirProduto}
                className="rounded-lg bg-red-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {carregando ? "Excluindo..." : "Sim, excluir"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
