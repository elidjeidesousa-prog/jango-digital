"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const createTicketSchema = z.object({
  userId: z.string().uuid("ID de utilizador inválido."),
  subject: z.string().min(5, "O assunto deve ter pelo menos 5 caracteres."),
  category: z.string().default("GENERAL"),
  priority: z.enum(["LOW", "NORMAL", "HIGH", "URGENT"]).default("NORMAL"),
  message: z.string().min(10, "A descrição do problema deve ter pelo menos 10 caracteres."),
});

export type CreateTicketInput = z.infer<typeof createTicketSchema>;

/**
 * Cria um novo ticket de suporte para o cliente.
 */
export async function createSupportTicketAction(input: CreateTicketInput) {
  const validation = createTicketSchema.safeParse(input);
  if (!validation.success) {
    return {
      success: false,
      error: validation.error.errors[0]?.message ?? "Dados inválidos.",
    };
  }

  const { userId, subject, category, priority, message } = validation.data;

  // Gerar número único do ticket (e.g. TC-2026-00001)
  const ticketCount = await prisma.supportTicket.count();
  const ticketNumber = `TC-2026-${String(ticketCount + 1).padStart(5, "0")}`;

  const ticket = await prisma.supportTicket.create({
    data: {
      ticketNumber,
      userId,
      subject,
      category,
      priority,
      status: "OPEN",
      messages: {
        create: {
          senderId: userId,
          message,
          isInternal: false,
        },
      },
    },
  });

  revalidatePath("/customer/support");
  revalidatePath("/admin/support");

  return {
    success: true,
    ticketNumber: ticket.ticketNumber,
  };
}
