// La forme de ce qui arrive, le temps que le serveur réponde. "texte" est lu par les lecteurs d'écran.
const Trait = ({ largeur, hauteur = 16 }) => <span className="bone" style={{ width: largeur, height: hauteur, maxWidth: '100%' }}></span>

export function SilhouettesEnfants({ nombre }) {
  return (
    <>
      <p role="status" className="sr-only">Chargement des enfants…</p>
      <div className="row" aria-hidden="true">
        {Array.from({ length: nombre }, (_, i) => (
          <div className="col-lg-3 col-md-6" key={i}>
            <div className="team-item">
              <span className="bone" style={{ height: 280, borderRadius: 0 }}></span>
              <div className="team-text silhouette">
                <Trait largeur="62%" hauteur={21} />
                <Trait largeur="72%" />
                <Trait largeur={144} hauteur={48} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export function SilhouetteFiche() {
  return (
    <div className="contenu">
      <p role="status" className="sr-only">Chargement de la fiche…</p>
      <div className="details-enfant" aria-hidden="true">
        <div className="profil-enfant">
          <span className="bone" style={{ width: 140, height: 140, borderRadius: '50%' }}></span>
          <div className="silhouette silhouette-gauche">
            <Trait largeur={233} hauteur={34} />
            <Trait largeur={144} />
            <Trait largeur={89} />
          </div>
        </div>
      </div>
    </div>
  )
}
