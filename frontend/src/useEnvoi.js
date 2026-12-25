import { useState } from 'react'

// Suit un envoi au serveur. Pendant "envoi", on désactive le bouton : pas de doublon possible.
//   const { envoi, erreur, lancer } = useEnvoi()
//   if (await lancer(() => envoyerJson(...))) { ... ça a marché ... }
export function useEnvoi() {
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState(null)

  async function lancer(action) {
    if (envoi) return false
    setEnvoi(true)
    setErreur(null)
    try {
      await action()
      return true
    } catch (e) {
      setErreur(e)
      return false
    } finally {
      setEnvoi(false)
    }
  }

  return { envoi, erreur, setErreur, lancer }
}
