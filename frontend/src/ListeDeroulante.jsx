import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { Coche } from './BoutonEtat'

const SORTIE = 140 // durée de la fermeture, en ms
const elastique = d => (d * 55) / (d + 55) // plus on tire, plus ça résiste

// Une liste déroulante aux couleurs du site, à la place du <select> du navigateur.
// Le reste de la page s'assombrit pendant le choix. Sur téléphone, la liste monte du bas de l'écran
// et se ferme en la tirant vers le bas. Au clavier : flèches, Entrée et Échap.
//   <ListeDeroulante nom="Type d'école" valeur={type} choix={[['privee', 'École privée'], ...]} onChange={setType} />
function ListeDeroulante({ nom, valeur, choix, onChange }) {
  const id = useId()
  const boite = useRef(null)
  const liste = useRef(null)
  const menu = useRef(null)
  const minuteur = useRef(null)
  const depart = useRef(null) // où le doigt s'est posé
  const [etat, setEtat] = useState('ferme') // 'ferme', 'ouvert' ou 'sortie'
  const [actif, setActif] = useState(0)
  const [choisi, setChoisi] = useState(null)
  const [versLeHaut, setVersLeHaut] = useState(false)
  const [premiere] = useState(valeur) // seule une nouvelle valeur est animée

  useEffect(() => () => clearTimeout(minuteur.current), [])
  useLayoutEffect(() => {
    if (etat === 'ouvert') liste.current.focus({ preventScroll: true })
  }, [etat])

  function ouvrir() {
    clearTimeout(minuteur.current)
    const place = window.innerHeight - boite.current.getBoundingClientRect().bottom
    setVersLeHaut(place < choix.length * 44 + 34)
    setActif(Math.max(0, choix.findIndex(([v]) => v === valeur)))
    setChoisi(null)
    setEtat('ouvert')
  }

  function fermer(attente = 0) {
    boite.current.querySelector('.pick__button').focus({ preventScroll: true })
    minuteur.current = setTimeout(() => {
      setEtat('sortie')
      minuteur.current = setTimeout(() => setEtat('ferme'), SORTIE)
    }, attente)
  }

  function choisir(i) {
    if (choisi !== null) return
    setChoisi(i)
    onChange(choix[i][0])
    fermer(180) // le temps de voir ce qu'on a choisi
  }

  function clavier(e) {
    if (e.key === 'ArrowDown') setActif(Math.min(choix.length - 1, actif + 1))
    else if (e.key === 'ArrowUp') setActif(Math.max(0, actif - 1))
    else if (e.key === 'Enter' || e.key === ' ') choisir(actif)
    else if (e.key === 'Escape' || e.key === 'Tab') fermer()
    else return
    e.preventDefault()
    e.stopPropagation()
  }

  // Téléphone : on tire la liste par son titre
  function tirer(e) {
    const m = menu.current
    if (e.target.closest('button')) return
    if (e.type === 'pointerdown') {
      depart.current = e.clientY
      m.classList.remove('is-back')
      e.currentTarget.setPointerCapture(e.pointerId)
      return
    }
    if (depart.current === null) return
    const d = e.clientY - depart.current
    if (e.type === 'pointermove') {
      m.style.setProperty('--pull', (d > 0 ? d : -elastique(-d)) + 'px')
      return
    }
    depart.current = null
    if (e.type === 'pointerup' && d > 89) return fermer()
    m.classList.add('is-back')
    m.style.setProperty('--pull', '0px')
  }

  const texte = choix.find(([v]) => v === valeur)?.[1] ?? 'Choisir'
  const visible = etat !== 'ferme'
  const sortie = etat === 'sortie' ? ' is-leaving' : ''

  return (
    <div ref={boite} className={'pick' + (visible ? ' is-shown' : '') + (etat === 'ouvert' ? ' is-open' : '')}>
      <button type="button" className="pick__button" aria-haspopup="listbox" aria-expanded={etat === 'ouvert'} aria-label={nom + ' : ' + texte}
        onClick={() => (etat === 'ouvert' ? fermer() : ouvrir())}>
        <span key={valeur} className={'pick__value' + (valeur === premiere ? '' : ' is-fresh')}>
          <span className="pick__text">{texte}</span>
        </span>
        <span className="pick__chevron"><i className="fa fa-chevron-down" aria-hidden="true"></i></span>
      </button>

      {visible && (
        <>
          <div className={'pick__veil' + sortie} aria-hidden="true" onClick={() => fermer()}></div>
          <div ref={menu} className={'pick__menu' + (versLeHaut ? ' is-up' : '') + sortie} onKeyDown={clavier}>
            <div className="pick__head" onPointerDown={tirer} onPointerMove={tirer} onPointerUp={tirer} onPointerCancel={tirer}>
              {nom}
              <button type="button" className="pick__close" aria-label="Fermer" onClick={() => fermer()}><i className="fa fa-times" aria-hidden="true"></i></button>
            </div>
            <ul ref={liste} className="pick__list" role="listbox" aria-label={nom} tabIndex={-1} aria-activedescendant={id + actif}>
              {choix.map(([v, t], i) => {
                const coche = choisi === null ? v === valeur : choisi === i
                return (
                  <li key={v} id={id + i} role="option" aria-selected={coche} data-active={i === actif}
                    className={'pick__option' + (choisi === i ? ' is-picked' : '')}
                    onMouseMove={() => setActif(i)} onClick={() => choisir(i)}>
                    <span className="pick__text">{t}</span>
                    {coche && <span className="pick__mark"><Coche /></span>}
                  </li>
                )
              })}
            </ul>
          </div>
        </>
      )}
    </div>
  )
}

export default ListeDeroulante
