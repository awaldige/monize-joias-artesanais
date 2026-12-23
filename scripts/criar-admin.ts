
import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { createInterface } from "readline";
import { stdin, stdout } from "process";

const prisma = new PrismaClient();

const terminal = createInterface({
  input: stdin,
  output: stdout,
});

function perguntar(pergunta: string): Promise<string> {
  return new Promise((resolve) => {
    terminal.question(pergunta, resolve);
  });
}

function perguntarSenha(): Promise<string> {
  return new Promise((resolve) => {
    stdout.write("Nova senha do administrador: ");

    stdin.setRawMode(true);
    stdin.resume();

    let senha = "";

    function receberTecla(caractere: Buffer) {
      const tecla = caractere.toString();

      if (tecla === "\u0003") {
        stdin.setRawMode(false);
        process.exit();
      }

      if (tecla === "\r" || tecla === "\n") {
        stdin.setRawMode(false);
        stdin.pause();
        stdin.removeListener("data", receberTecla);
        stdout.write("\n");
        resolve(senha);
        return;
      }

      if (tecla === "\u007f" || tecla === "\b") {
        senha = senha.slice(0, -1);
        return;
      }

      if (tecla >= " ") {
        senha += tecla;
      }
    }

    stdin.on("data", receberTecla);
  });
}

async function main() {
  try {
    const nome = (await perguntar("Nome do administrador: ")).trim();
    const email = (await perguntar("E-mail do administrador: "))
      .trim()
      .toLowerCase();

    const senha = await perguntarSenha();

    if (!nome || !email || senha.length < 8) {
      throw new Error(
        "Informe nome, e-mail e uma senha com pelo menos 8 caracteres."
      );
    }

    const senhaHash = await bcrypt.hash(senha, 8);

    const administrador = await prisma.administrador.upsert({
      where: { email },
      update: { nome, senhaHash },
      create: { nome, email, senhaHash },
    });

    console.log("\nAdministrador cadastrado/atualizado com sucesso!");
    console.log("Nome:", administrador.nome);
    console.log("E-mail:", administrador.email);
  } finally {
    terminal.close();
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error("Erro ao cadastrar administrador:", error);
  process.exitCode = 1;
});
