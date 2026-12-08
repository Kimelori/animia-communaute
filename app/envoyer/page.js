import Link from 'next/link';
import { utilisateur } from '@/lib/auth';
import { CATS, MODES } from '@/lib/cats';
import Formulaire from './Formulaire';
import FormReglages from './FormReglages';
import { getT } from '@/lib/i18n';
export const dynamic = 'force-dynamic';

// Textes du formulaire (composant navigateur) et messages renvoyés par le serveur : traduits ici puis passés au formulaire.
const FORM = ['Choisie automatiquement d’après ton titre : change-la si elle ne convient pas.', 'Merci ! Tes réglages sont partagés.', 'Voir les réglages partagés', 'Nom de tes réglages', 'Code de fluide', 'Dans Animia : réglages du fond → Fluide → « Copier mes réglages de fluide » : tu obtiens un code à 4 chiffres, à mettre ici.', 'Partager mes réglages', 'Tu as déjà partagé 10 réglages aujourd’hui.', 'Connecte-toi pour partager tes réglages.', 'Code de fluide introuvable : copie-le depuis Animia (réglages du fond → Fluide → Copier).', 'Code de fluide (facultatif)', 'Dans Animia : réglages du fond → Fluide → « Copier mes réglages de fluide » : tu obtiens un code à 4 chiffres, à mettre ici. Les visiteurs pourront le copier avec ton fond.', 'Choisis une image.', 'Image trop petite : 1280 px de large minimum (idéalement 1920 ou plus).', 'Erreur serveur.', 'Merci ! Ton fond est envoyé : il sera visible après validation.', 'Impossible de lire cette image.', 'Image (JPG, PNG ou WebP — 1920 px ou plus)', 'Titre', 'Catégorie', 'Effet d’animation', 'Je certifie avoir les droits sur cette image (je l’ai créée ou j’ai l’autorisation) et j’autorise Animia à la distribuer dans l’appli.', 'Envoi…', 'Envoyer pour validation', 'Catégorie invalide.', 'Connecte-toi pour envoyer une image.', 'Donne un titre (3 caractères minimum).', 'Effet invalide.', 'Image invalide ou trop lourde (4 Mo max, JPEG).', 'Tu as déjà 10 images en attente de validation.', 'Tu dois certifier avoir les droits sur cette image.'];

export default async function Envoyer({ searchParams }) {
  const sp = await searchParams, reg = sp?.mode === 'reglages';
  const u = await utilisateur(), { t } = await getT();
  const L = Object.fromEntries(FORM.map((k) => [k, t(k)]));
  return (<div className="hero"><h1>{t('Partager un fond')}</h1>
    <div className="r" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', margin: '0 0 18px' }}>
      <Link className={'btn' + (reg ? '' : ' pri')} href="/envoyer">{t('Un fond (image)')}</Link>
      <Link className={'btn' + (reg ? ' pri' : '')} href="/envoyer?mode=reglages">{t('Mes réglages de fluide')}</Link></div>
    {reg ? <>
      <p>{t('Partage seulement tes réglages de fluide, sans image : les autres pourront les copier avec un code à 4 chiffres et les appliquer à leurs propres fonds.')}</p>
      {u ? <FormReglages L={L} /> : <p><Link className="btn pri" href="/connexion">{t('Connecte-toi')}</Link> {t('pour partager tes réglages.')}</p>}
    </> : <>
    <p>{t('Envoie une image : Animia en fait un fond animé avec parallaxe et fluide, automatiquement. Chaque envoi est vérifié avant publication.')}</p>
    <div className="panel mut">{t('Pas de personnes reconnaissables, de logos, de jeux ou de films : seulement tes créations ou des images libres de droits.')}</div>
    {u ? <Formulaire cats={CATS.map((c) => [c, t(c)])} modes={MODES.map(([v, n]) => [v, t(n)])} L={L} /> : <p><Link className="btn pri" href="/connexion">{t('Connecte-toi')}</Link> {t('pour envoyer une image.')}</p>}
    </>}
  </div>);
}
