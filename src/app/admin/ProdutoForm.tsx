
"use client";

import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useRouter } from "next/navigation";

export default function ProdutoForm() {
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [categoria, setCategoria] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [ativo, setAtivo] = useState(true);
  const [destaque, setDestaque] = useState(false);
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!preview) return;

    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  function selecionarImagem(event: ChangeEvent<HTMLInputElement>) {
    const imagem = event.target.files?.[0];

    setMensagem("");
    setErro("");

    if (!imagem) return;

    if (!["image/png", "image/jpeg"].includes(imagem.type)) {
      setArquivo(null);
      setPreview("");
      setErro("Selecione uma imagem PNG, JPG ou JPEG.");
      event.target.value = "";
      return;
    }

    if (imagem.size === 0 || imagem.size > 5 * 1024 * 1024) {
      setArquivo(null);
      setPreview("");
      setErro("A imagem deve ter no máximo 5 MB e não pode estar vazia.");
      event.target.value = "";
      return;
    }

    setArquivo(imagem);
    setPreview(URL.createObjectURL(imagem));
  }

  async function cadastrarProduto(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formulario = event.currentTarget;

    setErro("");
    setMensagem("");

    if (!arquivo) {
      setErro("Selecione uma imagem para o produto.");
      return;
    }

    if (destaque && !ativo) {
      setErro("Somente produtos ativos podem ser destacados.");
      return;
    }

    try {
      setCarregando(true);

      // Envia a imagem ao Cloudinary.
      const dadosImagem = new FormData();
      dadosImagem.append("imagem", arquivo);

      const respostaUpload = await fetch("/api/upload", {
        method: "POST",
        body: dadosImagem,
      });

      const resultadoUpload = await respostaUpload.json();

      if (!respostaUpload.ok) {
        throw new Error(
          resultadoUpload.erro || "Erro ao enviar imagem."
        );
      }

      // Cadastra o produto no Neon.
      const respostaProduto = await fetch("/api/produtos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome,
          categoria,
          descricao,
          preco,
          ativo,
          destaque,
          imagem: resultadoUpload.imagem,
        }),
      });

      const resultadoProduto = await respostaProduto.json();

      if (!respostaProduto.ok) {
        throw new Error(
          resultadoProduto.erro || "Erro ao cadastrar produto."
        );
      }

      formulario.reset();

      setNome("");
      setCategoria("");
      setDescricao("");
      setPreco("");
      setAtivo(true);
      setDestaque(false);
      setArquivo(null);
      setPreview("");

      setMensagem("Produto cadastrado com sucesso!");

      router.refresh();
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Não foi possível cadastrar o produto."
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="mt-8 rounded-2xl border border-[#dfd2bd] bg-white p-7">
      <h3 className="font-serif text-2xl text-[#3d3028]">
        Adicionar novo produto
      </h3>

      <p className="mt-2 text-sm text-[#82766b]">
        Cadastre uma nova joia para sua coleção.
      </p>

      <form onSubmit={cadastrarProduto} className="mt-6 space-y-5">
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
              placeholder="Ex.: Colar Elegance"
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
            placeholder="Descreva os detalhes do produto..."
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
            placeholder="89.90"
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
            required
            className="w-full rounded-lg border border-[#dfd2bd] bg-white p-3 text-sm text-[#82766b] file:mr-4 file:rounded-lg file:border-0 file:bg-[#f5f0e8] file:px-4 file:py-2 file:text-sm file:font-medium file:text-[#8b7047]"
          />

          <p className="mt-2 text-xs text-[#82766b]">
            Formatos PNG, JPG e JPEG. Tamanho máximo: 5 MB.
          </p>

          {preview && (
            <div className="mt-4">
              <p className="mb-2 text-sm text-[#82766b]">
                Pré-visualização:
              </p>

              <img
                src={preview}
                alt="Pré-visualização do produto"
                className="h-40 w-40 rounded-xl border border-[#dfd2bd] object-cover"
              />
            </div>
          )}
        </div>

        {/* STATUS DO PRODUTO */}
        <div className="space-y-4 rounded-xl border border-[#eee5d9] bg-[#fdfbf8] p-4">
          <label className="flex items-center gap-3 text-sm text-[#3d3028]">
            <input
              type="checkbox"
              checked={ativo}
              onChange={(e) => {
                const novoStatus = e.target.checked;

                setAtivo(novoStatus);

                if (!novoStatus) {
                  setDestaque(false);
                }
              }}
              className="h-4 w-4 accent-[#a3844f]"
            />

            Produto ativo na loja
          </label>

          <div className="border-t border-[#eee5d9] pt-4">
            <label className="flex items-start gap-3 text-sm text-[#3d3028]">
              <input
                type="checkbox"
                checked={destaque}
                disabled={!ativo}
                onChange={(e) => setDestaque(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#a3844f] disabled:cursor-not-allowed"
              />

              <span>
                <strong className="font-medium">
                  Destacar na página inicial
                </strong>

                <span className="mt-1 block text-xs text-[#82766b]">
                  Selecione esta opção para exibir o produto entre os quatro
                  destaques da loja.
                </span>
              </span>
            </label>
          </div>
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

        <button
          type="submit"
          disabled={carregando}
          className="rounded-lg bg-[#a3844f] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#8b7047] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {carregando ? "Cadastrando produto..." : "Cadastrar produto"}
        </button>
      </form>
    </div>
  );
}
