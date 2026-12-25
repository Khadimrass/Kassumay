import { useState } from 'react'
import { envoyerFichier, envoyerJson } from './api'
import { useEnvoi } from './useEnvoi'
import { useMessages } from './messagesContext'
import MessageErreur from './MessageErreur'
import BoutonEtat from './BoutonEtat'

function FormulaireBulletin({ enfantId, onBulletinCree }) {
  const [anneeScolaire, setAnneeScolaire] = useState('')
  const [classe, setClasse] = useState('')
  const [commentaire, setCommentaire] = useState('')
  const [fichier, setFichier] = useState(null)
  const { etat, erreur, lancer } = useEnvoi()
  const { succes } = useMessages()

  async function handleSubmit(e) {
    e.preventDefault()
    const formulaire = e.currentTarget
    const ok = await lancer(async () => {
      const url = fichier ? await envoyerFichier(fichier) : null
      await envoyerJson('/bulletins', 'POST', {
        enfant_id: enfantId,
        annee_scolaire: anneeScolaire.trim(),
        classe: classe.trim(),
        commentaire: commentaire.trim() || null,
        fichier_bulletin_url: url,
      })
    })
    if (!ok) return
    succes('Bulletin enregistré')
    onBulletinCree()
    setAnneeScolaire('')
    setClasse('')
    setCommentaire('')
    setFichier(null)
    formulaire.reset() // vide aussi le champ fichier
  }

  return (
    <form className="formulaire" onSubmit={handleSubmit}>
      <input type="text" required placeholder="Année scolaire (ex : 2026-2027)" aria-label="Année scolaire" value={anneeScolaire} onChange={(e) => setAnneeScolaire(e.target.value)} />
      <input type="text" required placeholder="Classe (ex : CE2)" aria-label="Classe" value={classe} onChange={(e) => setClasse(e.target.value)} />
      <input type="text" placeholder="Commentaire (optionnel)" aria-label="Commentaire" value={commentaire} onChange={(e) => setCommentaire(e.target.value)} />
      <label className="etiquette" htmlFor="bulletin-fichier">Photo ou PDF du bulletin (optionnel, 5 Mo max)</label>
      <input id="bulletin-fichier" type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" onChange={(e) => setFichier(e.target.files[0] || null)} />
      <MessageErreur erreur={erreur} />
      <BoutonEtat etat={etat} attente="Envoi…" fait="Bulletin ajouté">Ajouter le bulletin</BoutonEtat>
    </form>
  )
}

export default FormulaireBulletin
