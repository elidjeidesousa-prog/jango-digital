import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const secret = process.env.NEXTAUTH_SECRET || "jango-digital-secure-production-jwt-token-secret-angola-2026-luanda";
  const token = await getToken({ req, secret });
  const { pathname, search } = req.nextUrl;

  const fullPath = `${pathname}${search}`;

  // 1. Regra de Segurança Máxima para Painel Administrativo (/admin)
  // Exige login obrigatório E papel de administração (OWNER, ADMIN, FINANCE, SUPPORT)
  if (pathname.startsWith("/admin")) {
    if (!token) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("callbackUrl", fullPath);
      return NextResponse.redirect(loginUrl);
    }

    const role = (token.role as string) || "CUSTOMER";
    const allowedAdminRoles = ["OWNER", "ADMIN", "FINANCE", "SUPPORT"];
    if (!allowedAdminRoles.includes(role)) {
      // Cliente sem privilégios administrativos é redirecionado para a área de cliente
      const customerUrl = new URL("/customer", req.url);
      return NextResponse.redirect(customerUrl);
    }
  }

  // 2. Proteção da Área de Cliente (/customer)
  // Exige login obrigatório para ver encomendas, biblioteca, perfil e cursos
  if (pathname.startsWith("/customer")) {
    if (!token) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("callbackUrl", fullPath);
      return NextResponse.redirect(loginUrl);
    }
  }

  // 3. Proteção do Checkout (/checkout)
  // Exige login obrigatório antes de permitir qualquer compra ou transação na loja
  if (pathname.startsWith("/checkout")) {
    if (!token) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("callbackUrl", fullPath);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/customer/:path*",
    "/checkout/:path*",
  ],
};
