"use server";

import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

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

  // 1. Verificar se o email já está em uso
  const existingUser = await prisma.user.findUnique({
    where: { email: normalizedEmail },
  });

  if (existingUser) {
    return {
      success: false,
      error: "Este endereço de email já se encontra registado.",
    };
  }

  // 2. Hash seguro de senha
  const passwordHash = await bcrypt.hash(password, 12);

  // 3. Obter ou criar papel de CLIENTE (CUSTOMER)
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

  // 4. Criar utilizador e associar papel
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

  // 5. Registar auditoria de criação de conta
  await prisma.auditLog.create({
    data: {
      userId: newUser.id,
      action: "USER_REGISTERED",
      resource: "users",
      resourceId: newUser.id,
      details: { email: newUser.email },
    },
  });

  return {
    success: true,
    user: newUser,
  };
}
