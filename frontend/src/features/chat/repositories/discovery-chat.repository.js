import {mutate, HttpError, isNetworkFailure} from "../../../shared/services/http-client.js";
export async function discover(message, history, signal) {
 return mutate("/chat/discovery", "POST", {message, history}, {signal});
}
export function chatError(error) {
 if (isNetworkFailure(error)) return "Sem conexão. Confira sua rede e tente novamente.";
 if (error instanceof HttpError && error.status === 429) return "Muitas mensagens em pouco tempo. Aguarde antes de tentar novamente.";
 if (error instanceof HttpError && error.status === 400) return "Confira sua mensagem e tente novamente.";
 return "O assistente está indisponível no momento. Tente novamente ou use a busca de produtos.";
}
