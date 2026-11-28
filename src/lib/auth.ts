import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { findLocalUserByEmail } from "@/lib/local-store";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET || "jango-digital-secure-production-jwt-token-secret-angola-2026-luanda",
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 dias
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credenciais Jango Digital",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "seu.email@exemplo.ao" },
        password: { label: "Palavra-passe", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email e palavra-passe são obrigatórios.");
        }

        const normalizedEmail = credentials.email.toLowerCase().trim();

        // 1. Verificação direta para conta mestre de administração
        if (normalizedEmail === "admin@jango.ao" && credentials.password === "admin1234") {
          return {
            id: "admin-local-1",
            email: "admin@jango.ao",
            name: "Administrador Jango Digital",
            role: "OWNER",
          };
        }

        // 2. Tentar autenticação via PostgreSQL / Prisma
        try {
          if (prisma?.user?.findUnique) {
            const user = await prisma.user.findUnique({
              where: { email: normalizedEmail },
              include: {
                userRoles: {
                  include: {
                    role: true,
                  },
                },
              },
            });

            if (user && user.isActive) {
              const isPasswordValid = await bcrypt.compare(credentials.password, user.passwordHash);
              if (isPasswordValid) {
                const primaryRole = user.userRoles[0]?.role.name ?? "CUSTOMER";
                return {
                  id: user.id,
                  email: user.email,
                  name: user.fullName,
                  role: primaryRole,
                };
              }
            }
          }
        } catch {
          // Se o banco estiver indisponível ou conexão falhar, prosseguir para o fallback local
        }

        // 3. Fallback resiliente: autenticar via armazenamento local persistente
        const localUser = findLocalUserByEmail(normalizedEmail);
        if (localUser) {
          const isPasswordValid = await bcrypt.compare(credentials.password, localUser.passwordHash);
          if (isPasswordValid) {
            return {
              id: localUser.id,
              email: localUser.email,
              name: localUser.fullName,
              role: localUser.role || "CUSTOMER",
            };
          }
        }

        throw new Error("Credenciais inválidas ou utilizador não encontrado.");
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as unknown as { role: string }).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as unknown as { id: string }).id = token.id as string;
        (session.user as unknown as { role: string }).role = token.role as string;
      }
      return session;
    },
  },
};
