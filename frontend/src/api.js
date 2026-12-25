export const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

export function estConnecte() {
  try {
    return !!localStorage.getItem('token')
  } catch {
    return false
  }
}

// fetch qui ajoute automatiquement le token ; si le serveur répond 401, le token est supprimé
export async function apiFetch(chemin, options = {}) {
  const token = localStorage.getItem('token')
  const headers = { ...(options.headers || {}) }
  if (token) headers['Authorization'] = 'Bearer ' + token
  const reponse = await fetch(API + chemin, { ...options, headers })
  if (reponse.status === 401) localStorage.removeItem('token')
  return reponse
}

// Erreur avec un message prêt à afficher. "session" vaut true quand il faut se reconnecter.
class ErreurApi extends Error {
  constructor(message, session = false) {
    super(message)
    this.session = session
  }
}

// Envoie une requête et vérifie la réponse : renvoie les données si tout va bien, lance une ErreurApi sinon.
export async function envoyer(chemin, options = {}) {
  let reponse
  try {
    reponse = await apiFetch(chemin, options)
  } catch {
    throw new ErreurApi('Impossible de joindre le serveur. Vérifie ta connexion, puis réessaie.')
  }
  if (reponse.status === 401) throw new ErreurApi('Ta session a expiré.', true)
  if (reponse.status === 422) throw new ErreurApi('Un champ est mal rempli. Vérifie-les, puis réessaie.')
  const donnees = await reponse.json().catch(() => null)
  if (!reponse.ok) {
    throw new ErreurApi(typeof donnees?.detail === 'string' ? donnees.detail + '.' : "Le serveur a refusé l'enregistrement.")
  }
  return donnees
}

export function envoyerJson(chemin, method, corps) {
  return envoyer(chemin, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(corps),
  })
}

// Envoie un fichier et renvoie son adresse
export async function envoyerFichier(fichier) {
  const corps = new FormData()
  corps.append('fichier', fichier)
  return (await envoyer('/upload', { method: 'POST', body: corps })).url
}
