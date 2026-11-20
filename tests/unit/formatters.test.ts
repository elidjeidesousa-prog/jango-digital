import { describe, it, expect } from "vitest";
import { formatCurrency, formatDateLuanda } from "@/lib/formatters";

describe("Formatters — Validação de Moeda e Fuso Horário de Angola", () => {
  it("deve formatar valores monetários corretamente em Kwanza (Kz / AOA)", () => {
    expect(formatCurrency(15000)).toMatch(/15\.000,00\sKz/);
    expect(formatCurrency(0)).toMatch(/0,00\sKz/);
    expect(formatCurrency("25500.50")).toMatch(/25\.500,50\sKz/);
    expect(formatCurrency("invalido")).toBe("0,00 Kz");
  });

  it("deve formatar data no fuso horário de Africa/Luanda", () => {
    // 2026-11-20T12:00:00Z em Luanda (UTC+1) deve ser 13:00
    const utcDate = new Date("2026-11-20T12:00:00Z");
    const formatted = formatDateLuanda(utcDate);
    expect(formatted).toContain("2026");
    expect(formatted).toContain("13:00");
  });
});
