
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { criarSessao } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const email = String(body.email || "").trim().toLowerCase();
    const senha = String(body.senha || "");

    if (!email || !senha) {
      return NextResponse.json(
        { erro: "Informe seu e-mail e sua senha." },
        { status: 400 }
      );
    }

    const administrador = await prisma.administrador.findUnique({
      where: { email },
    });

    if (!administrador) {
      return NextResponse.json(
        { erro: "E-mail ou senha inválidos." },
        { status: 401 }
      );
    }

    const senhaValida = await bcrypt.compare(
      senha,
      administrador.senhaHash
    );

    if (!senhaValida) {
      return NextResponse.json(
        { erro: "E-mail ou senha inválidos." },
        { status: 401 }
      );
    }

    const token = await criarSessao(administrador.id);
    const cookieStore = await cookies();

    cookieStore.set("monize_admin_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return NextResponse.json({
      sucesso: true,
      mensagem: "Login realizado com sucesso.",
    });
  } catch (error) {
    console.error("Erro no login:", error);

    return NextResponse.json(
      { erro: "Não foi possível realizar o login." },
      { status: 500 }
    );
  }
}
