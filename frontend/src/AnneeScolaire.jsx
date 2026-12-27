import { MOIS } from './mois'

// L'année scolaire, de septembre à juin, avec un repère sur chaque mois où un versement tombe.
// reperes : [{ mois, titre, detail, etat }], etat = 'paye' | 'a_payer' | undefined
function AnneeScolaire({ reperes, legende }) {
  const tries = [...reperes].sort((a, b) => a.mois - b.mois)
  const parMois = new Map(tries.map(r => [r.mois, r]))

  return (
    <div className="annee">
      <ol className="annee-mois" aria-hidden="true">
        {MOIS.map((nom, i) => {
          const r = parMois.get(i)
          return (
            <li key={nom} className={r ? 'marque ' + (r.etat || '') : ''}>
              <span className="mois-long">{nom}</span>
              <span className="mois-court">{nom.charAt(0).toUpperCase()}</span>
            </li>
          )
        })}
      </ol>
      <ul className="annee-reperes">
        {tries.map((r, i) => {
          const fin = i + 1 < tries.length ? tries[i + 1].mois : MOIS.length
          return (
            <li key={r.mois} className={r.etat || ''} style={{ gridColumn: r.mois + 1 + ' / ' + (fin + 1) }}>
              <strong>{r.titre}</strong>
              <span>{r.detail}</span>
            </li>
          )
        })}
      </ul>
      {legende && <p className="annee-legende">{legende}</p>}
    </div>
  )
}

export default AnneeScolaire
