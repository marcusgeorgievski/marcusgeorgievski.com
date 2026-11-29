import { getMessageCount, getMessages } from "@/lib/messages";
import MessageList from "@/components/messages/message-list";

export default async function Messages({
  listKey,
  limit,
  oldestFirst,
}: {
  listKey: string;
  limit: number | null;
  oldestFirst: boolean;
}) {
  const [messages, total] = await Promise.all([
    getMessages(limit),
    getMessageCount(),
  ]);

  // the query always picks the newest `limit` rows; this only flips how they're shown
  if (oldestFirst) messages.reverse();

  return (
    <MessageList
      messages={messages}
      total={total}
      limit={limit}
      oldestFirst={oldestFirst}
      listKey={listKey}
    />
  );
}
