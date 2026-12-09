import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().trim().email("Format email tidak valid").max(120),
  username: z
    .string()
    .trim()
    .min(2, "Username minimal 2 karakter")
    .max(24, "Username maksimal 24 karakter")
    .regex(/^[a-zA-Z0-9_-]+$/, "Username hanya boleh huruf, angka, _ atau -"),
  password: z
    .string()
    .min(8, "Password minimal 8 karakter")
    .max(72, "Password maksimal 72 karakter"),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Format email tidak valid").max(120),
  password: z.string().min(1, "Password wajib diisi").max(72),
});

export const questCreateSchema = z.object({
  title: z.string().trim().min(1, "Judul quest wajib diisi").max(120, "Maksimal 120 karakter"),
  xpReward: z.number().int().min(5).max(500).default(25),
});

export const questPatchSchema = z.object({
  title: z.string().trim().min(1).max(120).optional(),
  completed: z.boolean().optional(),
});

export const sessionCompleteSchema = z.object({
  mode: z.enum(["focus", "break"]),
  durationSecs: z.number().int().min(60).max(7200),
});

export const noteUpdateSchema = z.object({
  content: z.string().max(10000, "Catatan maksimal 10.000 karakter"),
});
