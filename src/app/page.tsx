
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

const categorias = [
  { nome: "Colares", simbolo: "◇", numero: "01" },
  { nome: "Brincos", simbolo: "✧", numero: "02" },
  { nome: "Pulseiras", simbolo: "○", numero: "03" },
  { nome: "Anéis", simbolo: "♢", numero: "04" },
];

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

function Ornamento() {
  return (
    <div className="flex items-center justify-center gap-3 text-[#a77b45]">
      <span className="h-px w-10 bg-[#b99a70]" />
      <span className="text-xl">✧</span>
      <span className="h-px w-10 bg-[#b99a70]" />
    </div>
  );
}

export default function Home() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregandoProdutos, setCarregandoProdutos] = useState(true);
  const [erroProdutos, setErroProdutos] = useState("");

  const [produtoSelecionado, setProdutoSelecionado] =
    useState<Produto | null>(null);
  const [etapaCompra, setEtapaCompra] = useState<
    "detalhes" | "atendimento" | "pagamento" | "confirmado"
  >("detalhes");
  const [formaPagamento, setFormaPagamento] = useState<"pix" | "cartao" | null>(
    null
  );

  useEffect(() => {
    async function carregarProdutos() {
      try {
        setCarregandoProdutos(true);
        setErroProdutos("");

        const resposta = await fetch("/api/produtos", {
          cache: "no-store",
        });

        if (!resposta.ok) {
          throw new Error("Não foi possível carregar os produtos.");
        }

        const dados: Produto[] = await resposta.json();

        if (!Array.isArray(dados)) {
          throw new Error("A resposta dos produtos é inválida.");
        }

        setProdutos(dados);
      } catch (erro) {
        console.error("Erro ao carregar produtos:", erro);

        setErroProdutos(
          erro instanceof Error
            ? erro.message
            : "Não foi possível carregar os produtos."
        );
      } finally {
        setCarregandoProdutos(false);
      }
    }

    carregarProdutos();
  }, []);

  // Exibe somente os produtos ativos selecionados como destaque.
  // O limite de quatro também é aplicado na apresentação.
  const produtosEmDestaque = produtos
    .filter((produto) => produto.destaque)
    .slice(0, 4);

  return (
    <main
      id="inicio"
      className="min-h-screen overflow-hidden bg-[#f4eee3] text-[#39291f]"
    >
      {/* BARRA SUPERIOR */}
      <div className="bg-[#38251f] px-4 py-3 text-center text-[9px] tracking-[0.32em] text-[#e8d4b5] md:text-[10px]">
        ✧ &nbsp; ELEGÂNCIA ATEMPORAL • JOIAS COM PERSONALIDADE &nbsp; ✧
      </div>

      {/* CABEÇALHO */}
      <header className="border-b border-[#c9b99e] bg-[#f8f3e9]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-7 md:flex-row">
          <a href="#inicio" className="text-center">
            <span className="block font-serif text-4xl tracking-[0.16em] text-[#39251d]">
              MONIZE
            </span>
            <span className="mt-1 block text-[9px] tracking-[0.48em] text-[#a17c50]">
              JOIAS ARTESANAIS
            </span>
          </a>

          <nav className="flex flex-wrap justify-center gap-5 text-[10px] tracking-[0.15em] text-[#5b493a] md:gap-8">
            <a href="#inicio" className="transition hover:text-[#a17c50]">
              INÍCIO
            </a>

            <a href="/colecao" className="transition hover:text-[#a17c50]">
              COLEÇÃO COMPLETA
            </a>

            <a href="#essencia" className="transition hover:text-[#a17c50]">
              NOSSA HISTÓRIA
            </a>

            <a href="#contato" className="transition hover:text-[#a17c50]">
              CONTATO
            </a>
          </nav>

          <a
            href="/colecao"
            className="border border-[#806044] px-6 py-3 text-[9px] tracking-[0.2em] text-[#493326] transition hover:bg-[#493326] hover:text-[#f8f3e9]"
          >
            DESCOBRIR JOIAS
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#e9dfcf]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#c9b99e]/60" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border border-[#c9b99e]/50" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 md:grid-cols-2 md:gap-16 md:py-24 lg:py-28">
          <div className="relative z-10 py-2 md:py-8">
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-[#ad8a60]" />
              <span className="text-[9px] font-medium tracking-[0.35em] text-[#9b7448] md:text-[10px]">
                UMA COLEÇÃO ESPECIAL
              </span>
            </div>

            <h1 className="mt-7 max-w-xl font-serif text-5xl font-normal leading-[1.08] text-[#38251f] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
              O charme de
              <span className="mt-1 block italic text-[#a17b50]">
                ser única.
              </span>
            </h1>

            <div className="mt-7 flex items-center gap-3">
              <span className="h-px w-12 bg-[#b99a70]" />
              <span className="text-lg text-[#a17b50]">✧</span>
              <span className="h-px w-12 bg-[#b99a70]" />
            </div>

            <p className="mt-6 max-w-md text-sm leading-8 text-[#756052] md:text-base">
              Joias artesanais que celebram a beleza dos detalhes.
              Peças especiais, criadas para acompanhar histórias,
              momentos e personalidades.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="/colecao"
                className="inline-flex min-h-12 items-center justify-center gap-5 border border-[#493326] bg-[#493326] px-7 py-4 text-center text-[9px] tracking-[0.2em] text-[#f8f0e3] transition duration-300 hover:border-[#72543a] hover:bg-[#72543a]"
              >
                EXPLORAR COLEÇÃO
                <span className="text-base">→</span>
              </a>

              <a
                href="#essencia"
                className="inline-flex min-h-12 items-center justify-center border border-[#a98a61] px-7 py-4 text-center text-[9px] tracking-[0.2em] text-[#493326] transition duration-300 hover:bg-[#f8f3e9]"
              >
                CONHECER NOSSA ESSÊNCIA
              </a>
            </div>

            <div className="mt-11 flex flex-wrap items-center gap-4 border-t border-[#c9b99e] pt-6">
              <Ornamento />
              <span className="font-serif text-sm italic text-[#8c6c4b]">
                Beleza que atravessa o tempo
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg md:max-w-none">
            <div className="absolute -inset-3 border border-[#b79a74]" />
            <div className="absolute -inset-6 hidden border border-[#c9b99e] sm:block" />

            <div className="relative bg-[#d9c9b2] p-2.5 sm:p-3">
              <div className="relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1100&q=90"
                  alt="Composição elegante de joias"
                  className="h-[390px] w-full object-cover sm:h-[460px] md:h-[510px] lg:h-[560px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#211711]/65 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5 right-5 border border-[#f0e4d1]/60 bg-[#38251f]/90 px-4 py-5 text-center text-[#f7ead7] sm:bottom-7 sm:left-7 sm:right-7 sm:px-5">
                  <span className="text-[8px] tracking-[0.3em] sm:text-[9px]">
                    MONIZE JOIAS ARTESANAIS
                  </span>
                  <p className="mt-2 font-serif text-xl italic sm:text-2xl">
                    A beleza está nos detalhes.
                  </p>
                </div>
              </div>
            </div>

            <span className="absolute -right-8 top-8 hidden font-serif text-sm tracking-[0.2em] text-[#8b6b49] [writing-mode:vertical-rl] md:block">
              ELEGÂNCIA • PERSONALIDADE • DELICADEZA
            </span>

            <div className="absolute -bottom-7 -left-3 hidden border border-[#b79a74] bg-[#f8f3e9] px-5 py-3 shadow-sm sm:block md:-left-8">
              <p className="text-[8px] tracking-[0.25em] text-[#987047]">
                ESTILO ATEMPORAL
              </p>
              <p className="mt-1 font-serif text-sm italic text-[#493326]">
                Feito para encantar
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAIXA DECORATIVA */}
      <div className="border-y border-[#bda98d] bg-[#493326] px-4 py-5 text-center text-[9px] tracking-[0.3em] text-[#ead8bd] md:text-[10px]">
        JOIAS COM IDENTIDADE &nbsp; ✧ &nbsp; DETALHES QUE ENCANTAM
        &nbsp; ✧ &nbsp; FEITAS COM CARINHO
      </div>

      {/* CATEGORIAS */}
      <section className="bg-[#f8f3e9] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-[9px] tracking-[0.35em] text-[#a17c50]">
              DESCUBRA SEU ESTILO
            </span>
            <h2 className="mt-4 font-serif text-4xl text-[#39251d] md:text-5xl">
              Um detalhe especial
            </h2>
            <div className="mt-5">
              <Ornamento />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {categorias.map((categoria) => (
              <a
                key={categoria.nome}
                href={`/colecao?categoria=${encodeURIComponent(categoria.nome)}`}
                aria-label={`Ver todos os produtos da categoria ${categoria.nome}`}
                className="group relative border border-[#d8c8b1] bg-[#f4eee3] px-4 py-9 text-center transition duration-300 hover:-translate-y-1 hover:border-[#98764f] hover:bg-[#ede2d1]"
              >
                <span className="absolute left-3 top-3 text-[9px] tracking-[0.2em] text-[#b39773]">
                  {categoria.numero}
                </span>

                <span className="inline-block font-serif text-4xl text-[#9b774e] transition group-hover:scale-110">
                  {categoria.simbolo}
                </span>

                <p className="mt-4 text-[10px] tracking-[0.22em] text-[#493326]">
                  {categoria.nome.toUpperCase()}
                </p>

                <div className="mx-auto mt-5 h-px w-8 bg-[#b99a70] transition-all group-hover:w-14" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUTOS EM DESTAQUE */}
      <section id="colecao" className="bg-[#e9dfcf] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center">
            <span className="text-[9px] tracking-[0.35em] text-[#987047]">
              CURADORIA MONIZE
            </span>

            <h2 className="mt-4 font-serif text-4xl text-[#39251d] md:text-5xl">
              Peças em destaque
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-[#756052]">
              Uma seleção especial de peças escolhidas para apresentar
              a essência da Monize Joias Artesanais.
            </p>

            <div className="mt-6">
              <Ornamento />
            </div>

            <p className="mt-5 text-[10px] tracking-[0.18em] text-[#987047]">
              PEÇAS SELECIONADAS
              {" • "}
              {produtosEmDestaque.length}{" "}
              {produtosEmDestaque.length === 1 ? "PEÇA" : "PEÇAS"}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-7">
            {carregandoProdutos && (
              <p className="col-span-full py-12 text-center font-serif text-lg text-[#806044]">
                Carregando nossas peças especiais...
              </p>
            )}

            {erroProdutos && (
              <div className="col-span-full py-12 text-center">
                <p className="text-sm text-red-700">{erroProdutos}</p>
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-4 border-b border-[#987047] pb-1 text-[9px] tracking-[0.16em] text-[#806044]"
                >
                  TENTAR NOVAMENTE
                </button>
              </div>
            )}

            {!carregandoProdutos &&
              !erroProdutos &&
              produtosEmDestaque.length === 0 && (
                <p className="col-span-full py-12 text-center text-sm text-[#806044]">
                  Nenhuma peça foi selecionada para destaque no momento.
                </p>
              )}

            {!carregandoProdutos &&
              !erroProdutos &&
              produtosEmDestaque.map((produto) => (
                <article
                  key={produto.id}
                  className="group border border-[#d3c1a7] bg-[#f8f3e9] p-2 transition duration-500 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#e4d8c6]">
                    <img
                      src={produto.imagem}
                      alt={produto.nome}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <span className="absolute left-2 top-2 bg-[#493326] px-3 py-2 text-[8px] tracking-[0.15em] text-[#f8f0e3]">
                      ✧ DESTAQUE
                    </span>
                  </div>

                  <div className="px-3 pb-4 pt-5 text-center">
                    <p className="text-[9px] tracking-[0.22em] text-[#a17c50]">
                      {produto.categoria.toUpperCase()}
                    </p>

                    <h3 className="mt-3 font-serif text-lg text-[#39251d] md:text-xl">
                      {produto.nome}
                    </h3>

                    <p className="mt-3 min-h-10 text-[11px] leading-5 text-[#806d5c]">
                      {produto.descricao}
                    </p>

                    <div className="mx-auto my-4 h-px w-10 bg-[#c2a47d]" />

                    <p className="text-[8px] tracking-[0.2em] text-[#a17c50]">
                      VALOR DA PEÇA
                    </p>

                    <p className="mt-1 font-serif text-xl text-[#493326]">
                      R$ {produto.preco}
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                         setProdutoSelecionado(produto);
                         setEtapaCompra("detalhes");
                         setFormaPagamento(null);
                       }}
                      className="mt-5 flex w-full items-center justify-center gap-2 bg-[#493326] px-2 py-3 text-[8px] tracking-[0.12em] text-[#f8f0e3] transition hover:bg-[#8b6844] md:text-[9px]"
                    >
                      <IconeWhatsApp />
                      TENHO INTERESSE
                    </button>
                  </div>
                </article>
              ))}
          </div>

          {/* ACESSO À COLEÇÃO COMPLETA */}
          <div className="mt-14 text-center">
            <a
              href="/colecao"
              className="inline-flex min-h-12 items-center justify-center gap-5 border border-[#493326] bg-[#493326] px-8 py-4 text-[9px] tracking-[0.2em] text-[#f8f0e3] transition duration-300 hover:border-[#806044] hover:bg-[#806044]"
            >
              VER COLEÇÃO COMPLETA
              <span className="text-base">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ESSÊNCIA */}
      <section
        id="essencia"
        className="relative overflow-hidden bg-[#f8f3e9] px-6 py-20 md:py-28"
      >
        <div className="pointer-events-none absolute -left-28 top-16 h-72 w-72 rounded-full border border-[#d8c8b1]/70" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2 md:gap-20">
          <div className="relative mx-auto w-full max-w-lg pb-7 pl-3 pr-3 pt-3 sm:pl-5 sm:pr-5">
            <div className="absolute inset-0 border border-[#b99a70]" />
            <div className="absolute -bottom-1 -right-1 h-2/3 w-2/3 border-b border-r border-[#d3c1a7]" />

            <div className="relative overflow-hidden bg-[#e4d8c6] p-2">
              <img
                src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1000&q=85"
                alt="Detalhes de joias artesanais"
                loading="lazy"
                className="h-[360px] w-full object-cover sm:h-[420px] md:h-[470px]"
              />
            </div>

            <div className="absolute -bottom-1 right-0 max-w-[250px] border border-[#c9b99e] bg-[#f4eee3] px-5 py-4 shadow-sm sm:right-2">
              <p className="text-[8px] tracking-[0.25em] text-[#987047]">
                A ESSÊNCIA MONIZE
              </p>
              <p className="mt-1 font-serif text-lg italic text-[#493326]">
                Beleza nos pequenos detalhes.
              </p>
            </div>
          </div>

          <div className="max-w-xl md:py-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-[#ad8a60]" />
              <span className="text-[9px] tracking-[0.35em] text-[#a17c50]">
                NOSSA ESSÊNCIA
              </span>
            </div>

            <h2 className="mt-6 font-serif text-4xl font-normal leading-[1.15] text-[#39251d] sm:text-5xl md:text-[3.4rem]">
              Mais que joias,
              <span className="mt-1 block italic text-[#a17b50]">
                histórias para guardar.
              </span>
            </h2>

            <div className="my-7">
              <Ornamento />
            </div>

            <p className="text-sm leading-8 text-[#756052] md:text-base">
              Acreditamos que cada joia carrega uma história. Por isso,
              valorizamos o trabalho artesanal, o cuidado na criação e a
              identidade de cada peça.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#756052] md:text-base">
              Mais do que acessórios, queremos apresentar detalhes especiais
              que acompanham momentos e expressam personalidade.
            </p>

            <div className="mt-9 grid grid-cols-3 gap-3 border-y border-[#d8c8b1] py-5">
              <div>
                <span className="font-serif text-2xl text-[#a17b50]">01</span>
                <p className="mt-2 text-[8px] leading-4 tracking-[0.12em] text-[#806044] sm:text-[9px]">
                  CUIDADO
                  <span className="block">NOS DETALHES</span>
                </p>
              </div>
              <div>
                <span className="font-serif text-2xl text-[#a17b50]">02</span>
                <p className="mt-2 text-[8px] leading-4 tracking-[0.12em] text-[#806044] sm:text-[9px]">
                  IDENTIDADE
                  <span className="block">EM CADA PEÇA</span>
                </p>
              </div>
              <div>
                <span className="font-serif text-2xl text-[#a17b50]">03</span>
                <p className="mt-2 text-[8px] leading-4 tracking-[0.12em] text-[#806044] sm:text-[9px]">
                  BELEZA
                  <span className="block">ATEMPORAL</span>
                </p>
              </div>
            </div>

            <div className="mt-8 border-l-2 border-[#b99a70] py-2 pl-5">
              <p className="font-serif text-xl italic text-[#8a6846]">
                “A verdadeira beleza nunca sai de moda.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section
        id="contato"
        className="relative overflow-hidden bg-[#e9dfcf] px-6 py-20 md:py-24"
      >
        <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full border border-[#c9b99e]/70" />
        <div className="pointer-events-none absolute -left-12 bottom-12 h-48 w-48 rounded-full border border-[#c9b99e]/60" />

        <div className="relative mx-auto max-w-5xl border border-[#bda98d] bg-[#f4eee3]/70 px-6 py-14 text-center sm:px-10 md:px-16 md:py-16">
          <span className="text-[9px] tracking-[0.35em] text-[#987047]">
            UM CONVITE ESPECIAL
          </span>

          <div className="mt-5">
            <Ornamento />
          </div>

          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight text-[#39251d] md:text-5xl">
            Seu próximo detalhe favorito
            <span className="block italic text-[#a17c50]">
              começa aqui.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#756052]">
            Descubra a coleção Monize e encontre peças que valorizam
            sua personalidade, com delicadeza e elegância em cada detalhe.
          </p>

          <a
            href="/colecao"
            className="mt-9 inline-flex min-h-12 items-center justify-center gap-5 border border-[#493326] bg-[#493326] px-8 py-4 text-[9px] tracking-[0.2em] text-[#f8f0e3] transition duration-300 hover:border-[#806044] hover:bg-[#806044]"
          >
            DESCOBRIR A COLEÇÃO
            <span className="text-base">→</span>
          </a>

          <p className="mt-6 text-[9px] tracking-[0.12em] text-[#9b846b]">
            MONIZE JOIAS ARTESANAIS
          </p>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-[#38251f] px-6 pb-8 pt-12 text-[#f2e5d1]">
        <div className="mx-auto grid max-w-7xl gap-8 border-b border-[#806044]/60 pb-9 text-center md:grid-cols-2 md:items-center md:text-left">
          <div>
            <a href="#inicio" className="inline-block">
              <span className="block font-serif text-3xl tracking-[0.2em]">
                MONIZE
              </span>
              <span className="mt-2 block text-[9px] tracking-[0.4em] text-[#c4a77e]">
                JOIAS ARTESANAIS
              </span>
            </a>
          </div>

          <div className="md:text-right">
            <p className="font-serif text-lg italic text-[#d8c09e]">
              Beleza que atravessa o tempo.
            </p>
            <p className="mt-2 text-[9px] tracking-[0.12em] text-[#a9947c]">
              ELEGÂNCIA • DELICADEZA • PERSONALIDADE
            </p>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 pt-7 text-center sm:flex-row">
          <p className="text-[10px] text-[#c4a77e]">
            Projeto demonstrativo desenvolvido por AW TECHNOLOGY.
          </p>

          <p className="text-[10px] text-[#a9947c]">
            © 2026 Monize Joias Artesanais.
          </p>

          <a
            href="#inicio"
            className="inline-flex items-center gap-2 border-b border-[#806044] pb-1 text-[9px] tracking-[0.16em] text-[#d5c1a5] transition hover:border-[#d8c09e] hover:text-white"
          >
            VOLTAR AO TOPO
            <span className="text-sm">↑</span>
          </a>
        </div>
      </footer>

      {/* DETALHES DO PRODUTO */}
      {produtoSelecionado && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#211711]/80 p-4 backdrop-blur-sm"
          onClick={() => {
            setProdutoSelecionado(null);
            setEtapaCompra("detalhes");
            setFormaPagamento(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Detalhes de ${produtoSelecionado.nome}`}
            className="relative my-auto grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto overflow-x-hidden border border-[#b99a70] bg-[#f8f3e9] md:grid-cols-2 md:overflow-y-auto"
            onClick={(evento) => evento.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                setProdutoSelecionado(null);
                setEtapaCompra("detalhes");
                setFormaPagamento(null);
              }}
              aria-label="Fechar detalhes"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center border border-[#b99a70] bg-[#f8f3e9] text-xl text-[#493326] transition hover:bg-[#493326] hover:text-white"
            >
              ×
            </button>

            <div className="min-h-[320px] bg-[#e4d8c6] md:min-h-[520px]">
              <img
                src={produtoSelecionado.imagem}
                alt={produtoSelecionado.nome}
                className="h-full min-h-[320px] w-full object-cover md:min-h-[520px]"
              />
            </div>

            <div className="flex flex-col justify-center px-7 py-12 md:px-12">
              <span className="text-[9px] tracking-[0.35em] text-[#a17c50]">
                MONIZE JOIAS ARTESANAIS
              </span>

              <div className="my-6">
                <Ornamento />
              </div>

              {etapaCompra === "detalhes" && (
                <>
                  <p className="text-[10px] tracking-[0.25em] text-[#a17c50]">
                    {produtoSelecionado.categoria.toUpperCase()}
                  </p>

                  <h2 className="mt-4 font-serif text-3xl text-[#39251d] md:text-4xl">
                    {produtoSelecionado.nome}
                  </h2>

                  <p className="mt-6 text-sm leading-8 text-[#756052]">
                    {produtoSelecionado.descricao}
                  </p>

                  <div className="my-7 h-px w-full bg-[#d3c1a7]" />

                  <span className="text-[9px] tracking-[0.2em] text-[#a17c50]">
                    VALOR DA PEÇA
                  </span>

                  <p className="mt-2 font-serif text-3xl text-[#493326]">
                    R$ {produtoSelecionado.preco}
                  </p>

                  <button
                    type="button"
                    onClick={() => setEtapaCompra("atendimento")}
                    className="mt-8 flex w-full items-center justify-center gap-3 bg-[#493326] px-6 py-4 text-[9px] tracking-[0.18em] text-[#f8f0e3] transition hover:bg-[#806044]"
                  >
                    <IconeWhatsApp />
                    TENHO INTERESSE NESTA PEÇA
                  </button>

                  <p className="mt-6 text-center text-[9px] leading-5 text-[#a18b75]">
                    Visualização demonstrativa — informações e produtos ilustrativos.
                  </p>
                </>
              )}

              {etapaCompra === "atendimento" && (
                <>
                  <span className="text-[9px] tracking-[0.2em] text-[#a17c50]">
                    ETAPA 01 • ATENDIMENTO
                  </span>
                  <h2 className="mt-3 font-serif text-3xl text-[#39251d]">
                    Vamos conversar?
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-[#756052]">
                    Imagine receber o atendimento da Monize pelo WhatsApp para
                    confirmar a disponibilidade e combinar os detalhes da compra.
                  </p>

                  <div className="mt-6 border border-[#d8c8b1] bg-[#eee5d7] p-4">
                    <div className="flex items-center gap-2 text-[#55765a]">
                      <IconeWhatsApp />
                      <span className="text-[9px] font-medium tracking-[0.15em]">
                        CONVERSA DEMONSTRATIVA
                      </span>
                    </div>
                    <div className="mt-4 rounded-sm bg-[#f8f3e9] p-3 text-sm leading-6 text-[#5b493a]">
                      Olá! Tenho interesse nesta joia:
                      <br />
                      <strong>{produtoSelecionado.nome}</strong>
                      <br />
                      Categoria: {produtoSelecionado.categoria}
                      <br />
                      Valor: R$ {produtoSelecionado.preco}
                    </div>
                    <p className="mt-3 text-[9px] leading-5 text-[#8b7865]">
                      Esta conversa é apenas uma simulação. Nenhuma mensagem
                      será enviada.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEtapaCompra("pagamento")}
                    className="mt-6 w-full bg-[#493326] px-6 py-4 text-[9px] tracking-[0.16em] text-[#f8f0e3] transition hover:bg-[#806044]"
                  >
                    CONTINUAR PARA PAGAMENTO DEMONSTRATIVO
                  </button>
                  <button
                    type="button"
                    onClick={() => setEtapaCompra("detalhes")}
                    className="mt-4 text-[9px] tracking-[0.18em] text-[#806044] underline underline-offset-4"
                  >
                    VOLTAR AOS DETALHES
                  </button>
                </>
              )}

              {etapaCompra === "pagamento" && (
                <>
                  <span className="text-[9px] tracking-[0.2em] text-[#a17c50]">
                    ETAPA 02 • PAGAMENTO
                  </span>
                  <h2 className="mt-3 font-serif text-3xl text-[#39251d]">
                    Finalize sua experiência
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[#756052]">
                    Escolha uma forma de pagamento para conhecer o fluxo
                    demonstrativo da loja.
                  </p>

                  <div className="mt-5 border border-[#d8c8b1] bg-[#eee5d7] p-4">
                    <p className="text-[9px] tracking-[0.16em] text-[#987047]">
                      RESUMO DO PEDIDO
                    </p>
                    <p className="mt-2 font-serif text-lg text-[#39251d]">
                      {produtoSelecionado.nome}
                    </p>
                    <p className="mt-1 text-sm text-[#756052]">
                      R$ {produtoSelecionado.preco}
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormaPagamento("pix")}
                      aria-pressed={formaPagamento === "pix"}
                      className={`border px-3 py-4 text-center transition ${
                        formaPagamento === "pix"
                          ? "border-[#806044] bg-[#e9dfcf]"
                          : "border-[#d8c8b1] bg-[#f8f3e9] hover:border-[#987047]"
                      }`}
                    >
                      <span className="block text-lg text-[#493326]">◇</span>
                      <span className="mt-2 block text-[10px] tracking-[0.12em] text-[#493326]">
                        PIX
                      </span>
                      <span className="mt-1 block text-[9px] text-[#806044]">
                        À vista
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormaPagamento("cartao")}
                      aria-pressed={formaPagamento === "cartao"}
                      className={`border px-3 py-4 text-center transition ${
                        formaPagamento === "cartao"
                          ? "border-[#806044] bg-[#e9dfcf]"
                          : "border-[#d8c8b1] bg-[#f8f3e9] hover:border-[#987047]"
                      }`}
                    >
                      <span className="block text-lg text-[#493326]">▤</span>
                      <span className="mt-2 block text-[10px] tracking-[0.12em] text-[#493326]">
                        CARTÃO
                      </span>
                      <span className="mt-1 block text-[9px] text-[#806044]">
                        Crédito
                      </span>
                    </button>
                  </div>

                  {formaPagamento && (
                    <div className="mt-4 border border-[#d8c8b1] bg-[#f8f3e9] p-4">
                      {formaPagamento === "pix" ? (
                        <>
                          <p className="text-[9px] tracking-[0.15em] text-[#987047]">
                            PIX DEMONSTRATIVO
                          </p>
                          <div className="mx-auto mt-3 flex h-28 w-28 items-center justify-center border-4 border-dashed border-[#b99a70] bg-[#eee5d7] text-4xl text-[#806044]">
                            ◈
                          </div>
                          <p className="mt-3 text-center text-xs leading-5 text-[#756052]">
                            Aqui seria exibido o QR Code PIX gerado pelo
                            provedor de pagamento.
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-[9px] tracking-[0.15em] text-[#987047]">
                            CARTÃO DE CRÉDITO DEMONSTRATIVO
                          </p>
                          <div className="mt-3 space-y-2">
                            <div className="border border-[#d8c8b1] bg-white px-3 py-3 text-xs text-[#a18b75]">
                              Número do cartão — exemplo fictício
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div className="border border-[#d8c8b1] bg-white px-3 py-3 text-xs text-[#a18b75]">
                                Validade
                              </div>
                              <div className="border border-[#d8c8b1] bg-white px-3 py-3 text-xs text-[#a18b75]">
                                CVV
                              </div>
                            </div>
                          </div>
                          <p className="mt-3 text-[9px] leading-5 text-[#8b7865]">
                            Campos ilustrativos. Não informe dados reais de
                            cartão.
                          </p>
                        </>
                      )}
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={!formaPagamento}
                    onClick={() => setEtapaCompra("confirmado")}
                    className="mt-5 w-full bg-[#493326] px-6 py-4 text-[9px] tracking-[0.16em] text-[#f8f0e3] transition hover:bg-[#806044] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    SIMULAR PAGAMENTO
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEtapaCompra("atendimento");
                      setFormaPagamento(null);
                    }}
                    className="mt-4 text-[9px] tracking-[0.18em] text-[#806044] underline underline-offset-4"
                  >
                    VOLTAR AO ATENDIMENTO
                  </button>
                </>
              )}

              {etapaCompra === "confirmado" && (
                <div className="py-5 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#9aab8c] bg-[#e7eddf] text-3xl text-[#55765a]">
                    ✓
                  </div>
                  <span className="mt-6 block text-[9px] tracking-[0.2em] text-[#987047]">
                    ETAPA 03 • CONFIRMAÇÃO
                  </span>
                  <h2 className="mt-3 font-serif text-3xl text-[#39251d]">
                    Pagamento aprovado!
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-[#756052]">
                    Esta é uma confirmação fictícia para demonstrar como a
                    experiência de compra poderá funcionar na loja.
                  </p>
                  <div className="mt-6 border border-[#d8c8b1] bg-[#eee5d7] p-4 text-left">
                    <p className="text-[9px] tracking-[0.15em] text-[#987047]">
                      RESUMO DEMONSTRATIVO
                    </p>
                    <p className="mt-2 font-serif text-lg text-[#39251d]">
                      {produtoSelecionado.nome}
                    </p>
                    <p className="mt-1 text-sm text-[#756052]">
                      R$ {produtoSelecionado.preco}
                    </p>
                    <p className="mt-3 text-[9px] text-[#806044]">
                      Forma escolhida: {formaPagamento === "pix" ? "PIX" : "Cartão de crédito"}
                    </p>
                  </div>
                  <p className="mt-5 text-[9px] leading-5 text-[#a18b75]">
                    SIMULAÇÃO — nenhuma cobrança ou transação financeira foi realizada.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setProdutoSelecionado(null);
                      setEtapaCompra("detalhes");
                      setFormaPagamento(null);
                    }}
                    className="mt-6 w-full bg-[#493326] px-6 py-4 text-[9px] tracking-[0.16em] text-[#f8f0e3] transition hover:bg-[#806044]"
                  >
                    CONCLUIR DEMONSTRAÇÃO
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
