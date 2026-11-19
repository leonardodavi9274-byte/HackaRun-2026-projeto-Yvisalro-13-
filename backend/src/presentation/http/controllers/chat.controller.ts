import type {Request, Response} from "express";
import {env} from "../../../config/env.ts";
import {parseDiscoveryRequest} from "../../../domain/chat/discovery.ts";
import type {ChatDiscoveryService} from "../../../application/services/chat-discovery.service.ts";
import {ApiError} from "../errors/api-error.ts";

export function chatController(service: ChatDiscoveryService) {
 return async (req: Request, res: Response) => {
  const input = parseDiscoveryRequest(req.body);
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_resolve, reject) => { timer = setTimeout(() => { controller.abort(); reject(new Error("timeout")); }, env.chatTimeoutSeconds * 1000); });
  try {
   const data = await Promise.race([service.discover(input, controller.signal), timeout]);
   res.setHeader("Cache-Control", "no-store");
   res.json({data});
  } catch {
   throw new ApiError(503, "CHAT_UNAVAILABLE", "O assistente está indisponível. Use a busca de produtos.");
  } finally { if (timer) clearTimeout(timer); }
 };
}
