let marque = null // le seul élément suivi par l'animation
let derniere = null

function marquer(element) {
  if (marque) marque.style.viewTransitionName = ''
  marque = element
  if (element) element.style.viewTransitionName = 'agrandi'
}

// Attend qu'un élément apparaisse dans la page (0,5 s au maximum)
async function attendre(selecteur) {
  for (let essai = 0; essai < 25; essai++) {
    const element = document.querySelector(selecteur)
    if (element) return element
    await new Promise(suite => setTimeout(suite, 20))
  }
  return null
}

// Fait grandir "depart" jusqu'à l'élément "arrivee" de la page suivante : on voit que c'est le même objet.
// Si le navigateur ne sait pas faire, ou si la personne a réduit les animations, la page change simplement.
export function agrandir(depart, changerDePage, arrivee) {
  const animationsReduites = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!depart || !document.startViewTransition || animationsReduites) {
    changerDePage()
    return
  }
  marquer(depart)
  const transition = document.startViewTransition(async () => {
    marquer(null)
    changerDePage()
    marquer(await attendre(arrivee))
  })
  derniere = transition
  transition.ready.catch(() => {}) // animation sautée : sans gravité
  transition.finished.catch(() => {}).then(() => {
    if (derniere === transition) marquer(null)
  })
}
