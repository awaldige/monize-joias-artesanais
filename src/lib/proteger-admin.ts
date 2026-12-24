
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verificarSessao } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function obterAdministrador() {
  const cookieStore = await cookies();

  const token = cookieStore.get("monize_admin_session")?.value;

  if (!token) {
    return null;
  }

  const sessao = await verificarSessao(token);

  if (!sessao || typeof sessao.adminId !== "string") {
    return null;
  }

  const administrador = await prisma.administrador.findUnique({
    where: {
      id: sessao.adminId,
    },
    select: {
      id: true,
      nome: true,
      email: true,
      role: true,
    },
  });

  return administrador;
}

export async function exigirAdministrador() {
  const administrador = await obterAdministrador();

  if (!administrador) {
    redirect("/admin/login");
  }

  return administrador;
}
