import Carousel from './Carousel'
import AboutSection from './AboutSection'
import AnneeScolaire from './AnneeScolaire'
import ListeEnfants from './ListeEnfants'

const TRANCHES = [
  { mois: 1, titre: '1re tranche', detail: 'Versée en octobre' },
  { mois: 5, titre: '2e tranche', detail: 'Versée en février' },
]

function PageAccueil() {
  return (
    <>
      <Carousel />
      <AboutSection />
      <section className="annee-bloc">
        <div className="container">
          <h2>Une année d'école, deux versements</h2>
          <AnneeScolaire reperes={TRANCHES} legende="Pour l'école privée. À l'école publique, les frais sont versés en une seule fois." />
        </div>
      </section>
      <ListeEnfants
        limite={4}
        sousTitre="Notre famille"
        titre="Les enfants que nous accompagnons"
      />
    </>
  )
}

export default PageAccueil
