import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import {
  getActionFlags,
  MAX_HISTORY_MESSAGES,
  MAX_MESSAGE_LENGTH,
  type ChatMessage,
} from "@/lib/ai/chat";
import { hospitalAssistantInstructions } from "@/lib/ai/hospitalKnowledge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const CHAT_MODEL = "gemini-3.1-flash-lite";

type ChatRequest = { message?: unknown; history?: unknown };

function isChatMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const message = value as Record<string, unknown>;
  return (message.role === "user" || message.role === "model") && typeof message.text === "string";
}

function parseHistory(value: unknown): ChatMessage[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(isChatMessage)
    .map(({ role, text }) => ({ role, text: text.trim().slice(0, MAX_MESSAGE_LENGTH) }))
    .filter((message) => message.text.length > 0)
    .slice(-MAX_HISTORY_MESSAGES);
}

export async function POST(request: Request) {
  let payload: ChatRequest;
  try {
    payload = await request.json() as ChatRequest;
  } catch {
    return NextResponse.json({ error: "Please send a valid JSON request." }, { status: 400 });
  }

  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  if (!message) return NextResponse.json({ error: "Message cannot be empty." }, { status: 400 });
  if (message.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json({ error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.` }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("GEMINI_API_KEY is not configured.");
    return NextResponse.json({ error: "The assistant is temporarily unavailable." }, { status: 503 });
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY!,
    });

    const history = parseHistory(payload.history);
    const stream = await ai.models.generateContentStream({
      model: CHAT_MODEL,
      contents: [
        ...history.map(({ role, text }) => ({ role, parts: [{ text }] })),
        { role: "user", parts: [{ text: message }] },
      ],
      config: { systemInstruction: hospitalAssistantInstructions, temperature: 0.2, maxOutputTokens: 350 },
    });
    const encoder = new TextEncoder();
    const responseStream = new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            if (chunk.text) controller.enqueue(encoder.encode(chunk.text));
          }
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });
    const actions = getActionFlags(message);
    return new Response(responseStream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Show-Appointment": actions.showAppointmentButton ? "1" : "0",
        "X-Show-Call": actions.showCallButton ? "1" : "0",
        "X-Show-Map": actions.showMapButton ? "1" : "0",
      },
    });
  } catch (error) {
    console.error("Hospital assistant request failed:", error);
    return NextResponse.json({ error: "I'm unable to connect at the moment. Please call the hospital or try again shortly." }, { status: 502 });
  }
}
