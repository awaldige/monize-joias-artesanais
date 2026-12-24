const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();
const email = "visitante@monizejoias.com";
const senha = "MonizeLeitura#2026";

async function main() {
  const senhaHash = await bcrypt.hash(senha, 12);
  await prisma.administrador.upsert({
    where: { email },
    update: { nome: "Visitante demonstrativo", senhaHash, role: "DEMO_READONLY" },
    create: { nome: "Visitante demonstrativo", email, senhaHash, role: "DEMO_READONLY" },
  });
  console.log("Usuário demonstrativo somente leitura criado/atualizado.");
  console.log("E-mail:", email);
}

main()
  .catch((error) => { console.error(error); process.exitCode = 1; })
  .finally(async () => { await prisma.$disconnect(); });
