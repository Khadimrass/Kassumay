export const MOIS = ['septembre', 'octobre', 'novembre', 'décembre', 'janvier', 'février', 'mars', 'avril', 'mai', 'juin']

const sansAccent = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

// « Octobre », « Tranche février »... : la place du mois dans l'année scolaire, ou -1
export function rangDuMois(texte) {
  const t = sansAccent(texte || '')
  return MOIS.findIndex(m => t.includes(sansAccent(m)))
}
