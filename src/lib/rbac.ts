// Controlo de Acesso Baseado em Papéis (RBAC) para o Jango Digital

export type RoleName = "OWNER" | "ADMIN" | "MANAGER" | "SUPPORT" | "CUSTOMER";

export const ROLE_HIERARCHY: Record<RoleName, number> = {
  OWNER: 50,
  ADMIN: 40,
  MANAGER: 30,
  SUPPORT: 20,
  CUSTOMER: 10,
};

/**
 * Verifica se um utilizador possui nível de autoridade igual ou superior a um papel especificado.
 */
export function hasMinimumRole(userRole: RoleName, minimumRequiredRole: RoleName): boolean {
  return (ROLE_HIERARCHY[userRole] ?? 0) >= (ROLE_HIERARCHY[minimumRequiredRole] ?? 0);
}

/**
 * Valida se o utilizador possui privilégios de acesso ao Jango Control Center (painel de administração).
 */
export function canAccessAdmin(userRole?: string | null): boolean {
  if (!userRole) return false;
  return ["OWNER", "ADMIN", "MANAGER", "SUPPORT"].includes(userRole.toUpperCase());
}

/**
 * Valida se o utilizador pode verificar pagamentos ou aprovar reembolsos.
 */
export function canManageFinance(userRole?: string | null): boolean {
  if (!userRole) return false;
  return ["OWNER", "ADMIN"].includes(userRole.toUpperCase());
}
