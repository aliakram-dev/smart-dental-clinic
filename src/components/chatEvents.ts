// Tiny event bridge so any button on the page (e.g. the hero's "Chat With Us")
// can open the Chatbot without sharing React state or a context provider.
export const OPEN_CHAT_EVENT = "smilecare:open-chat";

export function openChat() {
  window.dispatchEvent(new Event(OPEN_CHAT_EVENT));
}
