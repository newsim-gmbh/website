// Schlanker GA4-Helfer für die Guides-KI-Leiste. Die Website bindet aktuell
// noch kein GA4 ein — ruft also ins Leere, bis das nachgerüstet wird. Die
// Events sind trotzdem schon verdrahtet, damit dafür später nichts am
// Guides-Code mehr geändert werden muss.
export function trackEvent(name: string, params?: Record<string, string>): void {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === "function") {
    gtag("event", name, params);
  }
}
