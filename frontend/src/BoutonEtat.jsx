// La coche qui se dessine (voir gestes.css)
export function Coche({ taille = 18 }) {
  return (
    <svg aria-hidden="true" width={taille} height={taille} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" className="drawn">
      <path pathLength={1} d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  )
}

function Rond() {
  return (
    <svg aria-hidden="true" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" className="spin">
      <circle cx={12} cy={12} r={9} strokeOpacity={0.25} />
      <path d="M21 12a9 9 0 0 0-9-9" />
    </svg>
  )
}

// Un bouton qui montre son état : le texte de repos, l'attente, puis une coche verte quand c'est fait.
//   <BoutonEtat etat={etat} attente="Envoi…" fait="Enregistré">Enregistrer</BoutonEtat>
// "etat" vient de useEnvoi : 'repos', 'envoi' ou 'fait'.
function BoutonEtat({ etat, attente, fait, children, className = '', disabled, ...reste }) {
  const cache = e => (etat === e ? '' : 'is-off')
  const classe = { repos: '', envoi: 'is-busy', fait: 'is-done' }[etat]
  return (
    <button {...reste} disabled={disabled || etat === 'envoi'} aria-busy={etat === 'envoi'} className={'act ' + classe + ' ' + className}>
      <span className="act__texts">
        <span className={cache('repos')}>{children}</span>
        <span className={cache('envoi')}><Rond />{attente}</span>
        <span className={cache('fait')}><Coche />{fait}</span>
      </span>
    </button>
  )
}

export default BoutonEtat
