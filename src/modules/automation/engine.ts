import { prisma } from "@/lib/prisma";

export type AutomationTrigger =
  | "ORDER_CREATED"
  | "PAYMENT_CONFIRMED"
  | "DELIVERY_COMPLETED"
  | "TICKET_OPENED";

export interface AutomationEvent {
  trigger: AutomationTrigger;
  referenceId: string;
  payload: Record<string, unknown>;
}

export interface AutomationResult {
  executed: boolean;
  actionTaken: string;
  details?: Record<string, unknown>;
}

/**
 * Motor de Automações Operacionais do Jango Digital.
 * Regras:
 * - Operações estritamente idempotentes (não duplica execuções financeiras ou de entrega).
 * - Registo auditável em histórico imutável.
 */
export async function runAutomationPipeline(
  event: AutomationEvent
): Promise<AutomationResult> {
  // Verificar se o evento já foi processado para evitar execuções duplicadas
  const existingLog = await prisma.auditLog.findFirst({
    where: {
      action: `AUTOMATION_${event.trigger}`,
      resourceId: event.referenceId,
    },
  });

  if (existingLog) {
    return {
      executed: false,
      actionTaken: "SKIPPED_DUPLICATE",
      details: { reason: "Evento já processado anteriormente (idempotência)." },
    };
  }

  let actionTaken = "NONE";

  switch (event.trigger) {
    case "ORDER_CREATED":
      actionTaken = "NOTIFY_CUSTOMER_PENDING_PAYMENT_AND_INSTRUCTIONS";
      break;

    case "PAYMENT_CONFIRMED":
      actionTaken = "TRIGGER_AUTOMATIC_DIGITAL_ENTITLEMENT_AND_WELCOME";
      break;

    case "DELIVERY_COMPLETED":
      actionTaken = "GENERATE_LIBRARY_ACCESS_TOKEN_READY_STATE";
      break;

    case "TICKET_OPENED":
      actionTaken = "ALERT_SUPPORT_QUEUE_LUANDA";
      break;
  }

  // Registar a execução da automação em auditoria
  await prisma.auditLog.create({
    data: {
      action: `AUTOMATION_${event.trigger}`,
      resource: "automation_engine",
      resourceId: event.referenceId,
      details: {
        actionTaken,
        payload: event.payload as any,
        executedAt: new Date().toISOString(),
      },
    },
  });

  return {
    executed: true,
    actionTaken,
    details: { referenceId: event.referenceId },
  };
}
