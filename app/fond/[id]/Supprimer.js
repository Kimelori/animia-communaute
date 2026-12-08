'use client';
export default function Supprimer({ id, L }) {
  return (
    <form action="/api/fond-supprimer" method="post" onSubmit={(e) => { if (!window.confirm(L.confirmer)) e.preventDefault(); }}>
      <input type="hidden" name="id" value={id} />
      <button className="btn" style={{ borderColor: '#ff6b6b88', color: '#ff9b9b' }}>{L.bouton}</button>
    </form>
  );
}
