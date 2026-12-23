"use client";

import { useEffect, useState } from "react";

type Produto = {
  id: string;
  nome: string;
  categoria: string;
  preco: string;
  descricao: string;
  imagem: string;
  destaque: boolean;
};

type EtapaCompra = "detalhes" | "atendimento" | "pagamento" | "confirmado";
type FormaPagamento = "pix" | "cartao";

const categorias = ["Todas", "Colares", "Brincos", "Pulseiras", "Anéis"];

function formatarPreco(preco: string) {
  const valor = Number(preco);
  if (!Number.isFinite(valor)) return `R$ ${preco}`;
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function Ornamento() {
  return (
    <div className="flex items-center justify-center gap-3 text-[#a77b45]">
      <span className="h-px w-10 bg-[#b99a70]" />
      <span className="text-xl">✧</span>
      <span className="h-px w-10 bg-[#b99a70]" />
    </div>
  );
}

function IconeWhatsApp() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.52 2 2.03 6.49 2.03 12.01c0 1.77.46 3.49 1.34 5L2 22l5.13-1.34a9.96 9.96 0 0 0 4.9 1.28h.01c5.52 0 10.01-4.49 10.01-10.01A9.94 9.94 0 0 0 12.04 2Zm0 18.24a8.3 8.3 0 0 1-4.23-1.16l-.3-.18-3.05.8.81-2.97-.2-.31a8.22 8.22 0 1 1 6.97 3.82Zm4.52-6.16c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.3.19-.55.06-.25-.13-1.06-.39-2.02-1.24-.75-.67-1.25-1.5-1.4-1.75-.15-.25-.02-.39.11-.52.11-.11.25-.3.38-.45.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.87-.2-.49-.41-.42-.57-.43h-.49c-.17 0-.45.06-.68.32-.23.25-.89.87-.89 2.12 0 1.25.91 2.46 1.04 2.63.13.17 1.79 2.73 4.34 3.83.61.26 1.08.42 1.45.54.61.19 1.17.16 1.61.1.49-.07 1.48-.61 1.69-1.2.21-.59.21-1.1.15-1.2-.06-.11-.23-.17-.49-.3Z" />
    </svg>
  );
}

export default function ColecaoPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todas");
  const [produtoSelecionado, setProdutoSelecionado] = useState<Produto | null>(null);
  const [etapaCompra, setEtapaCompra] = useState<EtapaCompra>("detalhes");
  const [formaPagamento, setFormaPagamento] = useState<FormaPagamento | null>(null);

  function abrirProduto(produto: Produto) {
    setProdutoSelecionado(produto);
    setEtapaCompra("detalhes");
    setFormaPagamento(null);
  }

  function fecharModal() {
    setProdutoSelecionado(null);
    setEtapaCompra("detalhes");
    setFormaPagamento(null);
  }

  useEffect(() => {
    const parametros = new URLSearchParams(window.location.search);
    const categoria = parametros.get("categoria");
    const categoriasValidas = ["Colares", "Brincos", "Pulseiras", "Anéis"];

    if (categoria && categoriasValidas.includes(categoria)) {
      setCategoriaSelecionada(categoria);
    }
  }, []);

  useEffect(() => {
    async function carregarProdutos() {
      try {
        setCarregando(true);
        setErro("");

        const resposta = await fetch("/api/produtos", { cache: "no-store" });
        if (!resposta.ok) {
          throw new Error("Não foi possível carregar a coleção.");
        }

        const dados: Produto[] = await resposta.json();
        if (!Array.isArray(dados)) {
          throw new Error("A resposta dos produtos é inválida.");
        }

        setProdutos(dados);
      } catch (erro) {
        console.error("Erro ao carregar coleção:", erro);
        setErro(
          erro instanceof Error
            ? erro.message
            : "Não foi possível carregar a coleção."
        );
      } finally {
        setCarregando(false);
      }
    }

    carregarProdutos();
  }, []);

  useEffect(() => {
    if (!produtoSelecionado) return;

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function fecharComEsc(evento: KeyboardEvent) {
      if (evento.key === "Escape") fecharModal();
    }

    window.addEventListener("keydown", fecharComEsc);
    return () => {
      document.body.style.overflow = overflowAnterior;
      window.removeEventListener("keydown", fecharComEsc);
    };
  }, [produtoSelecionado]);

  const produtosFiltrados =
    categoriaSelecionada === "Todas"
      ? produtos
      : produtos.filter((produto) => produto.categoria === categoriaSelecionada);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f4eee3] text-[#39291f]">
      <div className="bg-[#38251f] px-4 py-3 text-center text-[9px] tracking-[0.32em] text-[#e8d4b5] md:text-[10px]">
        ✧ &nbsp; ELEGÂNCIA ATEMPORAL • JOIAS COM PERSONALIDADE &nbsp; ✧
      </div>

      <header className="border-b border-[#c9b99e] bg-[#f8f3e9]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-7 md:flex-row">
          <a href="/" className="text-center">
            <span className="block font-serif text-4xl tracking-[0.16em] text-[#39251d]">MONIZE</span>
            <span className="mt-1 block text-[9px] tracking-[0.48em] text-[#a17c50]">JOIAS ARTESANAIS</span>
          </a>

          <nav className="flex flex-wrap justify-center gap-5 text-[10px] tracking-[0.15em] text-[#5b493a] md:gap-8">
            <a href="/" className="transition hover:text-[#a17c50]">INÍCIO</a>
            <a href="/colecao" className="border-b border-[#a17c50] pb-1 text-[#a17c50]">COLEÇÃO COMPLETA</a>
            <a href="/#essencia" className="transition hover:text-[#a17c50]">NOSSA HISTÓRIA</a>
            <a href="/#contato" className="transition hover:text-[#a17c50]">CONTATO</a>
          </nav>

          <a href="/" className="border border-[#806044] px-6 py-3 text-[9px] tracking-[0.2em] text-[#493326] transition hover:bg-[#493326] hover:text-[#f8f3e9]">
            VOLTAR AO INÍCIO
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#e9dfcf] px-6 py-20 md:py-28">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#c9b99e]/60" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-[#c9b99e]/50" />
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="text-[9px] tracking-[0.35em] text-[#987047]">MONIZE JOIAS ARTESANAIS</span>
          <h1 className="mt-6 font-serif text-5xl font-normal text-[#39251d] md:text-7xl">
            Nossa coleção
            <span className="mt-2 block italic text-[#a17b50]">completa.</span>
          </h1>
          <div className="my-7"><Ornamento /></div>
          <p className="mx-auto max-w-xl text-sm leading-8 text-[#756052] md:text-base">
            Explore nossas peças e descubra detalhes especiais que combinam delicadeza,
            elegância e personalidade. Encontre sua próxima joia favorita.
          </p>
          <p className="mt-8 text-[9px] tracking-[0.25em] text-[#987047]">
            {carregando
              ? "CARREGANDO COLEÇÃO..."
              : erro
                ? "COLEÇÃO INDISPONÍVEL"
                : `${produtos.length} ${produtos.length === 1 ? "PEÇA DISPONÍVEL" : "PEÇAS DISPONÍVEIS"}`}
          </p>
        </div>
      </section>

      <div className="border-y border-[#bda98d] bg-[#493326] px-4 py-5 text-center text-[9px] tracking-[0.3em] text-[#ead8bd] md:text-[10px]">
        JOIAS COM IDENTIDADE &nbsp; ✧ &nbsp; DETALHES QUE ENCANTAM &nbsp; ✧ &nbsp; FEITAS COM CARINHO
      </div>

      <section className="bg-[#f8f3e9] px-5 py-20 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-[9px] tracking-[0.35em] text-[#a17c50]">DESCUBRA SEU ESTILO</span>
            <h2 className="mt-4 font-serif text-4xl text-[#39251d] md:text-5xl">Encontre sua peça especial</h2>
            <div className="mt-6"><Ornamento /></div>
            <p className="mt-5 text-[10px] tracking-[0.18em] text-[#987047]">
              {carregando
                ? "CARREGANDO..."
                : erro
                  ? " "
                  : `${produtosFiltrados.length} ${produtosFiltrados.length === 1 ? "PEÇA" : "PEÇAS"} • ${categoriaSelecionada.toUpperCase()}`}
            </p>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {categorias.map((categoria) => (
              <button
                key={categoria}
                type="button"
                onClick={() => setCategoriaSelecionada(categoria)}
                aria-pressed={categoriaSelecionada === categoria}
                className={`min-w-24 border px-5 py-3 text-[9px] tracking-[0.15em] transition duration-300 ${
                  categoriaSelecionada === categoria
                    ? "border-[#493326] bg-[#493326] text-[#f8f0e3]"
                    : "border-[#c9b99e] bg-transparent text-[#493326] hover:border-[#98764f] hover:bg-[#ede2d1]"
                }`}
              >
                {categoria.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-3 md:gap-7 lg:grid-cols-4">
            {carregando && (
              <p className="col-span-full py-16 text-center font-serif text-lg text-[#806044]">Carregando nossa coleção...</p>
            )}

            {erro && (
              <div className="col-span-full py-16 text-center">
                <p className="text-sm text-red-700">{erro}</p>
                <button type="button" onClick={() => window.location.reload()} className="mt-5 border-b border-[#987047] pb-1 text-[9px] tracking-[0.16em] text-[#806044]">
                  TENTAR NOVAMENTE
                </button>
              </div>
            )}

            {!carregando && !erro && produtos.length === 0 && (
              <p className="col-span-full py-16 text-center text-sm text-[#806044]">
                Nossa coleção está sendo preparada. Em breve teremos novas peças disponíveis.
              </p>
            )}

            {!carregando && !erro && produtos.length > 0 && produtosFiltrados.length === 0 && (
              <p className="col-span-full py-16 text-center text-sm text-[#806044]">Nenhuma peça encontrada nesta categoria.</p>
            )}

            {!carregando && !erro && produtosFiltrados.map((produto, index) => (
              <article key={produto.id} className="group border border-[#d3c1a7] bg-[#f4eee3] p-2 transition duration-500 hover:-translate-y-2 hover:shadow-xl">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#e4d8c6]">
                  <img src={produto.imagem} alt={produto.nome} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <span className="absolute left-2 top-2 bg-[#493326] px-3 py-2 text-[8px] tracking-[0.15em] text-[#f8f0e3]">
                    PEÇA {String(index + 1).padStart(2, "0")}
                  </span>
                  {produto.destaque && (
                    <span className="absolute bottom-3 right-3 border border-[#b99a70] bg-[#493326] px-3 py-2 text-[8px] font-medium tracking-[0.15em] text-[#f8f0e3] shadow-md">
                      ✧ DESTAQUE
                    </span>
                  )}
                </div>

                <div className="px-3 pb-4 pt-5 text-center">
                  <p className="text-[9px] tracking-[0.22em] text-[#a17c50]">{produto.categoria.toUpperCase()}</p>
                  <h3 className="mt-3 font-serif text-lg text-[#39251d] md:text-xl">{produto.nome}</h3>
                  <p className="mt-3 min-h-10 text-[11px] leading-5 text-[#806d5c]">{produto.descricao}</p>
                  <div className="mx-auto my-4 h-px w-10 bg-[#c2a47d]" />
                  <p className="text-[8px] tracking-[0.2em] text-[#a17c50]">VALOR DA PEÇA</p>
                  <p className="mt-1 font-serif text-xl text-[#493326]">{formatarPreco(produto.preco)}</p>
                  <button type="button" onClick={() => abrirProduto(produto)} className="mt-5 flex w-full items-center justify-center gap-2 bg-[#493326] px-2 py-3 text-[8px] tracking-[0.12em] text-[#f8f0e3] transition hover:bg-[#8b6844] md:text-[9px]">
                    <IconeWhatsApp />
                    TENHO INTERESSE
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#e9dfcf] px-6 py-20">
        <div className="mx-auto max-w-5xl border border-[#bda98d] bg-[#f4eee3]/70 px-6 py-14 text-center sm:px-10 md:px-16">
          <span className="text-[9px] tracking-[0.35em] text-[#987047]">MONIZE JOIAS ARTESANAIS</span>
          <div className="mt-5"><Ornamento /></div>
          <h2 className="mt-6 font-serif text-3xl text-[#39251d] md:text-5xl">A beleza está nos detalhes.</h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#756052]">
            Continue explorando e encontre peças que expressam sua personalidade.
          </p>
          <a href="/" className="mt-9 inline-flex min-h-12 items-center justify-center gap-5 border border-[#493326] bg-[#493326] px-8 py-4 text-[9px] tracking-[0.2em] text-[#f8f0e3] transition duration-300 hover:bg-[#806044]">
            VOLTAR À PÁGINA INICIAL <span className="text-base">→</span>
          </a>
        </div>
      </section>

      <footer className="bg-[#38251f] px-6 pb-8 pt-12 text-[#f2e5d1]">
        <div className="mx-auto grid max-w-7xl gap-8 border-b border-[#806044]/60 pb-9 text-center md:grid-cols-2 md:items-center md:text-left">
          <div>
            <a href="/" className="inline-block">
              <span className="block font-serif text-3xl tracking-[0.2em]">MONIZE</span>
              <span className="mt-2 block text-[9px] tracking-[0.4em] text-[#c4a77e]">JOIAS ARTESANAIS</span>
            </a>
          </div>
          <div className="md:text-right">
            <p className="font-serif text-lg italic text-[#d8c09e]">Beleza que atravessa o tempo.</p>
            <p className="mt-2 text-[9px] tracking-[0.12em] text-[#a9947c]">ELEGÂNCIA • DELICADEZA • PERSONALIDADE</p>
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 pt-7 text-center sm:flex-row">
          <p className="text-[10px] text-[#c4a77e]">Projeto demonstrativo desenvolvido por AW TECHNOLOGY.</p>
          <p className="text-[10px] text-[#a9947c]">© 2026 Monize Joias Artesanais.</p>
          <a href="/" className="inline-flex items-center gap-2 border-b border-[#806044] pb-1 text-[9px] tracking-[0.16em] text-[#d5c1a5] transition hover:text-white">
            VOLTAR AO INÍCIO <span className="text-sm">↑</span>
          </a>
        </div>
      </footer>

      {produtoSelecionado && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#211711]/80 p-3 backdrop-blur-sm sm:p-4"
          onClick={fecharModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Detalhes de ${produtoSelecionado.nome}`}
            onClick={(evento) => evento.stopPropagation()}
            className="relative my-auto grid max-h-[94vh] w-full max-w-4xl grid-cols-1 overflow-y-auto overflow-x-hidden border border-[#b99a70] bg-[#f8f3e9] md:max-h-[90vh] md:grid-cols-2"
          >
            <button
              type="button"
              onClick={fecharModal}
              aria-label="Fechar"
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center border border-[#b99a70] bg-[#f8f3e9] text-xl text-[#493326] transition hover:bg-[#493326] hover:text-white"
            >
              ×
            </button>

            <div className="min-h-[220px] bg-[#e4d8c6] sm:min-h-[300px] md:min-h-[560px]">
              <img
                src={produtoSelecionado.imagem}
                alt={produtoSelecionado.nome}
                className="h-full min-h-[220px] w-full object-cover sm:min-h-[300px] md:min-h-[560px]"
              />
            </div>

            <div className="flex flex-col justify-center px-6 py-10 sm:px-9 md:px-10">
              <span className="text-[9px] tracking-[0.35em] text-[#a17c50]">MONIZE JOIAS ARTESANAIS</span>
              <div className="my-5"><Ornamento /></div>

              {etapaCompra === "detalhes" && (
                <>
                  <p className="text-[10px] tracking-[0.25em] text-[#a17c50]">{produtoSelecionado.categoria.toUpperCase()}</p>
                  <h2 className="mt-4 font-serif text-3xl text-[#39251d] md:text-4xl">{produtoSelecionado.nome}</h2>
                  <p className="mt-5 text-sm leading-8 text-[#756052]">{produtoSelecionado.descricao}</p>
                  <div className="my-6 h-px w-full bg-[#d3c1a7]" />
                  <span className="text-[9px] tracking-[0.2em] text-[#a17c50]">VALOR DA PEÇA</span>
                  <p className="mt-2 font-serif text-3xl text-[#493326]">{formatarPreco(produtoSelecionado.preco)}</p>
                  <button type="button" onClick={() => setEtapaCompra("atendimento")} className="mt-8 flex w-full items-center justify-center gap-3 bg-[#493326] px-5 py-4 text-[9px] tracking-[0.15em] text-[#f8f0e3] transition hover:bg-[#806044]">
                    <IconeWhatsApp /> TENHO INTERESSE NESTA PEÇA
                  </button>
                </>
              )}

              {etapaCompra === "atendimento" && (
                <>
                  <p className="text-[9px] tracking-[0.25em] text-[#a17c50]">CONVERSA DEMONSTRATIVA</p>
                  <h2 className="mt-3 font-serif text-3xl text-[#39251d]">Vamos conhecer sua escolha.</h2>
                  <div className="mt-6 border border-[#d3c1a7] bg-[#f1e8d9] p-5">
                    <p className="text-xs leading-6 text-[#756052]">Olá! Tenho interesse nesta joia:</p>
                    <p className="mt-4 text-sm font-semibold text-[#493326]">{produtoSelecionado.nome}</p>
                    <p className="mt-1 text-xs text-[#806d5c]">Categoria: {produtoSelecionado.categoria}</p>
                    <p className="mt-2 font-serif text-xl text-[#493326]">{formatarPreco(produtoSelecionado.preco)}</p>
                  </div>
                  <p className="mt-5 text-xs leading-6 text-[#806d5c]">
                    Esta é uma simulação de atendimento. Nenhuma mensagem será enviada pelo WhatsApp.
                  </p>
                  <button type="button" onClick={() => setEtapaCompra("pagamento")} className="mt-6 w-full bg-[#493326] px-5 py-4 text-[9px] tracking-[0.14em] text-[#f8f0e3] transition hover:bg-[#806044]">
                    CONTINUAR PARA PAGAMENTO DEMONSTRATIVO
                  </button>
                  <button type="button" onClick={() => setEtapaCompra("detalhes")} className="mt-4 text-[9px] tracking-[0.16em] text-[#806044] underline underline-offset-4">
                    VOLTAR AOS DETALHES
                  </button>
                </>
              )}

              {etapaCompra === "pagamento" && (
                <>
                  <p className="text-[9px] tracking-[0.25em] text-[#a17c50]">FINALIZAÇÃO DEMONSTRATIVA</p>
                  <h2 className="mt-3 font-serif text-3xl text-[#39251d]">Forma de pagamento</h2>
                  <div className="mt-5 border border-[#d3c1a7] bg-[#f1e8d9] p-4">
                    <p className="text-[9px] tracking-[0.18em] text-[#987047]">RESUMO DO PEDIDO</p>
                    <p className="mt-2 text-sm text-[#493326]">{produtoSelecionado.nome}</p>
                    <p className="mt-1 font-serif text-2xl text-[#493326]">{formatarPreco(produtoSelecionado.preco)}</p>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      aria-pressed={formaPagamento === "pix"}
                      onClick={() => setFormaPagamento("pix")}
                      className={`border p-4 text-left transition ${formaPagamento === "pix" ? "border-[#493326] bg-[#ede0cc]" : "border-[#d3c1a7] bg-transparent hover:bg-[#f1e8d9]"}`}
                    >
                      <span className="block text-sm font-semibold text-[#493326]">◇ PIX</span>
                      <span className="mt-1 block text-[10px] text-[#806d5c]">Pagamento instantâneo</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={formaPagamento === "cartao"}
                      onClick={() => setFormaPagamento("cartao")}
                      className={`border p-4 text-left transition ${formaPagamento === "cartao" ? "border-[#493326] bg-[#ede0cc]" : "border-[#d3c1a7] bg-transparent hover:bg-[#f1e8d9]"}`}
                    >
                      <span className="block text-sm font-semibold text-[#493326]">▤ Cartão</span>
                      <span className="mt-1 block text-[10px] text-[#806d5c]">Crédito ou débito</span>
                    </button>
                  </div>

                  {formaPagamento === "pix" && (
                    <div className="mt-5 border border-[#d3c1a7] bg-white/60 p-4 text-center">
                      <div className="mx-auto flex h-28 w-28 items-center justify-center border-4 border-dashed border-[#b99a70] bg-[#f8f3e9] text-4xl text-[#806044]">◇</div>
                      <p className="mt-3 text-xs font-semibold text-[#493326]">QR Code ilustrativo</p>
                      <p className="mt-1 text-[10px] leading-5 text-[#806d5c]">Nenhum código PIX real foi gerado.</p>
                    </div>
                  )}

                  {formaPagamento === "cartao" && (
                    <div className="mt-5 border border-[#d3c1a7] bg-white/60 p-4">
                      <p className="text-xs font-semibold text-[#493326]">Cartão de demonstração</p>
                      <div className="mt-3 space-y-2">
                        <div className="border border-[#d3c1a7] bg-[#f8f3e9] px-3 py-3 text-xs text-[#a18b75]">Número do cartão (exemplo)</div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="border border-[#d3c1a7] bg-[#f8f3e9] px-3 py-3 text-xs text-[#a18b75]">Validade</div>
                          <div className="border border-[#d3c1a7] bg-[#f8f3e9] px-3 py-3 text-xs text-[#a18b75]">CVV</div>
                        </div>
                      </div>
                      <p className="mt-3 text-[10px] leading-5 text-[#806d5c]">Campos ilustrativos. Não informe dados de cartão.</p>
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={!formaPagamento}
                    onClick={() => setEtapaCompra("confirmado")}
                    className="mt-6 w-full bg-[#493326] px-5 py-4 text-[9px] tracking-[0.15em] text-[#f8f0e3] transition hover:bg-[#806044] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    SIMULAR PAGAMENTO
                  </button>
                  <button type="button" onClick={() => { setEtapaCompra("atendimento"); setFormaPagamento(null); }} className="mt-4 text-[9px] tracking-[0.16em] text-[#806044] underline underline-offset-4">
                    VOLTAR AO ATENDIMENTO
                  </button>
                </>
              )}

              {etapaCompra === "confirmado" && (
                <div className="py-3 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#b99a70] bg-[#ede0cc] text-3xl text-[#806044]">✓</div>
                  <p className="mt-5 text-[9px] tracking-[0.25em] text-[#a17c50]">SIMULAÇÃO CONCLUÍDA</p>
                  <h2 className="mt-3 font-serif text-3xl text-[#39251d]">Pagamento aprovado!</h2>
                  <p className="mt-5 text-sm leading-7 text-[#756052]">
                    Sua demonstração para <strong>{produtoSelecionado.nome}</strong> foi concluída.
                  </p>
                  <p className="mt-3 font-serif text-2xl text-[#493326]">{formatarPreco(produtoSelecionado.preco)}</p>
                  <p className="mt-5 border border-[#d3c1a7] bg-[#f1e8d9] p-4 text-[11px] leading-6 text-[#806d5c]">
                    Forma selecionada: {formaPagamento === "pix" ? "PIX" : "Cartão"}. Esta confirmação é fictícia: nenhuma cobrança, transferência ou transação financeira foi realizada.
                  </p>
                  <button type="button" onClick={fecharModal} className="mt-7 w-full bg-[#493326] px-5 py-4 text-[9px] tracking-[0.15em] text-[#f8f0e3] transition hover:bg-[#806044]">
                    CONCLUIR DEMONSTRAÇÃO
                  </button>
                </div>
              )}

              <p className="mt-6 text-center text-[9px] leading-5 text-[#a18b75]">
                Projeto demonstrativo — produtos, atendimento e pagamentos ilustrativos.
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
