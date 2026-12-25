import { useState } from 'react'
import { envoyerJson } from './api'
import { useEnvoi } from './useEnvoi'
import { useMessages } from './messagesContext'
import MessageErreur from './MessageErreur'
import BoutonEtat from './BoutonEtat'

function FormulairePaiement({ onPaiementCree, enfantId }) {
  const [anneeScolaire, setAnneeScolaire] = useState('')
  const [tranche, setTranche] = useState('')
  const [montant, setMontant] = useState('')
  const { etat, erreur, lancer } = useEnvoi()
  const { succes } = useMessages()

  async function handleSubmit(e) {
    e.preventDefault()
    const ok = await lancer(() => envoyerJson('/paiements', 'POST', {
      enfant_id: enfantId,
      annee_scolaire: anneeScolaire.trim(),
      tranche: tranche.trim(),
      montant: Number(montant),
    }))
    if (!ok) return // le formulaire reste rempli : on peut réessayer
    succes('Paiement de ' + Number(montant).toLocaleString('fr-FR') + ' FCFA enregistré')
    onPaiementCree()
    setAnneeScolaire('')
    setTranche('')
    setMontant('')
  }

  return (
    <form className="formulaire" onSubmit={handleSubmit}>
      <input type="text" required placeholder="Année scolaire (ex : 2026-2027)" aria-label="Année scolaire" value={anneeScolaire} onChange={(e) => setAnneeScolaire(e.target.value)} />
      <input type="text" required placeholder="Tranche" aria-label="Tranche" value={tranche} onChange={(e) => setTranche(e.target.value)} />
      <input type="number" required min="1" step="any" inputMode="numeric" placeholder="Montant (FCFA)" aria-label="Montant en FCFA" value={montant} onChange={(e) => setMontant(e.target.value)} />
      <MessageErreur erreur={erreur} />
      <BoutonEtat etat={etat} attente="Envoi…" fait="Paiement ajouté">Ajouter le paiement</BoutonEtat>
    </form>
  )
}

export default FormulairePaiement
