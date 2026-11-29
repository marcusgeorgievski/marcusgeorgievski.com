"use client";

import { Button } from "../ui/button";
import { scrollTo } from "@/lib/utils";
import { ArrowDownIcon, HeartFilledIcon } from "@radix-ui/react-icons";

export default function MsgButton({ buttonText }: { buttonText?: string }) {
  return (
    <Button
      onClick={() => scrollTo("message", true)}
      className="flex items-center gap-2  transition-colors bg-indigo-300 text-indigo-900"
    >
      <HeartFilledIcon />
      {buttonText}
      <ArrowDownIcon />
    </Button>
  );
}
