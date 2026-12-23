
import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const produtos = [
  {
    nome: "Colar Elegance",
    categoria: "Colares",
    preco: "89.90",
    descricao: "Delicadeza e elegância para complementar seu estilo.",
    imagem:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700&q=85",
  },
  {
    nome: "Brinco Pérola",
    categoria: "Brincos",
    preco: "59.90",
    descricao: "Um toque clássico para momentos especiais.",
    imagem:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700&q=85",
  },
  {
    nome: "Pulseira Delicada",
    categoria: "Pulseiras",
    preco: "74.90",
    descricao: "Um detalhe delicado para compor suas combinações.",
    imagem:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700&q=85",
  },
  {
    nome: "Anel Dourado",
    categoria: "Anéis",
    preco: "69.90",
    descricao: "Beleza e personalidade em cada detalhe.",
    imagem:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=700&q=85",
  },
];

async function main() {
  for (const produto of produtos) {
    const existente = await prisma.produto.findFirst({
      where: {
        nome: produto.nome,
        categoria: produto.categoria,
      },
    });

    if (existente) {
      await prisma.produto.update({
        where: { id: existente.id },
        data: produto,
      });

      console.log(`Produto atualizado: ${produto.nome}`);
    } else {
      await prisma.produto.create({
        data: {
          ...produto,
          ativo: true,
        },
      });

      console.log(`Produto cadastrado: ${produto.nome}`);
    }
  }

  console.log("\nCadastro inicial concluído!");

  const total = await prisma.produto.count();
  const ativos = await prisma.produto.count({
    where: { ativo: true },
  });
  const inativos = await prisma.produto.count({
    where: { ativo: false },
  });

  console.log("\nResumo do banco:");
  console.log("Total:", total);
  console.log("Ativos:", ativos);
  console.log("Inativos:", inativos);
}

main()
  .catch((erro) => {
    console.error("Erro ao cadastrar produtos:", erro);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
