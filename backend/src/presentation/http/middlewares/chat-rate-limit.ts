import type {RequestHandler} from "express";
import {env, chatReady} from "../../../config/env.ts";
import {ApiError} from "../errors/api-error.ts";

// Apenas desenvolvimento local. Em produção a borda deve impor limite compartilhado.
export function chatRateLimit(): RequestHandler {
 const buckets = new Map<string, {count: number; expires: number}>();
 return (req, _res, next) => {
  if (!chatReady()) return next(new ApiError(503, "CHAT_UNAVAILABLE", "O assistente está indisponível. Use a busca de produtos."));
  if (env.chatRateMode === "edge") return next();
  const now = Date.now();
  for (const [key, bucket] of buckets) if (bucket.expires <= now) buckets.delete(key);
  // O socket, não um cabeçalho encaminhado pelo cliente, identifica a origem local.
  const key = req.socket.remoteAddress ?? "unknown";
  let bucket = buckets.get(key);
  if (!bucket) { bucket = {count: 0, expires: now + env.chatRateWindowSeconds * 1000}; buckets.set(key, bucket); }
  if (bucket.count >= env.chatRateLimit) return next(new ApiError(429, "CHAT_RATE_LIMIT", "Muitas solicitações. Tente novamente mais tarde.", undefined, Math.ceil((bucket.expires - now) / 1000)));
  bucket.count++;
  next();
 };
}
