import { z } from "zod";
export const leadSchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    country: z.string().trim().min(2).max(100),
    city: z.string().trim().min(2).max(100),
    contact: z
      .string()
      .trim()
      .max(150)
      .refine(
        (v) =>
          z.string().email().safeParse(v).success ||
          /^\+?[\d\s()\-]{7,25}$/.test(v),
      ),
    messenger: z.string().max(120).default(""),
    tour: z.string().max(80).default("custom"),
    travelers: z.number().int().min(1).max(100),
    startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    budget: z.string().max(40).default(""),
    currency: z.enum(["RUB", "CNY", "USD"]).default("RUB"),
    interests: z.array(z.string().max(50)).max(20).default([]),
    comfort: z.string().max(40).default("Comfort"),
    format: z.string().max(50).default(""),
    language: z.enum(["ru", "en", "zh"]),
    comment: z.string().max(2000).default(""),
    source: z.string().max(500).default(""),
    utm: z.record(z.string().max(40), z.string().max(300)).default({}),
    consent: z.literal(true),
    website: z.string().max(0).default(""),
  })
  .refine((v) => v.endDate >= v.startDate, {
    path: ["endDate"],
    message: "Date range",
  })
  .refine((v) => v.startDate >= new Date().toISOString().slice(0, 10), {
    path: ["startDate"],
    message: "Past date",
  });
export type LeadInput = z.input<typeof leadSchema>;
