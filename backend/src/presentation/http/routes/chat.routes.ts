import {Router} from "express";
import type {ChatDiscoveryService} from "../../../application/services/chat-discovery.service.ts";
import {chatController} from "../controllers/chat.controller.ts";
import {chatRateLimit} from "../middlewares/chat-rate-limit.ts";
export function chatRoutes(service: ChatDiscoveryService) {
 const router = Router();
 router.post("/discovery", chatRateLimit(), chatController(service));
 return router;
}
