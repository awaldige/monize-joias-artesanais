
import { NextRequest, NextResponse } from "next/server";
import { obterAdministrador } from "@/lib/proteger-admin";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

type Contexto = {
  params: Promise<{ id: string }>;
};

// ATUALIZAR PRODUTO
export async function PUT(
  request: NextRequest,
  { params }: Contexto
) {
  try {
    const administrador = await obterAdministrador();

    if (!administrador || administrador.role !== "ADMIN") {
      return NextResponse.json(
        { erro: "Acesso não autorizado para esta operação." },
        { status: administrador ? 403 : 401 }
      );
    }

    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { erro: "Identificador do produto inválido." },
        { status: 400 }
      );
    }

    const existente = await prisma.produto.findUnique({
      where: { id },
    });

    if (!existente) {
      return NextResponse.json(
        { erro: "Produto não encontrado." },
        { status: 404 }
      );
    }

    const body = await request.json();

    const nome = String(body.nome || "").trim();
    const categoria = String(body.categoria || "").trim();
    const descricao = String(body.descricao || "").trim();
    const imagem = String(body.imagem || "").trim();
    const precoTexto = String(body.preco || "").trim();
    const ativo = body.ativo;
    const destaque = body.destaque;

    if (!nome || !categoria || !descricao || !precoTexto || !imagem) {
      return NextResponse.json(
        { erro: "Preencha todos os campos obrigatórios." },
        { status: 400 }
      );
    }

    if (
      nome.length > 120 ||
      categoria.length > 60 ||
      descricao.length > 1000
    ) {
      return NextResponse.json(
        { erro: "Um ou mais campos ultrapassaram o limite permitido." },
        { status: 400 }
      );
    }

    const preco = Number(precoTexto.replace(",", "."));

    if (
      !Number.isFinite(preco) ||
      preco <= 0 ||
      preco > 99999999.99
    ) {
      return NextResponse.json(
        { erro: "Informe um preço válido." },
        { status: 400 }
      );
    }

    if (typeof ativo !== "boolean") {
      return NextResponse.json(
        { erro: "O status do produto é inválido." },
        { status: 400 }
      );
    }

    if (typeof destaque !== "boolean") {
      return NextResponse.json(
        { erro: "O status de destaque do produto é inválido." },
        { status: 400 }
      );
    }

    if (destaque && !ativo) {
      return NextResponse.json(
        { erro: "Somente produtos ativos podem ser destacados." },
        { status: 400 }
      );
    }

    let urlImagem: URL;

    try {
      urlImagem = new URL(imagem);
    } catch {
      return NextResponse.json(
        { erro: "Informe uma URL de imagem válida." },
        { status: 400 }
      );
    }

    if (urlImagem.protocol !== "https:") {
      return NextResponse.json(
        { erro: "A imagem precisa utilizar uma conexão HTTPS." },
        { status: 400 }
      );
    }

    const produto = await prisma.$transaction(
      async (transaction) => {
        if (ativo && destaque) {
          const totalDestaques = await transaction.produto.count({
            where: {
              ativo: true,
              destaque: true,
              id: { not: id },
            },
          });

          if (totalDestaques >= 4) {
            throw new Error("LIMITE_DESTAQUES");
          }
        }

        return transaction.produto.update({
          where: { id },
          data: {
            nome,
            categoria,
            descricao,
            preco: preco.toFixed(2),
            imagem,
            ativo,
            destaque,
          },
        });
      },
      {
        isolationLevel: "Serializable",
      }
    );

    return NextResponse.json({
      sucesso: true,
      mensagem: "Produto atualizado com sucesso!",
      produto: {
        id: produto.id,
        nome: produto.nome,
        categoria: produto.categoria,
        descricao: produto.descricao,
        preco: produto.preco.toString().replace(".", ","),
        imagem: produto.imagem,
        ativo: produto.ativo,
        destaque: produto.destaque,
      },
    });
  } catch (erro) {
    if (erro instanceof Error && erro.message === "LIMITE_DESTAQUES") {
      return NextResponse.json(
        {
          erro: "Você já possui quatro produtos em destaque. Remova um destaque antes de selecionar outro.",
        },
        { status: 409 }
      );
    }

    if (
      typeof erro === "object" &&
      erro !== null &&
      "code" in erro &&
      erro.code === "P2034"
    ) {
      return NextResponse.json(
        {
          erro: "A lista de destaques foi alterada simultaneamente. Atualize a página e tente novamente.",
        },
        { status: 409 }
      );
    }

    console.error("Erro ao atualizar produto:", erro);

    return NextResponse.json(
      { erro: "Não foi possível atualizar o produto." },
      { status: 500 }
    );
  }
}

// EXCLUIR PRODUTO
export async function DELETE(
  request: NextRequest,
  { params }: Contexto
) {
  try {
    const administrador = await obterAdministrador();

    if (!administrador || administrador.role !== "ADMIN") {
      return NextResponse.json(
        { erro: "Acesso não autorizado para esta operação." },
        { status: administrador ? 403 : 401 }
      );
    }

    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { erro: "Identificador do produto inválido." },
        { status: 400 }
      );
    }

    const produto = await prisma.produto.findUnique({
      where: { id },
      select: {
        id: true,
        nome: true,
      },
    });

    if (!produto) {
      return NextResponse.json(
        { erro: "Produto não encontrado." },
        { status: 404 }
      );
    }

    await prisma.produto.delete({
      where: { id },
    });

    return NextResponse.json({
      sucesso: true,
      mensagem: "Produto excluído com sucesso!",
      produto: {
        id: produto.id,
        nome: produto.nome,
      },
    });
  } catch (erro) {
    console.error("Erro ao excluir produto:", erro);

    return NextResponse.json(
      { erro: "Não foi possível excluir o produto." },
      { status: 500 }
    );
  }
}
