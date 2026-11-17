/**
 * PII-free usage events (Doc 04 "ui.support.*" analytics, Doc 11 monitoring).
 * Events carry ids and outcomes only, never what the visitor typed. They are
 * dispatched as a DOM event and pushed to window.dataLayer when an analytics tag
 * (e.g. Google Tag Manager) is installed; otherwise they go nowhere.
 */
export type RykkoEvent =
  | { name: "open" | "close" | "restart" | "transcript_download" | "voice_start" }
  | { name: "topic"; topic: string }
  | { name: "answer"; entryId: string; via: "chip" | "rules" | "ai" | "page" | "doc" }
  | { name: "fallback" | "clarify"; via: "rules" }
  | { name: "safety"; via: "keyword" | "button" | "server" }
  | { name: "account_notice" }
  | { name: "feedback"; entryId: string; value: "up" | "down" }
  | { name: "ai_error" };

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

export function track(event: RykkoEvent): void {
  if (typeof window === "undefined") return;
  try {
    const payload = { event: `rykko_${event.name}`, ...event, page: window.location.pathname };
    window.dispatchEvent(new CustomEvent("rykko:event", { detail: payload }));
    (window as DataLayerWindow).dataLayer?.push(payload);
  } catch {
    /* analytics must never break the chat */
  }
}
