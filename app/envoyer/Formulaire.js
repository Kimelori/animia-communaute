'use client';
import { useState } from 'react';
import { suggerer } from '@/lib/suggest';

// Réduit l'image dans le navigateur (JPEG ≤ 2560 px) + vignette + couleur dominante pour le fluide.
function charger(file) { return new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = URL.createObjectURL(file); }); }
const jpg = (c, q) => new Promise((ok) => c.toBlob(ok, 'image/jpeg', q));
async function preparer(file) {
  const im = await charger(file);
  const dessin = (w) => { const k = Math.min(1, w / im.width), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return c; };
  let c = dessin(2560), q = 0.9, blob = await jpg(c, q);
  while (blob.size > 3.9 * 1024 * 1024 && q > 0.5) { q -= 0.1; blob = await jpg(c, q); }
  const ap = await jpg(dessin(500), 0.75);
  const s = document.createElement('canvas'); s.width = s.height = 8; const x = s.getContext('2d'); x.drawImage(im, 0, 0, 8, 8);
  const d = x.getImageData(0, 0, 8, 8).data; let R = 0, G = 0, B = 0, n = 0;
  for (let i = 0; i < d.length; i += 4) if (Math.max(d[i], d[i + 1], d[i + 2]) > 70) { R += d[i]; G += d[i + 1]; B += d[i + 2]; n++; }
  let v = n ? [R / n, G / n, B / n] : [150, 170, 255]; const m = Math.max(...v) || 1; v = v.map((a) => +Math.min(1, (a / m) * 0.95 + 0.05).toFixed(2));
  return { blob, ap, dye: v, w: im.width, h: im.height };
}

export default function Formulaire({ cats, modes, L }) {
  const tt = (s) => (L && L[s]) || s;
  const [msg, setMsg] = useState(null), [occ, setOcc] = useState(false), [apercu, setApercu] = useState(''), [cat, setCat] = useState(cats[0] ? cats[0][0] : ''), [catMain, setCatMain] = useState(false);
  async function envoi(e) {
    e.preventDefault(); setMsg(null);
    const f = new FormData(e.currentTarget), file = f.get('fichier');
    if (!file || !file.size) return setMsg({ e: tt('Choisis une image.') });
    setOcc(true);
    try {
      const p = await preparer(file);
      if (p.w < 1280) { setOcc(false); return setMsg({ e: tt('Image trop petite : 1280 px de large minimum (idéalement 1920 ou plus).') }); }
      const o = new FormData();
      ['nom', 'categorie', 'mo', 'droits', 'fluide'].forEach((k) => f.get(k) != null && o.append(k, f.get(k)));
      o.append('dye', JSON.stringify(p.dye)); o.append('image', p.blob, 'f.jpg'); o.append('apercu', p.ap, 'a.jpg');
      const r = await fetch('/api/envoyer', { method: 'POST', body: o });
      const j = await r.json().catch(() => ({ erreur: 'Erreur serveur.' }));
      setMsg(j.ok ? { ok: tt('Merci ! Ton fond est envoyé : il sera visible après validation.') } : { e: tt(j.erreur) });
      if (j.ok) { e.target.reset(); setApercu(''); }
    } catch { setMsg({ e: tt('Impossible de lire cette image.') }); }
    setOcc(false);
  }
  return (
    <form className="f" onSubmit={envoi}>
      {msg?.e && <p className="err">{msg.e}</p>}{msg?.ok && <p className="okb">{msg.ok}</p>}
      <label>{tt('Image (JPG, PNG ou WebP — 1920 px ou plus)')}<input type="file" name="fichier" accept="image/*" required onChange={(e) => setApercu(e.target.files[0] ? URL.createObjectURL(e.target.files[0]) : '')} /></label>
      {apercu && <img src={apercu} alt="" className="big" />}
      <label>{tt('Titre')}<input name="nom" required minLength={3} maxLength={60} onChange={(e) => { if (!catMain) { const c = suggerer(e.target.value); if (c) setCat(c); } }} /></label>
      <label>{tt('Catégorie')}<select name="categorie" value={cat} onChange={(e) => { setCat(e.target.value); setCatMain(true); }}>{cats.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select><small className="mut">{tt('Choisie automatiquement d’après ton titre : change-la si elle ne convient pas.')}</small></label>
      <label>{tt('Effet d’animation')}<select name="mo">{modes.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select></label>
      <label>{tt('Code de fluide (facultatif)')}<input name="fluide" placeholder="4821" maxLength={40} style={{ maxWidth: 200 }} /><small className="mut">{tt('Dans Animia : réglages du fond → Fluide → « Copier mes réglages de fluide » : tu obtiens un code à 4 chiffres, à mettre ici. Les visiteurs pourront le copier avec ton fond.')}</small></label>
      <label className="row"><input type="checkbox" name="droits" required /> {tt('Je certifie avoir les droits sur cette image (je l’ai créée ou j’ai l’autorisation) et j’autorise Animia à la distribuer dans l’appli.')}</label>
      <button className="btn pri" disabled={occ}>{occ ? tt('Envoi…') : tt('Envoyer pour validation')}</button>
    </form>
  );
}
