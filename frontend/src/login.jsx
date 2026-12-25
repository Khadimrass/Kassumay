import { useState } from 'react'
import { API } from './api'
import { useNavigate } from 'react-router-dom'
import BoutonEtat from './BoutonEtat'

function Login() {
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [erreur, setErreur] = useState('')
  const [etat, setEtat] = useState('repos')
  const [lent, setLent] = useState(false)
  const navigate = useNavigate()

  async function handleLogin(e) {
    e.preventDefault()
    if (etat !== 'repos') return
    setErreur('')
    setEtat('envoi')
    let suite = 'repos'
    // Hébergement gratuit : le serveur s'endort et met un moment à redémarrer
    const minuteur = setTimeout(() => setLent(true), 4000)
    try {
      const reponse = await fetch(API + '/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, mot_de_passe: motDePasse }),
      })
      if (reponse.status === 429) {
        setErreur('Trop de tentatives. Réessaie dans 15 minutes.')
        return
      }
      if (!reponse.ok) {
        setErreur('Email ou mot de passe incorrect.')
        return
      }
      const data = await reponse.json()
      localStorage.setItem('token', data.access_token)
      suite = 'fait'
      setTimeout(() => navigate('/enfants'), 500) // le temps de voir la coche
    } catch {
      setErreur('Impossible de joindre le serveur.')
    } finally {
      clearTimeout(minuteur)
      setLent(false)
      setEtat(suite)
    }
  }

  return (
    <form className="formulaire" onSubmit={handleLogin}>
      <input type="email" required autoComplete="username" placeholder="Email" aria-label="Email" value={email}
        onChange={e => setEmail(e.target.value)} />
      <input type="password" required autoComplete="current-password" placeholder="Mot de passe" aria-label="Mot de passe" value={motDePasse}
        onChange={e => setMotDePasse(e.target.value)} />
      {erreur && <p className="message-erreur" role="alert">{erreur}</p>}
      {lent && <p className="message-info" role="status">Le serveur se réveille, ça peut prendre jusqu'à une minute…</p>}
      <BoutonEtat etat={etat} attente="Connexion…" fait="Bienvenue">Se connecter</BoutonEtat>
    </form>
  )
}

export default Login
