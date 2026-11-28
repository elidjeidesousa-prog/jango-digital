import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  { params }: { params: { token: string } }
) {
  const tokenHash = params.token;

  if (!tokenHash) {
    return NextResponse.json(
      { error: "Token de download não fornecido." },
      { status: 400 }
    );
  }

  // 1. Procurar o token e dados do ficheiro
  const tokenRecord = await prisma.downloadToken.findUnique({
    where: { tokenHash },
    include: {
      productFile: {
        include: {
          product: true,
        },
      },
      library: true,
    },
  });

  if (!tokenRecord) {
    return NextResponse.json(
      { error: "Token de download inválido ou inexistente." },
      { status: 404 }
    );
  }

  // 2. Verificar expiração
  const now = new Date();
  if (tokenRecord.expiresAt < now) {
    return NextResponse.json(
      { error: "O link de download expirou. Por favor, gere um novo link na sua biblioteca." },
      { status: 410 }
    );
  }

  // 3. Verificar limite de descargas
  if (tokenRecord.downloadCount >= tokenRecord.maxDownloads) {
    return NextResponse.json(
      { error: "Limite de transferências atingido para este link. Solicite um novo na sua biblioteca." },
      { status: 429 }
    );
  }

  // 4. Incrementar contador e registar auditoria de download
  const ip = req.headers.get("x-forwarded-for") || req.ip || "127.0.0.1";
  const userAgent = req.headers.get("user-agent") || "Desconhecido";

  await prisma.$transaction([
    prisma.downloadToken.update({
      where: { id: tokenRecord.id },
      data: {
        downloadCount: { increment: 1 },
      },
    }),
    prisma.downloadLog.create({
      data: {
        downloadTokenId: tokenRecord.id,
        userId: tokenRecord.userId,
        ipAddress: ip,
        userAgent: userAgent,
      },
    }),
  ]);

  // 5. Em produção com S3/R2 privado, aqui é gerada a URL pré-assinada ou redirecionamento seguro
  // Para ambiente de desenvolvimento, retornamos a confirmação da entrega segura
  const filename = tokenRecord.productFile.originalFilename;

  return new NextResponse(
    `[Jango Digital - Ficheiro Seguro: ${filename}]\nConteúdo protegido entregue com sucesso para a conta autorizada.`,
    {
      status: 200,
      headers: {
        "Content-Type": tokenRecord.productFile.mimeType || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${encodeURIComponent(filename)}"`,
        "Cache-Control": "no-store, no-cache, must-revalidate, private",
      },
    }
  );
}
