import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { MessagesContext } from './messagesContext'
import { Coche } from './BoutonEtat'

const DUREE = 4000

// Entoure le site et fournit deux choses à toutes les pages :
// - un petit message en bas de l'écran (succes), qui disparaît tout seul ;
// - une fenêtre de confirmation (confirmer), qui répond true ou false.
function Messages({ children }) {
  const [message, setMessage] = useState(null)
  const [question, setQuestion] = useState(null)
  const fenetre = useRef(null)

  const confirmer = useCallback(q => new Promise(reponse => setQuestion({ ...q, reponse })), [])
  const outils = useMemo(() => ({
    succes: texte => setMessage({ texte, id: Date.now() }),
    confirmer,
  }), [confirmer])

  useEffect(() => {
    if (!message) return
    const minuteur = setTimeout(() => setMessage(null), DUREE)
    return () => clearTimeout(minuteur)
  }, [message])

  useEffect(() => {
    if (question) fenetre.current.showModal()
  }, [question])

  function repondre(valeur) {
    question.reponse(valeur)
    setQuestion(null)
  }

  return (
    <MessagesContext.Provider value={outils}>
      {children}

      <div className="zone-message" role="status">
        {message && (
          <div key={message.id} className="message-flottant">
            <span className="message-coche"><Coche taille={21} /></span>
            <span>{message.texte}</span>
            <button type="button" aria-label="Fermer le message" onClick={() => setMessage(null)}>×</button>
          </div>
        )}
      </div>

      {question && (
        <dialog ref={fenetre} className="fenetre" aria-labelledby="fenetre-titre" onCancel={e => { e.preventDefault(); repondre(false) }}
          onClick={e => { if (e.target === e.currentTarget) repondre(false) }}>
          <div className="fenetre-contenu">
            <h4 id="fenetre-titre">{question.titre}</h4>
            {question.texte && <p>{question.texte}</p>}
            <div className="fenetre-actions">
              <button type="button" className="bouton-secondaire" onClick={() => repondre(false)}>Annuler</button>
              <button type="button" className={question.danger ? 'bouton-danger plein' : ''} onClick={() => repondre(true)}>{question.action}</button>
            </div>
          </div>
        </dialog>
      )}
    </MessagesContext.Provider>
  )
}

export default Messages
