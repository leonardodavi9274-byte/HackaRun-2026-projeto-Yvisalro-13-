import type {DiscoveryRequest} from "../../domain/chat/discovery.ts";
import type {ChatIntentProvider} from "../ports/chat-intent-provider.ts";
import type {CatalogSearchService} from "./catalog-search.service.ts";
import type {MallService} from "./mall.service.ts";

const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR").trim();
export class ChatDiscoveryService {
 readonly provider: ChatIntentProvider; readonly catalog: CatalogSearchService; readonly mall: MallService;
 constructor(provider: ChatIntentProvider, catalog: CatalogSearchService, mall: MallService) { this.provider=provider; this.catalog=catalog; this.mall=mall; }
 async discover(input: DiscoveryRequest, signal: AbortSignal) {
  const intent = await this.provider.interpret(input, signal);
  if (intent.intent === "clarify") return {status: "clarify", message: "Qual produto, categoria ou loja você procura?", items: []};
  if (intent.intent === "unsupported") return {status: "unsupported", message: "Posso ajudar a encontrar lojas e produtos do shopping.", items: []};
  if (!intent.query) throw new Error("Invalid query");
  if (intent.intent === "product_search") {
   const result = await this.catalog.search({q: intent.query,
    minPriceCents: intent.minPriceCents === null ? undefined : String(intent.minPriceCents),
    maxPriceCents: intent.maxPriceCents === null ? undefined : String(intent.maxPriceCents)});
   const items = result.offers.slice(0, 10).map(offer => ({
    type: "offer", id: offer.id, name: offer.product.name, variant: offer.variant.label,
    store: offer.store.name, priceCents: offer.priceCents, availability: offer.availability,
    isDemo: offer.isDemo, destination: "/produto/" + encodeURIComponent(offer.variant.id)
   }));
   return items.length ? {status: "results", message: "Encontrei estas ofertas no catálogo:", items} : {status: "empty", message: "Não encontrei produtos para essa busca. Tente outra descrição.", items};
  }
  const data = await this.mall.activeMall();
  const query = normalize(intent.query);
  const items = data.stores.filter(s => [s.name, s.category.label, s.specialty ?? ""].some(value => normalize(value).includes(query))).slice(0, 10).map(store => ({
   type: "store", id: store.id, name: store.name, category: store.category.label,
   floor: data.map.document.floors.find(f => f.id === store.floorId)?.name ?? null,
   isDemo: store.isDemo || data.mall.isDemo,
   destination: "/mapa?detalhe=" + encodeURIComponent(store.id)
  }));
  return items.length ? {status: "results", message: "Encontrei estas lojas:", items} : {status: "empty", message: "Não encontrei lojas para essa busca. Tente outra descrição.", items};
 }
}
