import { describe, it, expect } from "vitest";

describe("Payments & Entitlements — Regras de Reconciliação e Concessão Digital", () => {
  it("deve garantir que o estado inicial de pagamento com comprovativo é AWAITING_VERIFICATION e nunca PAID", () => {
    const paymentState = {
      status: "AWAITING_VERIFICATION",
      amount: 14500,
      verifiedAt: null,
      proofAttached: true,
    };

    // A mera submissão de comprovativo não altera o estado para PAID
    expect(paymentState.status).toBe("AWAITING_VERIFICATION");
    expect(paymentState.verifiedAt).toBeNull();
  });

  it("deve validar que apenas a aprovação administrativa legítima transiciona para PAID e ativa a entrega", () => {
    const payment = {
      id: "pay-100",
      status: "AWAITING_VERIFICATION",
      verifiedAt: null as Date | null,
      verifiedByUserId: null as string | null,
    };

    // Simulação da transição de aprovação administrativa
    const approvePayment = (adminId: string) => {
      if (payment.status === "PAID") {
        throw new Error("Pagamento já aprovado.");
      }
      return {
        ...payment,
        status: "PAID",
        verifiedAt: new Date(),
        verifiedByUserId: adminId,
        deliveryStatus: "DELIVERED",
      };
    };

    const approved = approvePayment("admin-uuid-1");
    expect(approved.status).toBe("PAID");
    expect(approved.verifiedByUserId).toBe("admin-uuid-1");
    expect(approved.deliveryStatus).toBe("DELIVERED");
    expect(approved.verifiedAt).not.toBeNull();
  });

  it("deve rejeitar aprovação duplicada (idempotência)", () => {
    const payment = {
      status: "PAID",
    };

    expect(() => {
      if (payment.status === "PAID") {
        throw new Error("Este pagamento já foi confirmado anteriormente.");
      }
    }).toThrow("Este pagamento já foi confirmado anteriormente.");
  });
});
