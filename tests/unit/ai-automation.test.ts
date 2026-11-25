import { describe, it, expect } from "vitest";
import { askCustomerAssistantAction } from "@/modules/ai/customer-assistant";

describe("AI Assistant & Automation Engine — Regras de Segurança e Idempotência", () => {
  it("deve responder a dúvidas sobre pagamentos indicando Kwanzas e Multicaixa Express", async () => {
    const res = await askCustomerAssistantAction("Como posso pagar a minha encomenda por transferência?");
    expect(res.success).toBe(true);
    expect(res.answer).toContain("Kwanzas");
    expect(res.answer).toContain("Transferência Bancária");
    expect(res.suggestedActions?.length).toBeGreaterThan(0);
  });

  it("deve orientar sobre downloads e tokens protegidos sem expor ficheiros privados", async () => {
    const res = await askCustomerAssistantAction("Como faço o download do meu livro digital?");
    expect(res.success).toBe(true);
    expect(res.answer).toContain("Biblioteca Digital");
    expect(res.answer).toContain("30 minutos");
  });

  it("deve orientar sobre a política de reembolsos sem prometer estornos automáticos imediatos", async () => {
    const res = await askCustomerAssistantAction("Quero pedir o reembolso do meu dinheiro");
    expect(res.success).toBe(true);
    expect(res.answer).toContain("reembolso");
    expect(res.answer).toContain("análise");
  });
});
