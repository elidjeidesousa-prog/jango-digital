// Utilitários de formatação para Angola (AOA e Fuso Horário Africa/Luanda)

/**
 * Formata um valor numérico ou Decimal para a moeda oficial Angolana (AOA / Kz).
 * Exemplo: 15000 -> "15.000,00 Kz"
 */
export function formatCurrency(amount: number | string): string {
  const numericAmount = typeof amount === "string" ? parseFloat(amount) : amount;
  if (isNaN(numericAmount)) return "0,00 Kz";

  const formatted = new Intl.NumberFormat("pt-AO", {
    style: "decimal",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
    .format(numericAmount)
    .replace(/\s/g, ".");

  return `${formatted} Kz`;
}

/**
 * Formata uma data no fuso horário oficial de Angola (Africa/Luanda, UTC+1).
 */
export function formatDateLuanda(date: Date | string): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  if (isNaN(dateObj.getTime())) return "";

  return new Intl.DateTimeFormat("pt-AO", {
    timeZone: "Africa/Luanda",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(dateObj);
}
