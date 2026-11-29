import { z } from "zod";

export const messageSchema = z.object({
  name: z.string().min(1, {
    message: "Name required",
  }),
  contact: z.string(),
  message: z.string().min(1, {
    message: "Message required",
  }),
});

export interface Message {
  id: number;
  name: string;
  contact: string;
  body: string;
  createdAt: string;
}

export const MESSAGE_LIMITS = [10, 100, 500, 1000] as const;

// newest first unless explicitly asked for oldest
export function parseOldestFirst(order?: string): boolean {
  return order === "oldest";
}

// "all" or a missing/unknown value falls back to the smallest page
export function parseLimit(n?: string): number | null {
  if (n === "all") return null;
  const limit = Number(n);
  return (MESSAGE_LIMITS as readonly number[]).includes(limit)
    ? limit
    : MESSAGE_LIMITS[0];
}
