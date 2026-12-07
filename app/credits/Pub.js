'use client';
import { useState, useRef } from 'react';

const post = (etape) => fetch('/api/credit/gagner', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ etape }) }).then((r) => r.json());

export default function Pub({ credits: c0, restant: r0, client, slot, admin, cle }) {
  const [credits, setCredits] = useState(c0), [restant, setRestant] = useState(r0), [msg, setMsg] = useState(null), [occ, setOcc] = useState(false);
  const charge = useRef(false);
  const actif = !!(client && slot);

  function chargerScript() {
    return new Promise((ok, ko) => {
      if (charge.current) return ok();
      const s = document.createElement('script');
      s.async = true; s.crossOrigin = 'anonymous';
      s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(client);
      if (process.env.NEXT_PUBLIC_ADSENSE_TEST === '1') s.setAttribute('data-adtest', 'on');
      s.onload = () => { charge.current = true; ok(); }; s.onerror = () => ko(new Error('script'));
      document.head.appendChild(s);
    });
  }
  function maj(j) { if (j.credits != null) setCredits(j.credits); if (j.restant != null) setRestant(j.restant); }

  async function regarder() {
    setMsg(null); setOcc(true);
    try {
      await chargerScript();
      const d = await post('debut'); if (!d.ok) { setMsg({ e: d.erreur }); setOcc(false); return; }
      let fini = false;
      const fin = () => { if (!fini) { fini = true; setOcc(false); } };
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({
        google_ad_client: client, google_ad_slot: slot, google_ad_format: 'rewarded',
        google_ad_loaded_callback: (ad) => {
          if (!ad) { setMsg({ e: 'Aucune pub disponible pour le moment. Réessaie dans quelques minutes.' }); return fin(); }
          ad.show(async (res) => {
            if (res && res.status === 'viewed') {
              const j = await post('fin');
              if (j.ok) { maj(j); setMsg({ ok: '+1 crédit ! Tu peux maintenant prendre un fond de plus dans Animia.' }); } else setMsg({ e: j.erreur });
            } else if (res && res.status === 'dismissed') setMsg({ e: 'Pub fermée avant la fin : pas de crédit.' });
            else setMsg({ e: 'Erreur d’affichage de la pub. Réessaie.' });
            try { ad.disposeAd && ad.disposeAd(); } catch {}
            fin();
          });
        },
      });
      setTimeout(fin, 45000);
    } catch { setMsg({ e: 'Impossible de charger la pub (bloqueur de pubs ?).' }); setOcc(false); }
  }
  async function test() { setOcc(true); const j = await post('test'); setOcc(false); if (j.ok) { maj(j); setMsg({ ok: '+1 crédit (test administrateur).' }); } else setMsg({ e: j.erreur }); }

  return (<div className="panel">
    {msg?.e && <p className="err">{msg.e}</p>}{msg?.ok && <p className="okb">{msg.ok}</p>}
    <p style={{ fontSize: 20, margin: '4px 0 14px' }}>Ton solde : <b>{credits}</b> crédit{credits > 1 ? 's' : ''} <span className="mut" style={{ fontSize: 14 }}>· {restant} pub{restant > 1 ? 's' : ''} possible{restant > 1 ? 's' : ''} aujourd’hui</span></p>
    <div className="row">
      <button className="btn pri" onClick={regarder} disabled={occ || !actif || restant <= 0}>{occ ? 'Pub en cours…' : '▶ Regarder une pub (+1 crédit)'}</button>
      {admin && <button className="btn" onClick={test} disabled={occ}>Test admin : +1 crédit</button>}
    </div>
    {!actif && <p className="mut" style={{ marginTop: 12 }}>Les pubs ne sont pas encore activées sur ce site.</p>}
    <h3>Ta clé Animia</h3>
    <p className="mut">Dans l’appli : bouton <b>Pro</b> → colle cette clé pour relier ton compte et utiliser tes crédits.</p>
    <code>{cle}</code>
  </div>);
}
