import { useState } from 'react'
import { API } from './api'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [erreur, setErreur] = useState('')
  const [envoi, setEnvoi] = useState(false)
  const [lent, setLent] = useState(false)
  const navigate = useNavigate()

  async function handleLogin(e) {
    e.preventDefault()
    if (envoi) return
    setErreur('')
    setEnvoi(true)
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
      navigate('/enfants')
    } catch {
      setErreur('Impossible de joindre le serveur.')
    } finally {
      clearTimeout(minuteur)
      setLent(false)
      setEnvoi(false)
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
      <button disabled={envoi}>{envoi ? 'Connexion…' : 'Se connecter'}</button>
    </form>
  )
}

export default Login
