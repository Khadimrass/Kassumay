import { useState } from 'react'
import { envoyer, envoyerJson } from './api'
import { useEnvoi } from './useEnvoi'
import { useMessages } from './messagesContext'
import MessageErreur from './MessageErreur'
import BoutonEtat from './BoutonEtat'
import ListeDeroulante from './ListeDeroulante'

const STATUTS = [['paye', 'Versé'], ['a_payer', 'À payer']]
const fmt = n => Number(n).toLocaleString('fr-FR')

// Une ligne de paiement : affichage, modification, suppression, "marquer payé"
function LignePaiement({ paiement, onChange }) {
  const [edition, setEdition] = useState(false)
  const [geste, setGeste] = useState(null) // le bouton en cours : 'payer' ou 'supprimer'
  const [annee, setAnnee] = useState(paiement.annee_scolaire)
  const [tranche, setTranche] = useState(paiement.tranche)
  const [montant, setMontant] = useState(paiement.montant)
  const [statut, setStatut] = useState(paiement.statut || 'paye')
  const { envoi, etat, erreur, setErreur, lancer } = useEnvoi()
  const { succes, confirmer } = useMessages()

  const aPayer = paiement.statut === 'a_payer'

  async function enregistrer(e) {
    e.preventDefault()
    if (!annee.trim() || !tranche.trim() || montant === '' || Number(montant) < 0) {
      setErreur(new Error('Vérifie les champs.'))
      return
    }
    const ok = await lancer(() => envoyerJson('/paiements/' + paiement.id, 'PUT', {
      annee_scolaire: annee,
      tranche: tranche,
      montant: Number(montant),
      statut: statut,
    }))
    if (!ok) return
    succes('Paiement modifié')
    setEdition(false)
    onChange()
  }

  async function supprimer() {
    const oui = await confirmer({
      titre: 'Supprimer ce paiement ?',
      texte: paiement.annee_scolaire + ', ' + paiement.tranche + ' : ' + fmt(paiement.montant) + ' FCFA. Cette action est définitive.',
      action: 'Supprimer',
      danger: true,
    })
    if (!oui) return
    setGeste('supprimer')
    if (await lancer(() => envoyer('/paiements/' + paiement.id, { method: 'DELETE' }))) {
      succes('Paiement supprimé')
      onChange()
    }
  }

  async function marquerPaye() {
    const oui = await confirmer({
      titre: 'Paiement reçu ?',
      texte: paiement.tranche + ' : ' + fmt(paiement.montant) + ' FCFA passera dans « Déjà versé ».',
      action: 'Marquer payé',
    })
    if (!oui) return
    setGeste('payer')
    if (await lancer(() => envoyer('/paiements/' + paiement.id + '/payer', { method: 'PUT' }))) {
      succes('Paiement marqué comme versé')
      onChange()
    }
  }

  function annuler() {
    setAnnee(paiement.annee_scolaire)
    setTranche(paiement.tranche)
    setMontant(paiement.montant)
    setStatut(paiement.statut || 'paye')
    setErreur(null)
    setEdition(false)
  }

  if (edition) {
    return (
      <li className="item-carte ligne-edition">
        <form onSubmit={enregistrer}>
          <input value={annee} onChange={e => setAnnee(e.target.value)} placeholder="Année" aria-label="Année scolaire" />
          <input value={tranche} onChange={e => setTranche(e.target.value)} placeholder="Tranche" aria-label="Tranche" />
          <input type="number" value={montant} onChange={e => setMontant(e.target.value)} placeholder="Montant" aria-label="Montant en FCFA" />
          <ListeDeroulante nom="Statut" valeur={statut} choix={STATUTS} onChange={setStatut} />
          <BoutonEtat etat={etat} attente="Envoi…" fait="Enregistré">Enregistrer</BoutonEtat>
          <button type="button" className="bouton-secondaire" disabled={envoi} onClick={annuler}>Annuler</button>
          <MessageErreur erreur={erreur} />
        </form>
      </li>
    )
  }

  return (
    <li className={'item-carte ligne-paiement' + (aPayer ? ' item-a-payer' : '')}>
      <span>{paiement.annee_scolaire} - {paiement.tranche} - {fmt(paiement.montant)} FCFA</span>
      <span className="actions-ligne">
        {aPayer && (
          <BoutonEtat type="button" etat={geste === 'payer' ? etat : 'repos'} disabled={envoi} attente="Envoi…" fait="Versé" onClick={marquerPaye}>Marquer payé</BoutonEtat>
        )}
        <button className="bouton-secondaire" disabled={envoi} onClick={() => setEdition(true)}>Modifier</button>
        <BoutonEtat type="button" className="bouton-danger" etat={geste === 'supprimer' ? etat : 'repos'} disabled={envoi} attente="Envoi…" fait="Supprimé" onClick={supprimer}>Supprimer</BoutonEtat>
      </span>
      <MessageErreur erreur={erreur} />
    </li>
  )
}

export default LignePaiement
