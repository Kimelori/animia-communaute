import { cookies, headers } from 'next/headers';
import { LANGS, detect, makeTr } from './tr';
import { DICTS } from './lang';

// Langue du visiteur : choix mémorisé (cookie) sinon langue de son navigateur (donc de son pays). Français par défaut si rien n'est indiqué.
export async function getT() {
  let lang = 'fr';
  try {
    const c = (await cookies()).get('lang')?.value;
    lang = LANGS[c] ? c : detect((await headers()).get('accept-language'));
  } catch {}
  const t = lang === 'fr' ? (s) => s : makeTr(DICTS[lang]);
  return { t, lang };
}
export { LANGS };
