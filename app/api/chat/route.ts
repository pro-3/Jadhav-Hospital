import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import {
  getActionFlags,
  MAX_HISTORY_MESSAGES,
  MAX_MESSAGE_LENGTH,
  type ChatMessage,
  type ChatResponse,
} from "@/lib/ai/chat";
import { hospitalAssistantInstructions } from "@/lib/ai/hospitalKnowledge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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

    const models = await ai.models.list();

    console.log(models);
    const history = parseHistory(payload.history);
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        ...history.map(({ role, text }) => ({ role, parts: [{ text }] })),
        { role: "user", parts: [{ text: message }] },
      ],
      config: { systemInstruction: hospitalAssistantInstructions, temperature: 0.2, maxOutputTokens: 600 },
    });
    const reply = response.text?.trim();
    if (!reply) throw new Error("Gemini returned an empty response.");

    const result: ChatResponse = { reply, ...getActionFlags(message) };
    return NextResponse.json(result);
  } catch (error) {
    console.error("Hospital assistant request failed:", error);
    return NextResponse.json({ error: "I'm unable to connect at the moment. Please call the hospital or try again shortly." }, { status: 502 });
  }
}
