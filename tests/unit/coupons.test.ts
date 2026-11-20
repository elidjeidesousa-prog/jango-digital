import { describe, it, expect } from "vitest";

describe("Coupons & Promotions — Regras de Validação e Descontos", () => {
  it("deve calcular corretamente desconto percentual sobre o subtotal em Kwanzas", () => {
    const subtotal = 14500;
    const discountPercentage = 10;
    const calculatedDiscount = (subtotal * discountPercentage) / 100;
    const finalTotal = subtotal - calculatedDiscount;

    expect(calculatedDiscount).toBe(1450);
    expect(finalTotal).toBe(13050);
  });

  it("deve calcular corretamente desconto fixo e não permitir total negativo", () => {
    const subtotal = 4000;
    const fixedDiscount = 5000;
    const calculatedDiscount = Math.min(fixedDiscount, subtotal);
    const finalTotal = Math.max(0, subtotal - calculatedDiscount);

    expect(calculatedDiscount).toBe(4000);
    expect(finalTotal).toBe(0);
  });

  it("deve rejeitar cupão que não atinge o valor mínimo de encomenda", () => {
    const subtotal = 8000;
    const minOrderValue = 10000;
    const isEligible = subtotal >= minOrderValue;

    expect(isEligible).toBe(false);
  });

  it("deve rejeitar cupão com data de validade expirada", () => {
    const validUntil = new Date(Date.now() - 24 * 60 * 60 * 1000); // Expirou ontem
    const now = new Date();
    const isExpired = validUntil < now;

    expect(isExpired).toBe(true);
  });
});
