import {AppLink} from "../../../app/Link.jsx";
import {availabilityLabel, money} from "../../catalog/views/OfferCard.jsx";

function safeDestination(item) {
 if (typeof item.destination !== "string") return null;
 if (item.type === "offer" && /^\/produto\/[^/?#]+$/.test(item.destination)) return item.destination;
 if (item.type === "store" && /^\/mapa\?detalhe=[^&#]+$/.test(item.destination)) return item.destination;
 return null;
}
export function DiscoveryChatResults({items}) {
 if (!items?.length) return null;
 return <ul className="chat-results">{items.map(item => {
  const destination = safeDestination(item);
  return <li key={`${item.type}-${item.id}`} className="chat-result">
   <strong>{item.name}</strong>
   {item.type === "offer" && <><p>{item.variant}</p><p>Loja: {item.store}</p><p>{money(item.priceCents)}</p><p>{availabilityLabel(item.availability)}</p></>}
   {item.type === "store" && <><p>{item.category}</p><p>{item.floor ? `Piso: ${item.floor}` : "Localização no mapa indisponível"}</p></>}
   {item.isDemo && <p>Dados fictícios de demonstração</p>}
   {destination && <AppLink to={destination}>{item.type === "offer" ? "Ver produto e ofertas" : "Ver detalhes da loja"}</AppLink>}
  </li>;
 })}</ul>;
}
