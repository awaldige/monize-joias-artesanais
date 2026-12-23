
"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";

type ProdutoEdicaoProps = {
  produto: {
    id: string;
    nome: string;
    categoria: string;
    descricao: string;
    preco: string;
    imagem: string;
    ativo: boolean;
    destaque: boolean;
  };
};

export default function ProdutoEdicao({ produto }: ProdutoEdicaoProps) {
  const router = useRouter();

  const [aberto, setAberto] = useState(false);
  const [nome, setNome] = useState(produto.nome);
  const [categoria, setCategoria] = useState(produto.categoria);
  const [descricao, setDescricao] = useState(produto.descricao);
  const [preco, setPreco] = useState(produto.preco.replace(",", "."));
  const [ativo, setAtivo] = useState(produto.ativo);
  const [destaque, setDestaque] = useState(produto.destaque);
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [preview, setPreview] = useState(produto.imagem);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    if (!preview.startsWith("blob:")) return;

    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  function selecionarImagem(event: ChangeEvent<HTMLInputElement>) {
    const imagem = event.target.files?.[0];

    setErro("");
    setMensagem("");

    if (!imagem) return;

    if (!["image/png", "image/jpeg"].includes(imagem.type)) {
      setArquivo(null);
      setPreview(produto.imagem);
      setErro("Selecione uma imagem PNG, JPG ou JPEG.");
      event.target.value = "";
      return;
    }

    if (imagem.size === 0 || imagem.size > 5 * 1024 * 1024) {
      setArquivo(null);
      setPreview(produto.imagem);
      setErro("A imagem deve ter no máximo 5 MB e não pode estar vazia.");
      event.target.value = "";
      return;
    }

    setArquivo(imagem);
    setPreview(URL.createObjectURL(imagem));
  }

  async function salvarAlteracoes(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErro("");
    setMensagem("");

    try {
      setCarregando(true);

      let imagemFinal = produto.imagem;

      if (arquivo) {
        const dadosImagem = new FormData();
        dadosImagem.append("imagem", arquivo);

        const respostaUpload = await fetch("/api/upload", {
          method: "POST",
          body: dadosImagem,
        });

        const resultadoUpload = await respostaUpload.json();

        if (!respostaUpload.ok) {
          throw new Error(resultadoUpload.erro || "Erro ao enviar imagem.");
        }

        imagemFinal = resultadoUpload.imagem;
      }

      const resposta = await fetch(`/api/produtos/${produto.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome,
          categoria,
          descricao,
          preco,
          imagem: imagemFinal,
          ativo,
          destaque: ativo && destaque,
        }),
      });

      const resultado = await resposta.json();

      if (!resposta.ok) {
        throw new Error(
          resultado.erro || "Não foi possível atualizar o produto."
        );
      }

      setMensagem("Produto atualizado com sucesso!");
      setArquivo(null);

      router.refresh();

      setTimeout(() => {
        setAberto(false);
        setMensagem("");
      }, 1000);
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Não foi possível atualizar o produto."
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
          setMensagem("");
          setAberto(!aberto);
        }}
        className="rounded-lg border border-[#a3844f] px-4 py-2 text-sm font-medium text-[#8b7047] transition hover:bg-[#f5f0e8]"
      >
        {aberto ? "Fechar edição" : "Editar"}
      </button>

      {aberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a3844f]">
                  Monize Joias Artesanais
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#3d3028]">
                  Editar produto
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setAberto(false)}
                className="rounded-lg px-3 py-2 text-sm text-[#82766b] hover:bg-[#f5f0e8]"
              >
                Fechar
              </button>
            </div>

            <form onSubmit={salvarAlteracoes} className="mt-6 space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#3d3028]">
                    Nome do produto
                  </label>
                  <input
                    type="text"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    maxLength={120}
                    required
                    className="w-full rounded-lg border border-[#dfd2bd] px-4 py-3 text-sm outline-none focus:border-[#a3844f]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#3d3028]">
                    Categoria
                  </label>
                  <select
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                    required
                    className="w-full rounded-lg border border-[#dfd2bd] bg-white px-4 py-3 text-sm outline-none focus:border-[#a3844f]"
                  >
                    <option value="">Selecione uma categoria</option>
                    <option value="Colares">Colares</option>
                    <option value="Brincos">Brincos</option>
                    <option value="Pulseiras">Pulseiras</option>
                    <option value="Anéis">Anéis</option>
                    <option value="Conjuntos">Conjuntos</option>
                    <option value="Outros">Outros</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#3d3028]">
                  Descrição
                </label>
                <textarea
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  maxLength={1000}
                  required
                  rows={3}
                  className="w-full rounded-lg border border-[#dfd2bd] px-4 py-3 text-sm outline-none focus:border-[#a3844f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#3d3028]">
                  Preço (R$)
                </label>
                <input
                  type="number"
                  value={preco}
                  onChange={(e) => setPreco(e.target.value)}
                  min="0.01"
                  max="99999999.99"
                  step="0.01"
                  required
                  className="w-full rounded-lg border border-[#dfd2bd] px-4 py-3 text-sm outline-none focus:border-[#a3844f]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#3d3028]">
                  Imagem do produto
                </label>
                <input
                  type="file"
                  accept=".png,.jpg,.jpeg,image/png,image/jpeg"
                  onChange={selecionarImagem}
                  className="w-full rounded-lg border border-[#dfd2bd] bg-white p-3 text-sm text-[#82766b] file:mr-4 file:rounded-lg file:border-0 file:bg-[#f5f0e8] file:px-4 file:py-2 file:text-sm file:font-medium file:text-[#8b7047]"
                />
                <p className="mt-2 text-xs text-[#82766b]">
                  Se não selecionar outra imagem, a atual será mantida. Máximo de 5 MB.
                </p>

                <img
                  src={preview}
                  alt="Imagem do produto"
                  className="mt-4 h-36 w-36 rounded-xl border border-[#dfd2bd] object-cover"
                />
              </div>

              <div className="space-y-3 rounded-xl border border-[#dfd2bd] bg-[#faf8f4] p-4">
                <label className="flex items-center gap-3 text-sm text-[#3d3028]">
                  <input
                    type="checkbox"
                    checked={ativo}
                    onChange={(e) => {
                      const novoEstado = e.target.checked;
                      setAtivo(novoEstado);

                      if (!novoEstado) {
                        setDestaque(false);
                      }
                    }}
                    className="h-4 w-4 accent-[#a3844f]"
                  />
                  Produto ativo na loja
                </label>

                <label className="flex items-center gap-3 text-sm text-[#3d3028]">
                  <input
                    type="checkbox"
                    checked={destaque}
                    disabled={!ativo}
                    onChange={(e) => setDestaque(e.target.checked)}
                    className="h-4 w-4 accent-[#a3844f] disabled:cursor-not-allowed"
                  />
                  <span>
                    <span className="block font-medium">
                      Exibir como produto em destaque
                    </span>
                    <span className="text-xs text-[#82766b]">
                      Os destaques aparecem na página inicial. Limite de quatro produtos.
                    </span>
                  </span>
                </label>
              </div>

              {erro && (
                <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  {erro}
                </div>
              )}

              {mensagem && (
                <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                  {mensagem}
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={carregando}
                  className="rounded-lg bg-[#a3844f] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#8b7047] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {carregando ? "Salvando..." : "Salvar alterações"}
                </button>

                <button
                  type="button"
                  onClick={() => setAberto(false)}
                  disabled={carregando}
                  className="rounded-lg border border-[#dfd2bd] px-6 py-3 text-sm text-[#3d3028] transition hover:bg-[#f5f0e8]"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
