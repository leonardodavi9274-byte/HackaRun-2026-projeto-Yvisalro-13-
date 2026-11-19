import {useCallback, useEffect, useRef, useState} from "react";
import {emptyChat, historyForRequest, MAX_MESSAGE_LENGTH} from "../models/discovery-chat.js";
import {chatError, discover} from "../repositories/discovery-chat.repository.js";

export function useDiscoveryChatViewModel() {
 const [state, setState] = useState(emptyChat), [draft, setDraft] = useState("");
 const pending = useRef(null), sequence = useRef(0), turns = useRef([]);
 useEffect(() => () => { sequence.current++; pending.current?.abort(); turns.current = []; }, []);
 const clear = useCallback(() => { sequence.current++; pending.current?.abort(); pending.current = null; turns.current = []; setState(emptyChat()); setDraft(""); }, []);
 const send = useCallback(async (raw, retry = false) => {
  const message = raw.trim();
  if (!message || message.length > MAX_MESSAGE_LENGTH || pending.current) return;
  const oldTurns = retry ? turns.current.slice(0, -1) : turns.current;
  const history = historyForRequest(oldTurns, message);
  const nextTurns = [...oldTurns, {role: "user", text: message}].slice(-6);
  turns.current = nextTurns;
  const controller = new AbortController(), id = ++sequence.current;
  pending.current = controller; setDraft("");
  setState({status: "loading", turns: nextTurns, error: "", lastMessage: message});
  try {
   const result = await discover(message, history, controller.signal);
   if (id !== sequence.current) return;
   if (!result || !["results", "empty", "clarify", "unsupported"].includes(result.status) || typeof result.message !== "string" || !Array.isArray(result.items)) throw new Error("Resposta inválida");
   const updated = [...nextTurns, {role: "assistant", text: result.message, items: result.items}].slice(-6);
   turns.current = updated;
   setState({status: result.status, turns: updated, error: "", lastMessage: message});
  } catch (error) {
   if (id !== sequence.current || error.name === "AbortError") return;
   setState({status: "error", turns: nextTurns, error: chatError(error), lastMessage: message});
  } finally { if (id === sequence.current) pending.current = null; }
 }, []);
 return {state, draft, setDraft, clear, send: () => send(draft), retry: () => send(state.lastMessage, true)};
}
