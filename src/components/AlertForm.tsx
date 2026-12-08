"use client";
import { useEffect, useState } from "react";
import { rand } from "@/lib/deals";
import { loadAlerts, saveAlerts } from "./alerts";

export function AlertForm({ productId, productName, suggested }: { productId: string; productName: string; suggested: number }) {
  const [target, setTarget] = useState(String(suggested));
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [existing, setExisting] = useState(false);

  useEffect(() => {
    const saved = loadAlerts().find((a) => a.id === productId);
    if (saved) {
      setTarget(String(saved.target));
      setPhone(saved.phone);
      setExisting(true);
      setMessage({ ok: true, text: `Alert set for below ${rand(saved.target)}.` });
    }
  }, [productId]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const t = parseFloat(target);
    if (!(t > 0) || phone.replace(/\D/g, "").length < 9) {
      setMessage({ ok: false, text: "Enter a price and a 10-digit number." });
      return;
    }
    saveAlerts([...loadAlerts().filter((a) => a.id !== productId), { id: productId, target: t, phone: phone.trim() }]);
    setExisting(true);
    setMessage({
      ok: true,
      text: `Saved on this phone. When WhatsApp alerts are live, a message will arrive when ${productName} drops below ${rand(t)}. Nothing was sent yet.`,
    });
  }

  return (
    <form className="alert" onSubmit={submit}>
      <label htmlFor="tp">Alert me below (R)</label>
      <input className="f" id="tp" type="number" inputMode="decimal" step="0.01" min="1" value={target} onChange={(e) => setTarget(e.target.value)} />
      <label htmlFor="ph">WhatsApp number</label>
      <input className="f" id="ph" type="tel" inputMode="tel" placeholder="082 123 4567" value={phone} onChange={(e) => setPhone(e.target.value)} />
      <button className="btn">{existing ? "Update alert" : "Set WhatsApp alert"}</button>
      {message && <div className={message.ok ? "ok" : "err"} role="status">{message.text}</div>}
    </form>
  );
}
