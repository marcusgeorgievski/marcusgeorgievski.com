import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import HomePageContent from "../page-content";
import MsgButton from "@/components/core/msg-button";
import MessageForm from "@/components/messages/message-form";
import Messages from "@/components/messages/messages";
import { parseLimit, parseOldestFirst } from "@/lib/message";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ key: string }>;
  searchParams: Promise<{
    m?: string;
    foo?: string;
    n?: string;
    order?: string;
  }>;
}) {
  const { key } = await params;
  const { m, foo, n, order } = await searchParams;
  const route = process.env.MESSAGES_ROUTE;
  const formKey = process.env.MESSAGES_KEY;
  const listKey = process.env.MESSAGE_KEY;

  const showForm = !!formKey && m === formKey;
  const showList = !!listKey && foo === listKey;

  if (!route || key !== route) notFound();

  return (
    <div className="space-y-16">
      {showForm && (
        <MsgButton buttonText={process.env.BUTTON || undefined} />
      )}

      <HomePageContent />

      <section className="flex flex-col gap-12">
        {showForm && <MessageForm formKey={formKey} />}
        {showList && (
          <Suspense fallback={<div>Loading...</div>}>
            <Messages
              listKey={listKey}
              limit={parseLimit(n)}
              oldestFirst={parseOldestFirst(order)}
            />
          </Suspense>
        )}
      </section>
    </div>
  );
}
