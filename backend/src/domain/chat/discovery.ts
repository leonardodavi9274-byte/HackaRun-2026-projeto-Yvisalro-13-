import {ApiError} from "../../presentation/http/errors/api-error.ts";

export type ChatTurn = {role: "user" | "assistant"; text: string};
export type DiscoveryRequest = {message: string; history: ChatTurn[]};
export type DiscoveryIntent = {intent: "product_search" | "store_search" | "clarify" | "unsupported"; query: string | null; minPriceCents: number | null; maxPriceCents: number | null};
export type DiscoveryStatus = "results" | "empty" | "clarify" | "unsupported";
const object = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
const exact = (v: Record<string, unknown>, keys: string[]) => Object.keys(v).every(k => keys.includes(k));
const validText = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0 && v.length <= 1000;
export function parseDiscoveryRequest(v: unknown): DiscoveryRequest {
 const invalid = () => new ApiError(400, "INVALID_CHAT_INPUT", "Confira a mensagem e tente novamente.");
 if (!object(v) || !exact(v, ["message", "history"]) || !validText(v.message)) throw invalid();
 const history = v.history === undefined ? [] : v.history;
 if (!Array.isArray(history) || history.length > 6) throw invalid();
 const turns: ChatTurn[] = history.map((turn: unknown) => {
  if (!object(turn) || !exact(turn, ["role", "text"]) || (turn.role !== "user" && turn.role !== "assistant") || !validText(turn.text)) throw invalid();
  return {role: turn.role, text: turn.text.trim()};
 });
 return {message: v.message.trim(), history: turns};
}
export function parseIntent(v: unknown): DiscoveryIntent {
 if (!object(v) || !exact(v, ["intent", "query", "minPriceCents", "maxPriceCents"]) || !["product_search", "store_search", "clarify", "unsupported"].includes(String(v.intent)) ||
     !(v.query === null || typeof v.query === "string" && v.query.trim().length > 0 && v.query.length <= 200) ||
     ![v.minPriceCents, v.maxPriceCents].every(n => n === null || typeof n === "number" && Number.isSafeInteger(n) && n >= 0) ||
     typeof v.minPriceCents === "number" && typeof v.maxPriceCents === "number" && v.minPriceCents > v.maxPriceCents) throw new Error("Invalid intent");
 const intent = v.intent as DiscoveryIntent["intent"];
 if ((intent === "product_search" || intent === "store_search") && (typeof v.query !== "string" || !v.query.trim())) throw new Error("Invalid query");
 return {intent, query: typeof v.query === "string" ? v.query.trim() : null, minPriceCents: v.minPriceCents as number | null, maxPriceCents: v.maxPriceCents as number | null};
}
