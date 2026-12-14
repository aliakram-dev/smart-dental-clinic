"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { MessageCircle, Send, X } from "lucide-react";
import { askClinic } from "@/app/actions/chat";
import { createChatLead } from "@/app/actions/lead";
import { chatbot, clinic } from "@/data/clinic";
import { findPhoneInText, formatPhone } from "@/lib/phone";
import { OPEN_CHAT_EVENT } from "./chatEvents";

type Message = { id: number; from: "bot" | "user"; text: string; link?: { href: string; label: string } };

const REPLY_DELAY_MS = 1000;

/**
 * Chatbot: floating button + popup.
 * Mobile: full screen above the sticky call bar. Desktop: 380px popup bottom-right.
 * Replies come from the clinic's FAQs, prices, doctors and hours (rule-based, no AI) through a Server Action.
 * When it can't answer, it offers a call-back once; a message containing a phone number is saved as a lead.
 */
export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "bot", text: chatbot.greeting }]);

  const nextId = useRef(1);
  const askedPhone = useRef(false); // ask for a number only once per visit
  const leadSaved = useRef(false); // save at most one lead per visit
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

  // Clear pending reply timers if the component unmounts.
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const addBot = (text: string, link?: Message["link"]) =>
    setMessages((m) => [...m, { id: nextId.current++, from: "bot", text, link }]);

  function send(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    const userTexts = [...messages.filter((m) => m.from === "user").map((m) => m.text), text];
    setMessages((m) => [...m, { id: nextId.current++, from: "user", text }]);
    setInput("");
    setTyping(true);

    // A phone number in the message: save it as a lead, with the chat so far as context.
    const phone = leadSaved.current ? null : findPhoneInText(text);
    if (phone) {
      leadSaved.current = true;
      const started = Date.now();
      createChatLead({ phone, message: userTexts.join("\n") })
        .then((r) => (r.ok ? chatbot.leadSaved(formatPhone(phone)) : r.error))
        .catch(() => {
          leadSaved.current = false; // network failure: let them try again
          return chatbot.leadError;
        })
        .then((reply) => {
          // Keep the same short "typing" pause as other replies.
          const t = window.setTimeout(() => {
            addBot(reply);
            setTyping(false);
          }, Math.max(0, REPLY_DELAY_MS - (Date.now() - started)));
          timers.current.push(t);
        });
      return;
    }

    const started = Date.now();
    askClinic(text)
      .catch(() => ({ matched: true, text: chatbot.error, link: undefined }))
      .then((answer) => {
        // Keep a short "typing" pause so instant answers don't feel abrupt.
        const t = window.setTimeout(() => {
          addBot(answer.text, answer.link);
          // Couldn't answer: offer a call-back, once per visit.
          if (!answer.matched && !askedPhone.current && !leadSaved.current) {
            askedPhone.current = true;
            addBot(chatbot.askPhone);
          }
          setTyping(false);
        }, Math.max(0, REPLY_DELAY_MS - (Date.now() - started)));
        timers.current.push(t);
      });
  }

  return (
    <>
      {/* Floating button on tablet/desktop only. On phones the chat opens from the bottom bar instead. */}
      <button
        ref={toggleRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-label={open ? chatbot.closeLabel : chatbot.openLabel}
        aria-expanded={open}
        aria-controls="chatbot-panel"
        className="fixed right-6 bottom-6 z-50 hidden size-14 cursor-pointer items-center justify-center rounded-full bg-ink text-ivory shadow-lg shadow-ink/20 transition-colors duration-200 hover:bg-primary md:flex"
      >
        {open ? <X className="size-6" aria-hidden /> : <MessageCircle className="size-6" aria-hidden />}
      </button>

      {open && (
        <div
          id="chatbot-panel"
          role="dialog"
          aria-labelledby="chatbot-title"
          className="fixed inset-x-0 top-0 bottom-[calc(var(--spacing-callbar)+env(safe-area-inset-bottom))] z-50 flex flex-col bg-ivory md:inset-auto md:right-6 md:bottom-24 md:h-[min(560px,calc(100dvh-8rem))] md:w-[380px] md:overflow-hidden md:rounded-3xl md:border md:border-ink/10 md:shadow-2xl md:shadow-ink/15"
        >
          {/* Header */}
          <div className="on-dark flex items-center gap-3 bg-ink px-4 py-3 text-ivory">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ivory p-1.5">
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
              <h2 id="chatbot-title" className="truncate font-serif text-lg">
                {chatbot.title}
              </h2>
              <p className="flex items-center gap-1.5 text-sm text-ivory/75">
                <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                {chatbot.status}
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label={chatbot.closeLabel}
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-ivory/10"
            >
              <X className="size-6" aria-hidden />
            </button>
          </div>

          {/* Messages (announced to screen readers as they arrive) */}
          <ol ref={listRef} aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
            {messages.map((m) => (
              <li
                key={m.id}
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-base ${
                  m.from === "user"
                    ? "self-end rounded-br-md bg-ink text-ivory"
                    : "self-start rounded-bl-md border border-ink/10 bg-white text-ink"
                }`}
              >
                {m.text}
                {m.link && (
                  <a
                    href={m.link.href}
                    {...(m.link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="mt-2 flex min-h-11 items-center font-semibold text-primary underline underline-offset-4 hover:text-ink"
                  >
                    {m.link.label}
                  </a>
                )}
              </li>
            ))}
            {typing && (
              <li
                className="flex gap-1 self-start rounded-2xl rounded-bl-md border border-ink/10 bg-white px-4 py-3.5"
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
          <form onSubmit={send} className="flex items-center gap-2 border-t border-ink/10 bg-white p-3">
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
              className="min-h-12 min-w-0 flex-1 rounded-full border border-ink/15 bg-ivory px-4 text-base text-ink placeholder:text-muted focus:border-primary focus:bg-white focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label={chatbot.sendLabel}
              className="inline-flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ink text-ivory transition-colors duration-200 hover:bg-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="size-5" aria-hidden />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
