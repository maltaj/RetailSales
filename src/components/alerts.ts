/** Prototype alerts are kept in the shopper's own browser until WhatsApp sign-up is built. */
export interface SavedAlert {
  id: string;
  target: number;
  phone: string;
}
const KEY = "cpt-alerts";

export function loadAlerts(): SavedAlert[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(raw) ? raw.map((a) => ({ id: a.id, target: a.target ?? a.t, phone: a.phone ?? a.ph })) : [];
  } catch {
    return [];
  }
}

export function saveAlerts(alerts: SavedAlert[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(alerts));
  } catch {
    /* storage unavailable: alerts just aren't remembered */
  }
}
