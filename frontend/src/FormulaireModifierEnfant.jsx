import { useState } from 'react'
import { envoyerFichier, envoyerJson } from './api'
import { useEnvoi } from './useEnvoi'
import { useMessages } from './messagesContext'
import MessageErreur from './MessageErreur'
import BoutonEtat from './BoutonEtat'
import ListeDeroulante from './ListeDeroulante'

const ECOLES = [['privee', 'École privée'], ['publique', 'École publique']]

function FormulaireModifierEnfant({ enfant, onEnfantModifie }) {
  const [nom, setNom] = useState(enfant.nom || '')
  const [dateNaissance, setDateNaissance] = useState(enfant.date_naissance || '')
  const [classe, setClasse] = useState(enfant.classe || '')
  const [typeScolarite, setTypeScolarite] = useState(enfant.type_scolarite || 'privee')
  const [description, setDescription] = useState(enfant.description || '')
  const [photo, setPhoto] = useState(null)
  const { etat, erreur, lancer } = useEnvoi()
  const { succes } = useMessages()

  async function enregistrer(e) {
    e.preventDefault()
    const ok = await lancer(async () => {
      const corps = {
        nom: nom.trim(),
        date_naissance: dateNaissance || null,
        classe: classe || null,
        type_scolarite: typeScolarite,
        description: description || null,
      }
      if (photo) corps.photo_url = await envoyerFichier(photo)
      await envoyerJson('/enfants/' + enfant.id, 'PUT', corps)
    })
    if (!ok) return
    succes('Profil mis à jour')
    if (onEnfantModifie) onEnfantModifie()
  }

  return (
    <form className="formulaire" onSubmit={enregistrer}>
      <input required aria-label="Nom" value={nom} onChange={e => setNom(e.target.value)} placeholder="Nom" />
      <label className="etiquette" htmlFor="modif-naissance">Date de naissance</label>
      <input id="modif-naissance" type="date" value={dateNaissance} onChange={e => setDateNaissance(e.target.value)} />
      <input aria-label="Classe" value={classe} onChange={e => setClasse(e.target.value)} placeholder="Classe" />
      <ListeDeroulante nom="Type d'école" valeur={typeScolarite} choix={ECOLES} onChange={setTypeScolarite} />
      <input aria-label="Description" value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" />
      <label className="etiquette" htmlFor="modif-photo">Nouvelle photo (optionnel, 5 Mo max)</label>
      <input id="modif-photo" type="file" accept=".jpg,.jpeg,.png,.webp" onChange={e => setPhoto(e.target.files[0] || null)} />
      <MessageErreur erreur={erreur} />
      <BoutonEtat etat={etat} attente="Envoi…" fait="Enregistré">Enregistrer</BoutonEtat>
    </form>
  )
}

export default FormulaireModifierEnfant
