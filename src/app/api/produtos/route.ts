
import { NextRequest, NextResponse } from "next/server";
import { obterAdministrador } from "@/lib/proteger-admin";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

// LISTAR PRODUTOS ATIVOS (SITE PÚBLICO)
export async function GET() {
  try {
    const produtos = await prisma.produto.findMany({
      where: {
        ativo: true,
      },
      select: {
        id: true,
        nome: true,
        categoria: true,
        descricao: true,
        preco: true,
        imagem: true,
        destaque: true, // CAMPO NECESSÁRIO PARA A HOME
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(
      produtos.map((produto) => ({
        ...produto,
        preco: produto.preco.toString().replace(".", ","),
      }))
    );
  } catch (erro) {
    console.error("Erro ao listar produtos:", erro);

    return NextResponse.json(
      { erro: "Não foi possível carregar os produtos." },
      { status: 500 }
    );
  }
}

// CADASTRAR PRODUTO (PAINEL ADMINISTRATIVO)
export async function POST(request: NextRequest) {
  try {
    const administrador = await obterAdministrador();

    if (!administrador || administrador.role !== "ADMIN") {
      return NextResponse.json(
        { erro: "Acesso não autorizado para esta operação." },
        { status: administrador ? 403 : 401 }
      );
    }

    const body = await request.json();

    const nome = String(body.nome || "").trim();
    const categoria = String(body.categoria || "").trim();
    const descricao = String(body.descricao || "").trim();
    const imagem = String(body.imagem || "").trim();
    const precoTexto = String(body.preco || "").trim();

    const ativo = body.ativo === undefined ? true : body.ativo;
    const destaque =
      body.destaque === undefined ? false : body.destaque;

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

    if (
      typeof ativo !== "boolean" ||
      typeof destaque !== "boolean"
    ) {
      return NextResponse.json(
        { erro: "O status do produto é inválido." },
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
        if (destaque) {
          const totalDestaques = await transaction.produto.count({
            where: {
              ativo: true,
              destaque: true,
            },
          });

          if (totalDestaques >= 4) {
            throw new Error("LIMITE_DESTAQUES");
          }
        }

        return transaction.produto.create({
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

    return NextResponse.json(
      {
        sucesso: true,
        mensagem: "Produto cadastrado com sucesso!",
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
      },
      { status: 201 }
    );
  } catch (erro) {
    if (erro instanceof Error && erro.message === "LIMITE_DESTAQUES") {
      return NextResponse.json(
        {
          erro: "Você já possui quatro produtos em destaque. Retire um destaque antes de selecionar outro.",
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
          erro: "Houve uma alteração simultânea nos destaques. Atualize o painel e tente novamente.",
        },
        { status: 409 }
      );
    }

    console.error("Erro ao cadastrar produto:", erro);

    return NextResponse.json(
      { erro: "Não foi possível cadastrar o produto." },
      { status: 500 }
    );
  }
}
