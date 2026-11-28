"use server";

import { z } from "zod";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { findLocalUserByEmail, saveLocalUser } from "@/lib/local-store";

export const registerSchema = z.object({
  fullName: z.string().min(3, "O nome completo deve ter pelo menos 3 caracteres."),
  email: z.string().email("Por favor, introduza um endereço de email válido."),
  password: z.string().min(8, "A palavra-passe deve conter pelo menos 8 caracteres."),
  phone: z.string().optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export async function registerCustomer(input: RegisterInput) {
  const validation = registerSchema.safeParse(input);
  if (!validation.success) {
    return {
      success: false,
      error: validation.error.errors[0]?.message ?? "Dados de registo inválidos.",
    };
  }

  const { fullName, email, password, phone } = validation.data;
  const normalizedEmail = email.toLowerCase().trim();

  // 1. Tentar persistência no PostgreSQL via Prisma
  try {
    if (!prisma?.user?.findUnique) {
      throw new Error("Prisma client not connected");
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      return {
        success: false,
        error: "Este endereço de email já se encontra registado.",
      };
    }

    const passwordHash = await bcrypt.hash(password, 12);

    let customerRole = await prisma.role.findUnique({
      where: { name: "CUSTOMER" },
    });

    if (!customerRole) {
      customerRole = await prisma.role.create({
        data: {
          name: "CUSTOMER",
          description: "Cliente com acesso à biblioteca e cursos",
          isSystem: true,
        },
      });
    }

    const newUser = await prisma.user.create({
      data: {
        fullName,
        email: normalizedEmail,
        passwordHash,
        phone: phone || null,
        userRoles: {
          create: {
            roleId: customerRole.id,
          },
        },
      },
      select: {
        id: true,
        email: true,
        fullName: true,
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          userId: newUser.id,
          action: "USER_REGISTERED",
          resource: "users",
          resourceId: newUser.id,
          details: { email: newUser.email },
        },
      });
    } catch {}

    return {
      success: true,
      user: newUser,
    };
  } catch (dbError) {
    // 2. Fallback resiliente: se o PostgreSQL não estiver ativo localmente, gravar no armazenamento local persistente
    const existingLocal = findLocalUserByEmail(normalizedEmail);
    if (existingLocal) {
      return {
        success: false,
        error: "Este endereço de email já se encontra registado.",
      };
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const localUser = {
      id: crypto.randomUUID(),
      fullName,
      email: normalizedEmail,
      passwordHash,
      phone: phone || null,
      role: "CUSTOMER",
      createdAt: new Date().toISOString(),
    };

    saveLocalUser(localUser);

    return {
      success: true,
      user: {
        id: localUser.id,
        email: localUser.email,
        fullName: localUser.fullName,
      },
    };
  }
}
