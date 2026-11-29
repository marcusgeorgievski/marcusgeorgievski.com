import sql from "./db";
import { Message } from "./message";

// Deliberately not server actions: only server components call these, so they
// never get a public endpoint.

// Newest first; the LIMIT runs in Postgres so only the rows shown are read out.
export async function getMessages(limit: number | null) {
  try {
    const results: Message[] = await sql`
      SELECT * FROM "Message"
      ORDER BY "createdAt" DESC
      ${limit ? sql`LIMIT ${limit}` : sql``}
    `;
    return results;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function getMessageCount() {
  try {
    const [{ count }] = await sql`SELECT COUNT(*)::int AS count FROM "Message"`;
    return count as number;
  } catch (error) {
    console.error(error);
    return 0;
  }
}
