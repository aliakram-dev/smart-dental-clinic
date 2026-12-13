"use client";

import type { ReactNode } from "react";
import { openChat } from "./chatEvents";

/** A button that opens the Chatbot popup. Lets server components keep their own markup. */
export default function OpenChatButton({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <button type="button" onClick={openChat} className={className} aria-haspopup="dialog">
      {children}
    </button>
  );
}
