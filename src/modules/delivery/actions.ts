"use server";

import crypto from "crypto";
import { prisma } from "@/lib/prisma";

export interface GenerateDownloadTokenResult {
  success: boolean;
  downloadUrl?: string;
  expiresAt?: string;
  error?: string;
}

/**
 * Gera um token de download temporário e seguro para um ativo digital adquirido.
 * Regras:
 * - Valida se o cliente detém a concessão ativa (CustomerLibrary).
 * - Define validade estrita de 30 minutos (TTL).
 * - Limite máximo de 5 downloads por token gerado.
 */
export async function generateDownloadTokenAction(
  userId: string,
  libraryId: string
): Promise<GenerateDownloadTokenResult> {
  // 1. Verificar se a concessão existe e está ativa para este utilizador
  const libraryItem = await prisma.customerLibrary.findFirst({
    where: {
      id: libraryId,
      userId: userId,
      status: "ACTIVE",
    },
    include: {
      product: {
        include: {
          files: {
            where: { isActive: true },
            take: 1,
          },
        },
      },
    },
  });

  if (!libraryItem || !libraryItem.product.files[0]) {
    return {
      success: false,
      error: "Produto não encontrado ou acesso não autorizado na biblioteca.",
    };
  }

  const productFile = libraryItem.product.files[0];

  // 2. Gerar token criptográfico único
  const tokenHash = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000); // 30 minutos

  // 3. Persistir o token temporário
  await prisma.downloadToken.create({
    data: {
      libraryId: libraryItem.id,
      productFileId: productFile.id,
      userId: userId,
      tokenHash: tokenHash,
      expiresAt: expiresAt,
      maxDownloads: 5,
      downloadCount: 0,
    },
  });

  return {
    success: true,
    downloadUrl: `/api/v1/downloads/${tokenHash}`,
    expiresAt: expiresAt.toISOString(),
  };
}
