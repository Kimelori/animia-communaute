export default async function Page({ searchParams }) {
  const sp = await searchParams;
  return (<div className="hero"><h1>Créer un compte</h1>
    {sp.e && <p className="err" style={{ maxWidth: 460 }}>{sp.e}</p>}
    <form className="f" action="/api/inscription" method="post" style={{ marginTop: 16 }}>
      <label>Pseudo<input name="nom" required minLength={3} maxLength={24} /></label>
      <label>E-mail<input name="email" type="email" required /></label>
      <label>Mot de passe<input name="mdp" type="password" required minLength={8} /></label>
      <button className="btn pri">Créer un compte</button>
    </form></div>);
}
