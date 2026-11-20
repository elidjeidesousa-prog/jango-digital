"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const verifyPaymentSchema = z.object({
  paymentId: z.string().uuid("ID de pagamento inválido."),
  decision: z.enum(["APPROVED", "REJECTED"]),
  reason: z.string().optional(),
  adminUserId: z.string().uuid().optional(),
});

export type VerifyPaymentInput = z.infer<typeof verifyPaymentSchema>;

/**
 * Validação e reconciliação administrativa de pagamentos.
 * Regra inegociável: A aprovação do pagamento executa a concessão automática e idempotente
 * de todos os produtos digitais e cursos inclusos na encomenda para a biblioteca do cliente.
 */
export async function verifyPaymentAction(input: VerifyPaymentInput) {
  const validation = verifyPaymentSchema.safeParse(input);
  if (!validation.success) {
    return {
      success: false,
      error: validation.error.errors[0]?.message ?? "Dados inválidos.",
    };
  }

  const { paymentId, decision, reason, adminUserId } = validation.data;

  // 1. Procurar o registo do pagamento com a encomenda associada
  const payment = await prisma.payment.findUnique({
    where: { id: paymentId },
    include: {
      order: {
        include: {
          items: {
            include: {
              product: {
                include: {
                  course: true,
                },
              },
            },
          },
        },
      },
    },
  });

  if (!payment) {
    return { success: false, error: "Pagamento não encontrado." };
  }

  if (payment.status === "PAID") {
    return { success: false, error: "Este pagamento já foi confirmado anteriormente." };
  }

  const now = new Date();

  // Execução transacional (ACID)
  return await prisma.$transaction(async (tx) => {
    if (decision === "APPROVED") {
      // 1. Atualizar estado do pagamento
      await tx.payment.update({
        where: { id: paymentId },
        data: {
          status: "PAID",
          verifiedAt: now,
          verifiedByUserId: adminUserId ?? null,
        },
      });

      // 2. Atualizar estado da encomenda
      await tx.order.update({
        where: { id: payment.orderId },
        data: {
          status: "COMPLETED",
        },
      });

      // 3. Registar evento no histórico imutável
      await tx.paymentEvent.create({
        data: {
          paymentId: payment.id,
          eventType: "VERIFIED_APPROVED",
          previousStatus: payment.status,
          newStatus: "PAID",
          payload: {
            verifiedBy: adminUserId ?? "SYSTEM_ADMIN",
            amount: payment.amount.toString(),
            verifiedAt: now.toISOString(),
          },
        },
      });

      // 4. Concessão digital automática (Biblioteca & Cursos) para cada item da encomenda
      for (const item of payment.order.items) {
        // A) Adicionar à Biblioteca Digital do Cliente (Customer Library)
        await tx.customerLibrary.upsert({
          where: {
            userId_productId: {
              userId: payment.order.userId,
              productId: item.productId,
            },
          },
          update: {
            status: "ACTIVE",
          },
          create: {
            userId: payment.order.userId,
            productId: item.productId,
            orderId: payment.order.id,
            status: "ACTIVE",
          },
        });

        // B) Se for curso, matricular o aluno automaticamente
        if (item.product.course) {
          await tx.courseEnrollment.upsert({
            where: {
              userId_courseId: {
                userId: payment.order.userId,
                courseId: item.product.course.id,
              },
            },
            update: {
              status: "ACTIVE",
            },
            create: {
              userId: payment.order.userId,
              courseId: item.product.course.id,
              orderId: payment.order.id,
              status: "ACTIVE",
            },
          });
        }

        // C) Atualizar o registo de entrega digital como concluído
        await tx.digitalDelivery.upsert({
          where: {
            orderItemId: item.id,
          },
          update: {
            status: "DELIVERED",
            deliveredAt: now,
          },
          create: {
            orderId: payment.order.id,
            orderItemId: item.id,
            userId: payment.order.userId,
            status: "DELIVERED",
            deliveredAt: now,
          },
        });
      }

      // 5. Registar auditoria de aprovação
      await tx.auditLog.create({
        data: {
          userId: adminUserId ?? null,
          action: "PAYMENT_APPROVED_AND_DELIVERED",
          resource: "payments",
          resourceId: payment.id,
          details: {
            orderNumber: payment.order.orderNumber,
            amount: payment.amount.toString(),
            itemsCount: payment.order.items.length,
          },
        },
      });

      revalidatePath("/admin/payments");
      revalidatePath("/customer/orders");
      revalidatePath("/customer/library");
      revalidatePath("/customer/courses");

      return {
        success: true,
        message: "Pagamento aprovado e produtos liberados com sucesso na conta do cliente.",
      };
    } else {
      // Rejeição fundamentada
      await tx.payment.update({
        where: { id: paymentId },
        data: {
          status: "FAILED",
          rejectionReason: reason || "Comprovativo não identificado ou dados bancários divergentes.",
          verifiedAt: now,
          verifiedByUserId: adminUserId ?? null,
        },
      });

      await tx.paymentEvent.create({
        data: {
          paymentId: payment.id,
          eventType: "VERIFIED_REJECTED",
          previousStatus: payment.status,
          newStatus: "FAILED",
          payload: {
            reason: reason || "Rejeição administrativa",
            rejectedAt: now.toISOString(),
          },
        },
      });

      await tx.auditLog.create({
        data: {
          userId: adminUserId ?? null,
          action: "PAYMENT_REJECTED",
          resource: "payments",
          resourceId: payment.id,
          details: {
            reason: reason || "Rejeição administrativa",
          },
        },
      });

      revalidatePath("/admin/payments");
      revalidatePath("/customer/orders");

      return {
        success: true,
        message: "Pagamento rejeitado e registo de auditoria gerado.",
      };
    }
  });
}
