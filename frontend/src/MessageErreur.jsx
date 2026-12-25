// Erreur affichée dans un formulaire. Si la session a expiré, la connexion s'ouvre dans un autre onglet :
// la saisie en cours n'est pas perdue.
function MessageErreur({ erreur }) {
  if (!erreur) return null
  return (
    <p className="message-erreur" role="alert">
      {erreur.message}
      {erreur.session && (
        <> <a href="/login" target="_blank" rel="noreferrer">Reconnecte-toi dans un nouvel onglet</a>, puis réessaie ici : ta saisie est gardée.</>
      )}
    </p>
  )
}

export default MessageErreur
