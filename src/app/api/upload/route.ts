
import { NextRequest, NextResponse } from "next/server";
import { obterAdministrador } from "@/lib/proteger-admin";
import cloudinary from "@/lib/cloudinary";

export const runtime = "nodejs";

const TAMANHO_MAXIMO = 5 * 1024 * 1024;

export async function POST(request: NextRequest) {
  try {
    const administrador = await obterAdministrador();

    if (!administrador || administrador.role !== "ADMIN") {
      return NextResponse.json(
        { erro: "Acesso não autorizado para esta operação." },
        { status: administrador ? 403 : 401 }
      );
    }

    if (
      !process.env.CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      return NextResponse.json(
        { erro: "Armazenamento de imagens não configurado." },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const arquivo = formData.get("imagem");

    if (!(arquivo instanceof File)) {
      return NextResponse.json(
        { erro: "Selecione uma imagem." },
        { status: 400 }
      );
    }

    const formatosPermitidos = [
      "image/png",
      "image/jpeg",
    ];

    if (!formatosPermitidos.includes(arquivo.type)) {
      return NextResponse.json(
        { erro: "Formato inválido. Utilize PNG, JPG ou JPEG." },
        { status: 400 }
      );
    }

    if (arquivo.size === 0) {
      return NextResponse.json(
        { erro: "O arquivo está vazio." },
        { status: 400 }
      );
    }

    if (arquivo.size > TAMANHO_MAXIMO) {
      return NextResponse.json(
        { erro: "A imagem deve ter no máximo 5 MB." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(
      await arquivo.arrayBuffer()
    );

    const resultado = await new Promise<any>(
      (resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              folder: "monize-joias-artesanais/produtos",
              resource_type: "image",
              allowed_formats: ["png", "jpg", "jpeg"],
              transformation: [
                {
                  width: 1200,
                  height: 1200,
                  crop: "limit",
                  quality: "auto",
                  fetch_format: "auto",
                },
              ],
            },
            (erro, resultado) => {
              if (erro) {
                reject(erro);
                return;
              }

              resolve(resultado);
            }
          )
          .end(buffer);
      }
    );

    return NextResponse.json({
      sucesso: true,
      mensagem: "Imagem enviada com sucesso!",
      imagem: resultado.secure_url,
    });
  } catch (erro) {
    console.error("Erro no upload:", erro);

    return NextResponse.json(
      { erro: "Não foi possível enviar a imagem." },
      { status: 500 }
    );
  }
}
