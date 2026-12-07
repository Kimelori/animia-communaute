import { getT } from '@/lib/i18n';

export default async function Page({ searchParams }) {
  const sp = await searchParams, { t } = await getT();
  return (<div className="hero"><h1>{t('Créer un compte')}</h1>
    {sp.e && <p className="err" style={{ maxWidth: 460 }}>{t(sp.e)}</p>}
    <form className="f" action="/api/inscription" method="post" style={{ marginTop: 16 }}>
      <label>{t('Pseudo')}<input name="nom" required minLength={3} maxLength={24} /></label>
      <label>{t('E-mail')}<input name="email" type="email" required /></label>
      <label>{t('Mot de passe')}<input name="mdp" type="password" required minLength={8} /></label>
      <button className="btn pri">{t('Créer un compte')}</button>
    </form></div>);
}
