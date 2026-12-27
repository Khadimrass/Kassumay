import PageHeader from './PageHeader'
import Login from './login'

function PageLogin() {
  return (
    <>
      <PageHeader titre="Connexion" />
      <div className="container page-contenu">
        <div className="bloc-formulaire bloc-etroit">
          <h3>Se connecter</h3>
          <Login />
        </div>
      </div>
    </>
  )
}

export default PageLogin
