import { useEffect, useRef, useState } from 'react'

const DUREE_FAIT = 1600

// Suit un envoi au serveur. Pendant "envoi", on désactive le bouton : pas de doublon possible.
//   const { envoi, etat, erreur, lancer } = useEnvoi()
//   if (await lancer(() => envoyerJson(...))) { ... ça a marché ... }
// "etat" sert à BoutonEtat : 'repos', puis 'envoi', puis 'fait' un instant si l'envoi a réussi.
export function useEnvoi() {
  const [etat, setEtat] = useState('repos')
  const [erreur, setErreur] = useState(null)
  const minuteur = useRef(null)
  const envoi = etat === 'envoi'

  useEffect(() => () => clearTimeout(minuteur.current), [])

  async function lancer(action) {
    if (envoi) return false
    clearTimeout(minuteur.current)
    setEtat('envoi')
    setErreur(null)
    try {
      await action()
      setEtat('fait')
      minuteur.current = setTimeout(() => setEtat('repos'), DUREE_FAIT)
      return true
    } catch (e) {
      setErreur(e)
      setEtat('repos')
      return false
    }
  }

  return { envoi, etat, erreur, setErreur, lancer }
}
