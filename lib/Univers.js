import Link from 'next/link';
import { GROUPES, ICONES, slug } from './cats';

const CSS = `.univ{margin:34px 0}.univ h2{margin:0 0 4px;display:flex;align-items:center;gap:10px}.univ>p{margin:0 0 14px}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px}
.tile{position:relative;display:flex;flex-direction:column;justify-content:flex-end;gap:2px;min-height:130px;padding:14px 16px;border-radius:16px;border:1px solid var(--b);background:var(--p2) center/cover;overflow:hidden;transition:transform .2s var(--ease),border-color .2s,box-shadow .2s}
.tile:hover{transform:translateY(-3px);border-color:var(--a);box-shadow:0 12px 30px #0009}.tile:active{transform:scale(.98)}
.tile .ti{position:absolute;top:12px;left:14px;font-size:26px;filter:drop-shadow(0 2px 6px #000a)}.tile b{font-size:16px;text-shadow:0 2px 8px #000}.tile small{color:#cfd5ee;text-shadow:0 1px 6px #000}`;

export default function Univers({ stats }) {
  return (<>
    <style dangerouslySetInnerHTML={{ __html: CSS }} />
    {GROUPES.map((g) => (<section key={g.nom} id={slug(g.nom)} className="univ">
      <h2><span>{g.ic}</span> {g.nom}</h2><p className="mut">{g.desc}</p>
      <div className="tiles">{g.cats.map((c) => { const s = stats[c] || { n: 0 };
        return (<Link key={c} href={'/c/' + slug(c)} className="tile" style={s.img ? { backgroundImage: 'linear-gradient(180deg,#0a0c1300 20%,#0a0c13ee),url("' + s.img + '")' } : { background: 'linear-gradient(135deg,#1a2033,#2a2150)' }}>
          <span className="ti">{ICONES[c]}</span><b>{c}</b><small>{s.n} fond{s.n > 1 ? 's' : ''}</small></Link>); })}</div>
    </section>))}
  </>);
}
