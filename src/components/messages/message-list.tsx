"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { deleteMessage } from "@/actions/messages";
import { useTransition } from "react";
import { Message, MESSAGE_LIMITS } from "@/lib/message";
import { Button } from "@/components/ui/button";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  DashboardIcon,
  SectionIcon,
  TrashIcon,
} from "@radix-ui/react-icons";

interface MessageListProps {
  messages: Message[];
  total: number;
  limit: number | null;
  oldestFirst: boolean;
  listKey: string;
}

const dateFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  month: "short",
  day: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

// e.g. "Nov 18 2026 - 03:04 PM" (Eastern time)
function formatDate(date: string | Date) {
  const p = Object.fromEntries(
    dateFormat.formatToParts(new Date(date)).map((x) => [x.type, x.value])
  );
  return `${p.month} ${p.day} ${p.year} - ${p.hour}:${p.minute} ${p.dayPeriod}`;
}

export default function MessageList({
  messages,
  total,
  limit,
  oldestFirst,
  listKey,
}: MessageListProps) {
  const [open, setOpen] = useState(false);
  const [grid, setGrid] = useState(false);
  const [pending, setPending] = useState<Message | null>(null);
  const [isPending, startTransition] = useTransition();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // copies the current params so changing one setting keeps the other
  function setParam(name: string, value: string) {
    const params = new URLSearchParams(searchParams);
    params.set(name, value);
    startTransition(() => {
      router.replace(`${pathname}?${params}`, { scroll: false });
    });
  }

  function askDelete(message: Message) {
    setPending(message);
    dialogRef.current?.showModal();
  }

  function confirmDelete() {
    if (!pending) return;
    const id = pending.id;
    startTransition(async () => {
      await deleteMessage(id, listKey);
      dialogRef.current?.close();
      router.refresh();
    });
  }

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="font-mono text-slate-600 text-xs hover:text-slate-300 flex items-center gap-2"
      >
        {open ? <ChevronUpIcon /> : <ChevronDownIcon />} messages (
        {total}){" "}
      </button>

      {open && (
        <>
          <div className="flex items-center gap-2 mt-2">
            <button onClick={() => setGrid(false)} className="p-1">
              <SectionIcon
                className={`${!grid ? "text-primary" : "text-muted-foreground/50"} text-sm`}
              />
            </button>
            <button onClick={() => setGrid(true)} className="p-1">
              <DashboardIcon
                className={`${grid ? "text-primary" : "text-muted-foreground/50"} text-xs`}
              />
            </button>
            <label className="ml-auto flex items-center gap-2 font-mono text-xs text-slate-500">
              show last
              <select
                value={limit ?? "all"}
                onChange={(e) => setParam("n", e.target.value)}
                disabled={isPending}
                className="rounded border bg-background px-1.5 py-0.5 text-slate-700"
              >
                {MESSAGE_LIMITS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
                <option value="all">all</option>
              </select>
            </label>
            <select
              aria-label="Sort order"
              value={oldestFirst ? "oldest" : "newest"}
              onChange={(e) => setParam("order", e.target.value)}
              disabled={isPending}
              className="rounded border bg-background px-1.5 py-0.5 font-mono text-xs text-slate-700"
            >
              <option value="newest">newest first</option>
              <option value="oldest">oldest first</option>
            </select>
          </div>
          <div
            className={`grid grid-cols-1 ${
              grid && "sm:grid-cols-2"
            } mt-8 gap-10`}
          >
            {messages.map((message) => {
              const date = formatDate(message.createdAt);

              return (
                <div key={message.id} className="relative border-l-2 pl-2">
                  <div className="font-mono text-xs dark:text-slate-600 text-slate-500 mb-2">
                    <p>{message.name}</p>
                    <p>{date}</p>
                    <p className="font-mono text-xs dark:text-slate-600 text-slate-500">
                      {message.contact}
                    </p>
                  </div>
                  <p className="font-mono text-xs dark:text-slate-300 text-slate-800 text-wrap break-words ">
                    {message.body}
                  </p>

                  <button
                    disabled={isPending}
                    onClick={() => askDelete(message)}
                    aria-label="Delete message"
                  >
                    <TrashIcon className="text-red-800 text-xs top-2 right-2 absolute opacity-60" />
                  </button>
                </div>
              );
            })}
          </div>
        </>
      )}

      <dialog
        ref={dialogRef}
        onClose={() => setPending(null)}
        className="m-auto w-[min(22rem,calc(100%-2rem))] rounded-lg border bg-background p-5 text-sm shadow-lg backdrop:bg-black/30"
      >
        <p className="font-medium text-foreground">Delete this message?</p>
        {pending && (
          <p className="mt-1 line-clamp-2 text-muted-foreground">
            From {pending.name}: “{pending.body}”
          </p>
        )}
        <div className="mt-5 flex justify-end gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => dialogRef.current?.close()}
            disabled={isPending}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={confirmDelete}
            disabled={isPending}
          >
            {isPending ? "Deleting…" : "Delete"}
          </Button>
        </div>
      </dialog>
    </div>
  );
}
