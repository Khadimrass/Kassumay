// Garde en mémoire ce qui a déjà été téléchargé, le temps de la visite : la fiche d'un enfant s'ouvre sans attendre.
// Rien n'est écrit sur l'appareil, et tout est oublié à la déconnexion.
import { apiFetch } from './api'

let enfants = []
const images = new Map() // chemin -> adresse locale de l'image

export const enfantsConnus = () => enfants
export const memoriserEnfants = liste => { enfants = liste }
export const imageConnue = chemin => images.get(chemin) || null

// Les images sont privées : on les télécharge avec le token
export async function chargerImage(chemin) {
  const nom = chemin.split('/').pop()
  const reponse = await apiFetch('/fichiers/' + encodeURIComponent(nom))
  if (!reponse.ok) return null
  const blob = await reponse.blob()
  if (!images.has(chemin)) images.set(chemin, URL.createObjectURL(blob))
  return images.get(chemin)
}

export function toutOublier() {
  images.forEach(url => URL.revokeObjectURL(url))
  images.clear()
  enfants = []
}
