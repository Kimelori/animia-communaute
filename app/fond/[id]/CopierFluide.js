'use client';
import { useState } from 'react';

// Bouton « Copier » : le code se colle ensuite dans Animia (Réglages du fond → Fluide → Coller).
export default function CopierFluide({ code, L }) {
  const [ok, setOk] = useState(false);
  async function copier() {
    try { await navigator.clipboard.writeText(code); } catch {
      const t = document.createElement('textarea'); t.value = code; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch {} t.remove();
    }
    setOk(true); setTimeout(() => setOk(false), 2000);
  }
  return <button type="button" className="btn" onClick={copier}>{ok ? L.ok : L.copier}</button>;
}
