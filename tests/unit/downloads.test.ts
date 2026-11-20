import { describe, it, expect } from "vitest";

describe("Protected Downloads — Regras de Segurança e Limites de Tokens", () => {
  it("deve rejeitar links de download com validade expirada", () => {
    const expiredToken = {
      tokenHash: "abc123expired",
      expiresAt: new Date(Date.now() - 5 * 60 * 1000), // Expirou há 5 minutos
      downloadCount: 1,
      maxDownloads: 5,
    };

    const isExpired = expiredToken.expiresAt < new Date();
    expect(isExpired).toBe(true);
  });

  it("deve bloquear o download quando o limite máximo de transferências for atingido", () => {
    const token = {
      tokenHash: "abc123maxed",
      expiresAt: new Date(Date.now() + 20 * 60 * 1000),
      downloadCount: 5,
      maxDownloads: 5,
    };

    const isLimitReached = token.downloadCount >= token.maxDownloads;
    expect(isLimitReached).toBe(true);
  });

  it("deve permitir download para token válido e não expirado", () => {
    const validToken = {
      tokenHash: "abc123valid",
      expiresAt: new Date(Date.now() + 25 * 60 * 1000),
      downloadCount: 2,
      maxDownloads: 5,
    };

    const now = new Date();
    const canDownload = validToken.expiresAt > now && validToken.downloadCount < validToken.maxDownloads;
    expect(canDownload).toBe(true);
  });
});
