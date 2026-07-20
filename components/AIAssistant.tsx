"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck,
  ExternalLink,
  LoaderCircle,
  MapPin,
  Phone,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { hospital } from "@/lib/data/site";
import type { ChatResponse } from "@/lib/ai/chat";

type DisplayMessage = ChatResponse & {
  id: string;
  role: "user" | "assistant";
  timestamp: Date;
  initial?: boolean;
};

const initialMessage: DisplayMessage = {
  id: "welcome",
  role: "assistant",
  timestamp: new Date(),
  initial: true,
  reply: "Namaste! I’m the virtual assistant for Jadhav Multispeciality Hospital. How can I help you today?",
  showAppointmentButton: false,
  showCallButton: false,
  showMapButton: false,
};

const quickActions = [
  "Book Appointment",
  "Departments",
  "Doctors",
  "Emergency",
  "Insurance",
  "Ayurveda",
  "Health Packages",
  "Location",
];

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit" }).format(date);
}

function MarkdownText({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1.5 break-words">
      {lines.map((line, index) => {
        const content = line.replace(/^[-*]\s+/, "");
        const isBullet = /^[-*]\s+/.test(line);
        const nodes = content.split(/(https?:\/\/[^\s]+|\*\*[^*]+\*\*)/g).map((part, partIndex) => {
          if (/^https?:\/\//.test(part)) {
            const url = part.replace(/[.,!?)]+$/, "");
            return <a key={partIndex} href={url} target="_blank" rel="noreferrer" className="underline decoration-sage/60 underline-offset-2 hover:text-bark">{url}</a>;
          }
          if (part.startsWith("**") && part.endsWith("**")) return <strong key={partIndex} className="font-semibold">{part.slice(2, -2)}</strong>;
          return part;
        });
        return <p key={`${line}-${index}`} className={isBullet ? "flex gap-1.5" : ""}>{isBullet && <span aria-hidden>•</span>}<span>{nodes}</span></p>;
      })}
    </div>
  );
}

export default function AIAssistant({ initialOpen = false }: { initialOpen?: boolean }) {
  const [open, setOpen] = useState(initialOpen);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<DisplayMessage[]>([initialMessage]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading, error, open]);

  async function sendMessage(value: string) {
    const text = value.trim();
    if (!text || isLoading) return;

    const userMessage: DisplayMessage = {
      id: crypto.randomUUID(), role: "user", reply: text, timestamp: new Date(),
      showAppointmentButton: false, showCallButton: false, showMapButton: false,
    };
    const previousMessages = messages.filter((message) => !message.initial).slice(-6);
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setError(null);
    setIsLoading(true);

    let timeout: number | undefined;
    try {
      const controller = new AbortController();
      timeout = window.setTimeout(() => controller.abort(), 30_000);
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: previousMessages.map((message) => ({ role: message.role === "assistant" ? "model" : "user", text: message.reply })),
        }),
        signal: controller.signal,
      });
      window.clearTimeout(timeout);
      if (!response.ok || !response.body) {
        const body: { error?: string } = await response.json().catch(() => ({}));
        throw new Error(body.error ?? "Unable to send your message.");
      }

      const assistantId = crypto.randomUUID();
      const actionFlags = {
        showAppointmentButton: response.headers.get("x-show-appointment") === "1",
        showCallButton: response.headers.get("x-show-call") === "1",
        showMapButton: response.headers.get("x-show-map") === "1",
      };
      setMessages((current) => [...current, { id: assistantId, role: "assistant", timestamp: new Date(), reply: "", ...actionFlags }]);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setMessages((current) => current.map((item) => item.id === assistantId ? { ...item, reply } : item));
      }
      reply += decoder.decode();
      if (!reply.trim()) throw new Error("The assistant returned an empty response.");
    } catch (requestError) {
      setError(requestError instanceof DOMException && requestError.name === "AbortError" ? "The assistant took too long. Please try again." : requestError instanceof Error ? requestError.message : "I'm unable to connect at the moment. Please call the hospital or try again shortly.");
    } finally {
      if (timeout) window.clearTimeout(timeout);
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(input);
    }
  }

  return (
    <div className="fixed bottom-24 right-5 z-50 lg:bottom-8 lg:right-8">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }} aria-label="Jadhav Hospital virtual assistant"
            className="absolute bottom-16 right-0 flex h-[min(72vh,580px)] w-[min(92vw,390px)] flex-col overflow-hidden rounded-[22px] border border-hairline bg-card shadow-[var(--shadow-float)]"
          >
            <header className="shrink-0 flex items-start justify-between bg-bark px-5 py-4 text-linen">
              <div className="flex items-center gap-2.5"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage/90"><Sparkles size={16} /></span><div><p className="font-ui text-[13px] font-medium">Care Assistant</p><p className="font-ui text-[11px] text-linen/60">Jadhav Hospital</p></div></div>
              <button type="button" aria-label="Close assistant" onClick={() => setOpen(false)} className="rounded-md p-1 text-linen/70 hover:bg-linen/10 hover:text-linen"><X size={18} /></button>
            </header>

            <div ref={scrollRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain touch-pan-y bg-linen/45 px-4 py-4">
              {messages.map((message) => (
                <div key={message.id} className={message.role === "user" ? "ml-8" : "mr-5"}>
                  <div className={message.role === "user" ? "rounded-2xl rounded-br-md bg-bark px-3.5 py-3 font-body text-[13px] leading-relaxed text-linen" : "rounded-2xl rounded-bl-md border border-hairline bg-card px-3.5 py-3 font-body text-[13px] leading-relaxed text-ink/85"}>
                    <MarkdownText text={message.reply} />
                  </div>
                  <p className={message.role === "user" ? "mt-1 text-right font-ui text-[10px] text-ink/40" : "mt-1 font-ui text-[10px] text-ink/40"}>{formatTime(message.timestamp)}</p>
                  {message.role === "assistant" && (message.showAppointmentButton || message.showCallButton || message.showMapButton) && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {message.showAppointmentButton && <a href={`https://wa.me/${hospital.whatsappNumber}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3 py-2 font-ui text-[11px] font-medium text-linen hover:bg-sage-deep"><CalendarCheck size={13} />Book Appointment</a>}
                      {message.showCallButton && <a href={`tel:${hospital.emergencyPhone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 rounded-full bg-bark px-3 py-2 font-ui text-[11px] font-medium text-linen hover:bg-bark-deep"><Phone size={13} />Call Hospital</a>}
                      {message.showMapButton && <a href={hospital.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-card px-3 py-2 font-ui text-[11px] font-medium text-bark hover:bg-sand"><MapPin size={13} />Open Google Maps<ExternalLink size={11} /></a>}
                    </div>
                  )}
                </div>
              ))}
              {isLoading && <div className="mr-5 flex w-fit items-center gap-2 rounded-2xl rounded-bl-md border border-hairline bg-card px-3.5 py-3 font-body text-[13px] text-ink/65"><LoaderCircle size={15} className="animate-spin text-sage" />Thinking…</div>}
              {error && <div className="mr-5 rounded-2xl border border-red-200 bg-red-50 px-3.5 py-3 font-body text-[13px] leading-relaxed text-red-800"><p>{error}</p><button type="button" onClick={() => void sendMessage(messages.at(-1)?.role === "user" ? messages.at(-1)?.reply ?? "" : "")} className="mt-2 font-ui text-[11px] font-medium underline underline-offset-2">Retry</button></div>}
            </div>

            <div className="shrink-0 border-t border-hairline bg-card px-3 py-3">
              <div className="mb-2 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]">
                {quickActions.map((action) => <button key={action} type="button" onClick={() => void sendMessage(action)} disabled={isLoading} className="shrink-0 rounded-full border border-hairline bg-linen px-2.5 py-1.5 font-ui text-[10px] font-medium text-bark hover:border-sage hover:bg-sand disabled:opacity-50">{action}</button>)}
              </div>
              <form onSubmit={handleSubmit} className="flex items-end gap-2 rounded-2xl border border-hairline bg-linen px-3 py-2 focus-within:border-sage">
                <textarea value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKeyDown} disabled={isLoading} rows={1} maxLength={1500} aria-label="Ask the hospital assistant" placeholder="Ask about hospital care…" className="max-h-24 min-h-5 flex-1 resize-none bg-transparent font-body text-[13px] text-ink outline-none placeholder:text-ink/40 disabled:opacity-60" />
                <button type="submit" disabled={!input.trim() || isLoading} aria-label="Send message" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bark text-linen hover:bg-sage disabled:cursor-not-allowed disabled:opacity-40"><Send size={14} /></button>
              </form>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
      {!open && <motion.button aria-label="Open care assistant" onClick={() => setOpen(true)} whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} className="flex h-14 w-14 items-center justify-center rounded-full bg-sage text-linen shadow-lg shadow-bark/20 hover:bg-sage-deep"><Sparkles size={20} /></motion.button>}
    </div>
  );
}
