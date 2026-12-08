'use client';
import { useState } from 'react';

export default function FormReglages({ L }) {
  const tt = (s) => (L && L[s]) || s;
  const [msg, setMsg] = useState(null), [occ, setOcc] = useState(false);
  async function envoi(e) {
    e.preventDefault(); setMsg(null); setOcc(true);
    const f = new FormData(e.currentTarget);
    try {
      const r = await fetch('/api/reglages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nom: f.get('nom'), code: f.get('code') }) });
      const j = await r.json().catch(() => ({ erreur: 'Erreur serveur.' }));
      setMsg(j.ok ? { ok: tt('Merci ! Tes réglages sont partagés.') } : { e: tt(j.erreur) });
      if (j.ok) e.target.reset();
    } catch { setMsg({ e: tt('Erreur serveur.') }); }
    setOcc(false);
  }
  return (
    <form className="f" onSubmit={envoi}>
      {msg?.e && <p className="err">{msg.e}</p>}{msg?.ok && <p className="okb">{msg.ok} <a href="/reglages">{tt('Voir les réglages partagés')}</a></p>}
      <label>{tt('Nom de tes réglages')}<input name="nom" required minLength={3} maxLength={60} placeholder="Aurore douce" /></label>
      <label>{tt('Code de fluide')}<input name="code" required placeholder="4821" maxLength={40} style={{ maxWidth: 200 }} /><small className="mut">{tt('Dans Animia : réglages du fond → Fluide → « Copier mes réglages de fluide » : tu obtiens un code à 4 chiffres, à mettre ici.')}</small></label>
      <button className="btn pri" disabled={occ}>{occ ? tt('Envoi…') : tt('Partager mes réglages')}</button>
    </form>
  );
}
