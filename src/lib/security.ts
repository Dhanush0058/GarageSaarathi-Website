import { z } from "zod";

/**
 * Strip dangerous HTML/script characters from user-supplied strings.
 */
export function sanitizeText(input: string): string {
  return input
    .replace(/[<>]/g, "")
    .replace(/javascript:/gi, "")
    .replace(/on\w+=/gi, "")
    .trim();
}

/**
 * Simple in-memory sliding-window rate limiter for API routes.
 */
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  identifier: string,
  limit = 20,
  windowMs = 60_000
): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const existing = rateLimitStore.get(identifier);

  if (!existing || existing.resetAt <= now) {
    const resetAt = now + windowMs;
    rateLimitStore.set(identifier, { count: 1, resetAt });
    return { allowed: true, remaining: limit - 1, resetAt };
  }

  if (existing.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, limit - existing.count),
    resetAt: existing.resetAt,
  };
}

export const leadSchema = z.object({
  fullName: z.string().min(2).max(100).transform(sanitizeText),
  garageName: z.string().min(2).max(120).transform(sanitizeText),
  phone: z
    .string()
    .regex(/^[+\d\s()-]{7,20}$/, "Invalid phone number format")
    .transform(sanitizeText),
  email: z.string().email().max(150).optional().or(z.literal("")),
  workshopType: z.enum([
    "Car Garage",
    "Bike Workshop",
    "EV Garage",
    "Multi-Branch",
    "Detailing & Tyre",
    "Fleet Workshop",
  ]),
  city: z.string().min(2).max(80).transform(sanitizeText),
});

export const jobCardSchema = z.object({
  vehicleReg: z
    .string()
    .min(4)
    .max(20)
    .transform((v) => sanitizeText(v).toUpperCase()),
  vehicleModel: z.string().min(2).max(80).transform(sanitizeText),
  customerName: z.string().min(2).max(100).transform(sanitizeText),
  customerPhone: z
    .string()
    .regex(/^[+\d\s()-]{7,20}$/, "Invalid phone number")
    .transform(sanitizeText),
  serviceType: z.string().min(2).max(120).transform(sanitizeText),
  estimatedAmount: z.number().min(0).max(10_000_000),
  mechanicName: z.string().min(2).max(80).transform(sanitizeText),
});
