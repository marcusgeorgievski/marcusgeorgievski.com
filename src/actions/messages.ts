"use server";

import { z } from "zod";
import sql from "../lib/db";
import { messageSchema } from "@/lib/message";

// Server actions are public POST endpoints, so each one checks the same key
// the page was unlocked with rather than trusting the caller.

export async function deleteMessage(id: number, key: string) {
  if (!process.env.MESSAGE_KEY || key !== process.env.MESSAGE_KEY) {
    throw new Error("Unauthorized");
  }
  const results = await sql`DELETE FROM "Message" WHERE id = ${id}`;
  return results;
}

export async function createMessage(
  values: z.infer<typeof messageSchema>,
  key: string
) {
  if (!process.env.MESSAGES_KEY || key !== process.env.MESSAGES_KEY) {
    return { error: "Something went wrong!" };
  }

  const parsed = messageSchema.safeParse(values);
  if (!parsed.success) {
    return { error: "Something went wrong!" };
  }
  const { name, contact, message } = parsed.data;

  try {
    await sql`INSERT INTO "Message" (name, contact, body) VALUES (${name}, ${contact}, ${message})`;

    if (name.toLocaleLowerCase() == "em") {
      return {
        title: process.env.TITLE,
        description: process.env.THANK,
      };
    }
  } catch (error) {
    console.log(error);
    return {
      error: "Something went wrong!",
    };
  }
}
