"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { MessageCircle, Send, X } from "lucide-react";
import { chatbot, clinic } from "@/data/clinic";
import { OPEN_CHAT_EVENT } from "./chatEvents";

type Message = { id: number; from: "bot" | "user"; text: string };

const REPLY_DELAY_MS = 1000;

/**
 * UI-only chatbot: floating button + popup.
 * Mobile: full screen above the sticky call bar. Desktop: 380px popup bottom-right.
 * Every user message gets the same fake reply after 1 second (no backend yet).
 */
export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "bot", text: chatbot.greeting }]);

  const nextId = useRef(1);
  const timers = useRef<number[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLOListElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus(); // return focus to where the user was
  }, []);

  // Let other buttons (e.g. hero "Chat With Us") open the popup.
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  // While open: focus the input, close on Escape, and lock page scroll on mobile (full-screen mode).
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (isMobile) document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  // Keep the newest message in view.
  useEffect(() => {
    listRef.current?.lastElementChild?.scrollIntoView({ block: "end" });
  }, [messages, typing, open]);

  // Clear pending fake replies if the component unmounts.
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function send(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setMessages((m) => [...m, { id: nextId.current++, from: "user", text }]);
    setInput("");
    setTyping(true);
    const t = window.setTimeout(() => {
      setMessages((m) => [...m, { id: nextId.current++, from: "bot", text: chatbot.autoReply }]);
      setTyping(false);
    }, REPLY_DELAY_MS);
    timers.current.push(t);
  }

  return (
    <>
      {/* Floating button: sits above the mobile call bar, bottom-right on desktop. Hidden on mobile while the full-screen chat is open. */}
      <button
        ref={toggleRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-label={open ? chatbot.closeLabel : chatbot.openLabel}
        aria-expanded={open}
        aria-controls="chatbot-panel"
        className={`fixed right-4 bottom-[calc(var(--spacing-callbar)+env(safe-area-inset-bottom)+1rem)] z-50 size-14 cursor-pointer items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-slate-900/20 transition-colors duration-200 hover:bg-primary-dark md:right-6 md:bottom-6 md:flex ${
          open ? "hidden" : "flex"
        }`}
      >
        {open ? <X className="size-6" aria-hidden /> : <MessageCircle className="size-6" aria-hidden />}
      </button>

      {open && (
        <div
          id="chatbot-panel"
          role="dialog"
          aria-labelledby="chatbot-title"
          className="fixed inset-x-0 top-0 bottom-[calc(var(--spacing-callbar)+env(safe-area-inset-bottom))] z-50 flex flex-col bg-white md:inset-auto md:right-6 md:bottom-24 md:h-[min(560px,calc(100dvh-8rem))] md:w-[380px] md:overflow-hidden md:rounded-2xl md:border md:border-slate-200 md:shadow-2xl md:shadow-slate-900/20"
        >
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-slate-100 bg-primary px-4 py-3 text-white">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white p-1.5">
              <Image
                src={clinic.logo.icon.src}
                width={clinic.logo.icon.width}
                height={clinic.logo.icon.height}
                alt=""
                sizes="40px"
                className="size-full object-contain"
              />
            </span>
            <div className="min-w-0 flex-1">
              <h2 id="chatbot-title" className="truncate text-base font-bold">
                {chatbot.title}
              </h2>
              <p className="text-sm text-teal-50">{chatbot.status}</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label={chatbot.closeLabel}
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-xl transition-colors hover:bg-primary-dark"
            >
              <X className="size-6" aria-hidden />
            </button>
          </div>

          {/* Messages (announced to screen readers as they arrive) */}
          <ol ref={listRef} aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto bg-slate-50 p-4">
            {messages.map((m) => (
              <li
                key={m.id}
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-base ${
                  m.from === "user"
                    ? "self-end rounded-br-md bg-primary text-white"
                    : "self-start rounded-bl-md bg-white text-ink shadow-sm ring-1 ring-slate-900/5"
                }`}
              >
                {m.text}
              </li>
            ))}
            {typing && (
              <li
                className="flex gap-1 self-start rounded-2xl rounded-bl-md bg-white px-4 py-3.5 shadow-sm ring-1 ring-slate-900/5"
                aria-label={chatbot.typingLabel}
              >
                {[0, 150, 300].map((delay) => (
                  <span
                    key={delay}
                    className="size-2 rounded-full bg-muted motion-safe:animate-bounce"
                    style={{ animationDelay: `${delay}ms` }}
                  />
                ))}
              </li>
            )}
          </ol>

          {/* Input */}
          <form onSubmit={send} className="flex items-center gap-2 border-t border-slate-100 bg-white p-3">
            <label htmlFor="chatbot-input" className="sr-only">
              {chatbot.inputLabel}
            </label>
            <input
              ref={inputRef}
              id="chatbot-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={chatbot.placeholder}
              autoComplete="off"
              className="min-h-12 min-w-0 flex-1 rounded-xl border border-slate-200 px-4 text-base text-ink placeholder:text-muted focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label={chatbot.sendLabel}
              className="inline-flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-primary text-white transition-colors duration-200 hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="size-5" aria-hidden />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
