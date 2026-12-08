import Link from 'next/link';
import { db } from '@/lib/db';
import { getT } from '@/lib/i18n';
import CopierFluide from '../fond/[id]/CopierFluide';
export const dynamic = 'force-dynamic';

const STYLES = {"classique": "Classique", "eau": "Eau", "verre": "Verre liquide", "encre": "Encre", "fumee": "Fumée", "plasma": "Plasma", "lave": "Lave", "neon": "Néon", "chrome": "Chrome", "nebuleuse": "Brume", "aurore": "Aurore", "feu": "Feu", "flux": "Flux", "cosmos": "Cosmos", "meduse": "Méduse", "poulpe": "Poulpe"};

export default async function Reglages() {
  const { t } = await getT(), q = await db();
  const r = await q`SELECT g.id, g.nom, g.code, u.nom AS auteur, f.data FROM reglages g JOIN users u ON u.id = g.user_id LEFT JOIN fluides f ON f.code = g.code ORDER BY g.cree DESC LIMIT 60`;
  return (<>
    <div className="hero"><h1>{t('Réglages de fluide')}</h1>
      <p>{t('Les réglages partagés par la communauté. Copie un code, puis dans Animia : réglages du fond → Fluide → tape le code → « Appliquer ce code ».')}</p>
      <Link className="btn pri" href="/envoyer?mode=reglages">{t('Partager mes réglages')}</Link></div>
    {r.length === 0 ? <p className="mut">{t('Aucun réglage partagé pour l’instant.')}</p> :
      <div className="grid">{r.map((g) => {
        let st = ''; try { st = JSON.parse(g.data || '{}').fStyle || ''; } catch {}
        return (<div className="panel" key={g.id}><b style={{ fontSize: 17 }}>{g.nom}</b>
          <p className="mut" style={{ margin: '4px 0 12px' }}>{t('par')} {g.auteur}{STYLES[st] ? ' · ' + t(STYLES[st]) : ''}</p>
          <CopierFluide code={g.code} L={{ copier: t('📋 Copier le code de fluide') + ' ' + g.code, ok: t('✓ Code copié !') }} /></div>);
      })}</div>}
  </>);
}
