import {useDiscoveryChatViewModel} from "../viewmodels/useDiscoveryChatViewModel.js";
import {DiscoveryChatResults} from "./DiscoveryChatResults.jsx";
import {MAX_MESSAGE_LENGTH} from "../models/discovery-chat.js";

export function DiscoveryChatView({onClose}) {
 const vm = useDiscoveryChatViewModel();
 return <section className="discovery-chat" aria-labelledby="discovery-chat-title">
  <div className="chat-heading"><h2 id="discovery-chat-title">Assistente de compras com IA</h2>{onClose && <button type="button" onClick={onClose}>Fechar chat</button>}</div>
  <p>Suas mensagens são enviadas à OpenAI para processamento. Não informe dados pessoais, senhas ou dados de pagamento.</p>
  <div className="chat-conversation" aria-live="polite" aria-relevant="additions text">
   {!vm.state.turns.length && <p>Olá! Conte qual produto ou loja você procura.</p>}
   {vm.state.turns.map((turn, index) => <article key={index} className={turn.role === "user" ? "chat-turn chat-user" : "chat-turn chat-assistant"}>
    <p><strong>{turn.role === "user" ? "Você" : "Assistente"}:</strong> {turn.text}</p>
    <DiscoveryChatResults items={turn.items}/>
   </article>)}
   {vm.state.status === "loading" && <p role="status">Consultando o assistente…</p>}
   {vm.state.error && <p role="alert">{vm.state.error}</p>}
  </div>
  <form onSubmit={event => {event.preventDefault(); vm.send();}}>
   <label htmlFor="discovery-chat-input">Sua mensagem</label>
   <textarea id="discovery-chat-input" value={vm.draft} onChange={event => vm.setDraft(event.target.value)} maxLength={MAX_MESSAGE_LENGTH} placeholder="Ex.: onde encontro tênis?" rows="3"/>
   <div className="chat-actions"><button type="submit" disabled={vm.state.status === "loading" || !vm.draft.trim()}>Enviar</button>
    <button type="button" onClick={vm.clear}>Limpar conversa</button>
    {vm.state.status === "error" && <button type="button" onClick={vm.retry}>Tentar novamente</button>}
   </div>
  </form>
  {(vm.state.status === "empty" || vm.state.status === "error") && <p>Você também pode usar a <a href="/buscar">busca de produtos</a>.</p>}
 </section>;
}
