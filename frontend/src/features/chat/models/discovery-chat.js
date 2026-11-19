export const MAX_MESSAGE_LENGTH = 1000;
export const historyForRequest = (turns, message) => {
 const history = turns.slice(-6).map(({role, text}) => ({role, text}));
 while (history.length && new TextEncoder().encode(JSON.stringify({message, history})).length > 10240) history.shift();
 return history;
};
export const emptyChat = () => ({status: "idle", turns: [], error: "", lastMessage: ""});
