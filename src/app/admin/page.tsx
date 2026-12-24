
import Image from "next/image";
import Link from "next/link";
import { exigirAdministrador } from "@/lib/proteger-admin";
import { prisma } from "@/lib/prisma";
import ProdutoForm from "./ProdutoForm";
import ProdutoEdicao from "./ProdutoEdicao";
import ProdutoExclusao from "./ProdutoExclusao";
import LogoutButton from "./LogoutButton";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const administrador = await exigirAdministrador();
  const somenteLeitura = administrador.role === "DEMO_READONLY";

  const [
    totalProdutos,
    produtosAtivos,
    produtosInativos,
    totalDestaques,
    produtos,
  ] = await Promise.all([
    prisma.produto.count(),
    prisma.produto.count({ where: { ativo: true } }),
    prisma.produto.count({ where: { ativo: false } }),
    prisma.produto.count({
      where: {
        ativo: true,
        destaque: true,
      },
    }),
    prisma.produto.findMany({
      orderBy: {
        createdAt: "desc",
      },
    }),
  ]);

  const formatarPreco = (preco: unknown) =>
    Number(preco).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  return (
    <main className="min-h-screen bg-[#f5f0e8]">
      {/* CABEÇALHO */}
      <header className="border-b border-[#dfd2bd] bg-white px-6 py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a3844f]">
              Monize Joias Artesanais
            </p>

            <h1 className="mt-2 font-serif text-2xl text-[#3d3028]">
              Painel administrativo
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="rounded-lg border border-[#dfd2bd] px-4 py-2 text-sm text-[#3d3028] transition hover:bg-[#f5f0e8]"
            >
              Ver loja
            </Link>

            <LogoutButton />
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-10">
        {somenteLeitura && (
          <div className="mb-8 rounded-2xl border border-[#dfd2bd] bg-[#fffaf1] p-5 text-sm text-[#6f5937]">
            <strong className="block text-base">Acesso demonstrativo — somente leitura</strong>
            <span className="mt-1 block">Você pode visualizar os produtos e indicadores. As funções de cadastro, edição, exclusão e upload estão desabilitadas.</span>
          </div>
        )}
        {/* BOAS-VINDAS */}
        <div className="rounded-2xl border border-[#dfd2bd] bg-white p-7 shadow-sm">
          <p className="text-sm text-[#82766b]">
            Bem-vindo(a),
          </p>

          <h2 className="mt-1 font-serif text-3xl text-[#3d3028]">
            {administrador.nome}
          </h2>

          <p className="mt-2 text-sm text-[#82766b]">
            {administrador.email}
          </p>
        </div>

        {/* INDICADORES */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#dfd2bd] bg-white p-6 shadow-sm">
            <p className="text-sm text-[#82766b]">
              Produtos cadastrados
            </p>

            <p className="mt-3 font-serif text-4xl text-[#3d3028]">
              {totalProdutos}
            </p>

            <p className="mt-2 text-xs text-[#82766b]">
              Total de produtos no sistema
            </p>
          </div>

          <div className="rounded-2xl border border-[#dfd2bd] bg-white p-6 shadow-sm">
            <p className="text-sm text-[#82766b]">
              Produtos ativos
            </p>

            <p className="mt-3 font-serif text-4xl text-green-700">
              {produtosAtivos}
            </p>

            <p className="mt-2 text-xs text-[#82766b]">
              Visíveis na loja
            </p>
          </div>

          <div className="rounded-2xl border border-[#dfd2bd] bg-white p-6 shadow-sm">
            <p className="text-sm text-[#82766b]">
              Produtos inativos
            </p>

            <p className="mt-3 font-serif text-4xl text-[#8b7047]">
              {produtosInativos}
            </p>

            <p className="mt-2 text-xs text-[#82766b]">
              Ocultos da loja
            </p>
          </div>

          <div className="rounded-2xl border border-[#dfd2bd] bg-white p-6 shadow-sm">
            <p className="text-sm text-[#82766b]">
              Produtos em destaque
            </p>

            <p className="mt-3 font-serif text-4xl text-[#a3844f]">
              {totalDestaques}/4
            </p>

            <p className="mt-2 text-xs text-[#82766b]">
              Selecionados para a página inicial
            </p>
          </div>
        </div>

        {/* CADASTRO */}
        {!somenteLeitura && <ProdutoForm />}

        {/* LISTAGEM */}
        <div className="mt-8 rounded-2xl border border-[#dfd2bd] bg-white p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-2xl text-[#3d3028]">
                Produtos cadastrados
              </h3>

              <p className="mt-2 text-sm text-[#82766b]">
                {somenteLeitura ? "Visualização do catálogo e dos detalhes dos produtos." : "Gerencie os produtos da coleção e escolha os destaques da página inicial."}
              </p>
            </div>

            <span className="rounded-full bg-[#f5f0e8] px-4 py-2 text-sm font-medium text-[#8b7047]">
              {produtos.length} produtos
            </span>
          </div>

          {produtos.length === 0 ? (
            <div className="mt-8 rounded-xl border border-dashed border-[#dfd2bd] p-10 text-center">
              <p className="font-serif text-xl text-[#3d3028]">
                Nenhum produto cadastrado
              </p>

              <p className="mt-2 text-sm text-[#82766b]">
                Utilize o formulário acima para adicionar o primeiro produto.
              </p>
            </div>
          ) : (
            <div className="mt-8 space-y-4">
              {produtos.map((produto) => (
                <div
                  key={produto.id}
                  className="flex flex-col gap-4 rounded-xl border border-[#eee5d9] p-4 sm:flex-row sm:items-center"
                >
                  {/* IMAGEM */}
                  <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-lg bg-[#f5f0e8] sm:w-24">
                    <Image
                      src={produto.imagem}
                      alt={produto.nome}
                      fill
                      sizes="96px"
                      className="object-cover"
                      unoptimized
                    />
                  </div>

                  {/* INFORMAÇÕES */}
                  <div className="min-w-0 flex-1">
                    <h4 className="font-serif text-lg text-[#3d3028]">
                      {produto.nome}
                    </h4>

                    <p className="mt-1 text-sm text-[#82766b]">
                      {produto.categoria}
                    </p>

                    <p className="mt-2 text-sm text-[#82766b]">
                      {produto.descricao}
                    </p>
                  </div>

                  {/* PREÇO, STATUS E AÇÕES */}
                  <div className="flex shrink-0 flex-row flex-wrap items-center justify-between gap-3 sm:flex-col sm:items-end">
                    <p className="font-semibold text-[#8b7047]">
                      {formatarPreco(produto.preco)}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          produto.ativo
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {produto.ativo ? "Ativo" : "Inativo"}
                      </span>

                      {produto.destaque && produto.ativo && (
                        <span className="rounded-full bg-[#f5f0e8] px-3 py-1 text-xs font-medium text-[#8b7047]">
                          Destaque
                        </span>
                      )}
                    </div>

                    {!somenteLeitura && <div className="flex flex-wrap gap-2">
                      <ProdutoEdicao
                        produto={{
                          id: produto.id,
                          nome: produto.nome,
                          categoria: produto.categoria,
                          descricao: produto.descricao,
                          preco: produto.preco.toString(),
                          imagem: produto.imagem,
                          ativo: produto.ativo,
                          destaque: produto.destaque,
                        }}
                      />

                      <ProdutoExclusao
                        id={produto.id}
                        nome={produto.nome}
                      />
                    </div>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
