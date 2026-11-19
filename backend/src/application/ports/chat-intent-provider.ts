import type {DiscoveryIntent, DiscoveryRequest} from "../../domain/chat/discovery.ts";
export interface ChatIntentProvider {
 interpret(input: DiscoveryRequest, signal: AbortSignal): Promise<DiscoveryIntent>;
}
