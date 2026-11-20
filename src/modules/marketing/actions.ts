"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const createCouponSchema = z.object({
  code: z.string().min(3, "O código deve ter pelo menos 3 caracteres.").max(30),
  discountType: z.enum(["PERCENTAGE", "FIXED"]),
  discountValue: z.number().positive("O valor do desconto deve ser superior a zero."),
  maxUses: z.number().int().positive().optional().nullable(),
  minOrderValue: z.number().positive().optional().nullable(),
  validUntil: z.string().optional().nullable(),
});

const applyCouponSchema = z.object({
  code: z.string().min(1, "Introduza o código do cupão."),
  subtotal: z.number().positive(),
});

export type CreateCouponInput = z.infer<typeof createCouponSchema>;

/**
 * Cria um novo cupão promocional no catálogo.
 */
export async function createCouponAction(input: CreateCouponInput) {
  const validation = createCouponSchema.safeParse(input);
  if (!validation.success) {
    return { success: false, error: validation.error.errors[0]?.message ?? "Dados inválidos." };
  }

  const { code, discountType, discountValue, maxUses, minOrderValue, validUntil } = validation.data;
  const normalizedCode = code.toUpperCase().trim();

  const existing = await prisma.coupon.findUnique({
    where: { code: normalizedCode },
  });

  if (existing) {
    return { success: false, error: "Já existe um cupão ativo com este código." };
  }

  const coupon = await prisma.coupon.create({
    data: {
      code: normalizedCode,
      discountType,
      discountValue,
      maxUses: maxUses ?? null,
      minOrderValue: minOrderValue ?? null,
      validUntil: validUntil ? new Date(validUntil) : null,
      isActive: true,
    },
  });

  revalidatePath("/admin/coupons");
  return { success: true, coupon };
}

/**
 * Validação rigorosa de cupão de desconto no servidor.
 * Calcula o valor exato a deduzir em Kwanzas (AOA).
 */
export async function validateAndApplyCouponAction(code: string, subtotal: number) {
  const normalizedCode = code.toUpperCase().trim();

  const coupon = await prisma.coupon.findUnique({
    where: { code: normalizedCode },
  });

  if (!coupon || !coupon.isActive) {
    return { success: false, error: "Cupão inválido ou inativo." };
  }

  const now = new Date();
  if (coupon.validUntil && coupon.validUntil < now) {
    return { success: false, error: "Este cupão de desconto já expirou." };
  }

  if (coupon.maxUses && coupon.currentUses >= coupon.maxUses) {
    return { success: false, error: "Este cupão atingiu o limite máximo de utilizações." };
  }

  if (coupon.minOrderValue && subtotal < Number(coupon.minOrderValue)) {
    return {
      success: false,
      error: `Este cupão exige um valor mínimo de encomenda de ${coupon.minOrderValue} Kz.`,
    };
  }

  let calculatedDiscount = 0;
  const numDiscountValue = Number(coupon.discountValue);

  if (coupon.discountType === "PERCENTAGE") {
    calculatedDiscount = (subtotal * numDiscountValue) / 100;
  } else {
    calculatedDiscount = Math.min(numDiscountValue, subtotal);
  }

  return {
    success: true,
    coupon: {
      id: coupon.id,
      code: coupon.code,
      discountType: coupon.discountType,
      discountValue: numDiscountValue,
      calculatedDiscount: Math.round(calculatedDiscount * 100) / 100,
    },
  };
}
