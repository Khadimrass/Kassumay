import { useState } from 'react'
import { envoyerFichier, envoyerJson } from './api'
import { useEnvoi } from './useEnvoi'
import { useMessages } from './messagesContext'
import MessageErreur from './MessageErreur'
import BoutonEtat from './BoutonEtat'
import ListeDeroulante from './ListeDeroulante'

const ECOLES = [['privee', 'École privée'], ['publique', 'École publique']]

function FormulaireEnfant({ onEnfantCree }) {
  const [nom, setNom] = useState('')
  const [classe, setClasse] = useState('')
  const [dateNaissance, setDateNaissance] = useState('')
  const [typeScolarite, setTypeScolarite] = useState('privee')
  const [description, setDescription] = useState('')
  const [photo, setPhoto] = useState(null)
  const { etat, erreur, lancer } = useEnvoi()
  const { succes } = useMessages()

  async function handleSubmit(e) {
    e.preventDefault()
    const ok = await lancer(async () => {
      const photoUrl = photo ? await envoyerFichier(photo) : null
      await envoyerJson('/enfants', 'POST', {
        nom: nom.trim(),
        classe: classe || null,
        date_naissance: dateNaissance || null,
        type_scolarite: typeScolarite,
        description: description || null,
        photo_url: photoUrl,
      })
    })
    if (!ok) return
    succes('Fiche de ' + nom.trim() + ' ajoutée')
    if (onEnfantCree) onEnfantCree()
  }

  return (
    <form className="formulaire" onSubmit={handleSubmit}>
      <input required placeholder="Nom complet" aria-label="Nom complet" value={nom} onChange={e => setNom(e.target.value)} />
      <input placeholder="Classe (ex : CE2)" aria-label="Classe" value={classe} onChange={e => setClasse(e.target.value)} />
      <label className="etiquette" htmlFor="enfant-naissance">Date de naissance (optionnel)</label>
      <input id="enfant-naissance" type="date" value={dateNaissance} onChange={e => setDateNaissance(e.target.value)} />
      <ListeDeroulante nom="Type d'école" valeur={typeScolarite} choix={ECOLES} onChange={setTypeScolarite} />
      <input placeholder="Description (optionnel)" aria-label="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <label className="etiquette" htmlFor="enfant-photo">Photo (optionnel, 5 Mo max)</label>
      <input id="enfant-photo" type="file" accept=".jpg,.jpeg,.png,.webp" onChange={e => setPhoto(e.target.files[0] || null)} />
      <MessageErreur erreur={erreur} />
      <BoutonEtat etat={etat} attente="Envoi…" fait="Fiche ajoutée">Ajouter l'enfant</BoutonEtat>
    </form>
  )
}

export default FormulaireEnfant
