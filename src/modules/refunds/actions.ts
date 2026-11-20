"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const requestRefundSchema = z.object({
  userId: z.string().uuid(),
  orderId: z.string().uuid(),
  reason: z.string().min(10, "O motivo deve conter pelo menos 10 caracteres."),
  requestedAmount: z.number().positive("O valor deve ser superior a zero."),
});

const decideRefundSchema = z.object({
  refundRequestId: z.string().uuid(),
  adminUserId: z.string().uuid(),
  decision: z.enum(["APPROVED", "REJECTED"]),
  justification: z.string().min(5, "A justificação deve conter pelo menos 5 caracteres."),
});

const executeRefundSchema = z.object({
  refundRequestId: z.string().uuid(),
  orderId: z.string().uuid(),
  paymentId: z.string().uuid(),
  decisionId: z.string().uuid(),
  adminUserId: z.string().uuid(),
  amount: z.number().positive(),
  executionReference: z.string().min(3, "A referência bancária é obrigatória."),
});

/**
 * 1. O cliente submete um pedido formal de reembolso.
 * Regra: Não executa estorno automático nem revoga acesso de imediato.
 */
export async function requestRefundAction(input: z.infer<typeof requestRefundSchema>) {
  const validation = requestRefundSchema.safeParse(input);
  if (!validation.success) {
    return { success: false, error: validation.error.errors[0]?.message ?? "Dados inválidos." };
  }

  const { userId, orderId, reason, requestedAmount } = validation.data;

  // Verificar se a encomenda pertence ao cliente e se foi paga
  const order = await prisma.order.findFirst({
    where: { id: orderId, userId: userId },
    include: { payment: true },
  });

  if (!order || order.payment?.status !== "PAID") {
    return { success: false, error: "Apenas encomendas com pagamento confirmado podem solicitar reembolso." };
  }

  const existingRequest = await prisma.refundRequest.findFirst({
    where: { orderId: orderId, status: { in: ["PENDING", "APPROVED"] } },
  });

  if (existingRequest) {
    return { success: false, error: "Já existe um pedido de reembolso em análise ou aprovado para esta encomenda." };
  }

  const refundRequest = await prisma.refundRequest.create({
    data: {
      orderId,
      userId,
      reason,
      requestedAmount,
      status: "PENDING",
    },
  });

  await prisma.auditLog.create({
    data: {
      userId,
      action: "REFUND_REQUESTED",
      resource: "refund_requests",
      resourceId: refundRequest.id,
      details: { orderId, requestedAmount },
    },
  });

  revalidatePath(`/customer/orders/${orderId}`);
  revalidatePath("/admin/refunds");

  return { success: true, message: "Pedido de reembolso submetido com sucesso. Está agora em análise administrativa." };
}

/**
 * 2. Administrador analisa e emite a decisão fundamentada.
 */
export async function decideRefundAction(input: z.infer<typeof decideRefundSchema>) {
  const validation = decideRefundSchema.safeParse(input);
  if (!validation.success) {
    return { success: false, error: validation.error.errors[0]?.message ?? "Dados inválidos." };
  }

  const { refundRequestId, adminUserId, decision, justification } = validation.data;

  const request = await prisma.refundRequest.findUnique({
    where: { id: refundRequestId },
  });

  if (!request || request.status !== "PENDING") {
    return { success: false, error: "Pedido de reembolso não encontrado ou já processado." };
  }

  const refundDecision = await prisma.$transaction(async (tx) => {
    // Registar decisão
    const dec = await tx.refundDecision.create({
      data: {
        refundRequestId,
        decidedByUserId: adminUserId,
        decision,
        justification,
      },
    });

    // Atualizar estado do pedido
    await tx.refundRequest.update({
      where: { id: refundRequestId },
      data: { status: decision },
    });

    // Registar auditoria
    await tx.auditLog.create({
      data: {
        userId: adminUserId,
        action: `REFUND_DECISION_${decision}`,
        resource: "refund_decisions",
        resourceId: dec.id,
        details: { justification, refundRequestId },
      },
    });

    return dec;
  });

  revalidatePath("/admin/refunds");

  return { success: true, decision: refundDecision };
}

/**
 * 3. Execução financeira da devolução de fundos (reconciliação bancária do estorno).
 * Revoga acessos à biblioteca e atualiza estados contábeis.
 */
export async function executeRefundAction(input: z.infer<typeof executeRefundSchema>) {
  const validation = executeRefundSchema.safeParse(input);
  if (!validation.success) {
    return { success: false, error: validation.error.errors[0]?.message ?? "Dados inválidos." };
  }

  const { refundRequestId, orderId, paymentId, decisionId, adminUserId, amount, executionReference } = validation.data;

  return await prisma.$transaction(async (tx) => {
    // 1. Criar registo de reembolso executado
    const refund = await tx.refund.create({
      data: {
        orderId,
        paymentId,
        decisionId,
        amount,
        currency: "AOA",
        executedByUserId: adminUserId,
        executionReference,
      },
    });

    // 2. Atualizar estado do pedido de reembolso para EXECUTED
    await tx.refundRequest.update({
      where: { id: refundRequestId },
      data: { status: "EXECUTED" },
    });

    // 3. Atualizar estado da encomenda e pagamento
    await tx.order.update({
      where: { id: orderId },
      data: { status: "REFUNDED" },
    });

    await tx.payment.update({
      where: { id: paymentId },
      data: { status: "REFUNDED" },
    });

    // 4. Revogar acessos na Biblioteca do Cliente e Cursos
    const orderItems = await tx.orderItem.findMany({
      where: { orderId: orderId },
      include: { product: { include: { course: true } } },
    });

    const order = await tx.order.findUnique({ where: { id: orderId } });
    if (order) {
      for (const item of orderItems) {
        await tx.customerLibrary.updateMany({
          where: { userId: order.userId, productId: item.productId },
          data: { status: "REVOKED" },
        });

        if (item.product.course) {
          await tx.courseEnrollment.updateMany({
            where: { userId: order.userId, courseId: item.product.course.id },
            data: { status: "REVOKED" },
          });
        }
      }
    }

    // 5. Auditoria de execução financeira
    await tx.auditLog.create({
      data: {
        userId: adminUserId,
        action: "REFUND_EXECUTED",
        resource: "refunds",
        resourceId: refund.id,
        details: { amount, executionReference, orderId },
      },
    });

    revalidatePath("/admin/refunds");
    revalidatePath("/admin");
    revalidatePath("/customer/orders");
    revalidatePath("/customer/library");

    return { success: true, message: "Reembolso executado com sucesso e acessos revogados." };
  });
}
