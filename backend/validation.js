import { z } from 'zod';

export const passwordSchema = z.string()
  .min(8, "Password must be at least 8 characters")
  .max(16, "Password must be at most 16 characters")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character");

export const emailSchema = z.string().email("Invalid email address");

export const nameSchema = z.string()
  .min(20, "Name must be at least 20 characters")
  .max(60, "Name must be at most 60 characters");

export const addressSchema = z.string()
  .max(400, "Address must be at most 400 characters")
  .nonempty("Address is required");

// Auth schemas
export const registerSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  address: addressSchema,
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().nonempty("Password is required"), // Don't validate strict rules on login
});

export const updatePasswordSchema = z.object({
  oldPassword: z.string().nonempty("Old password is required"),
  newPassword: passwordSchema,
});

// Admin schemas
export const addUserSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  address: addressSchema,
  role: z.enum(["NORMAL", "SYSTEM_ADMIN"]),
});

export const addStoreSchema = z.object({
  name: z.string().nonempty("Store name is required"),
  email: emailSchema,
  address: z.string().nonempty("Address is required"),
  ownerName: nameSchema,
  ownerEmail: emailSchema,
  ownerPassword: passwordSchema,
  ownerAddress: addressSchema,
});

// Rating schema
export const ratingSchema = z.object({
  value: z.number().int().min(1).max(5),
});
