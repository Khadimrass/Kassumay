import { useState, useEffect } from 'react'
import { chargerImage, imageConnue } from './memoire'

// Affiche une image privée ; "repli" est montré tant qu'elle n'est pas là
function ImageProtegee({ chemin, alt, className, width, repli }) {
  const [recue, setRecue] = useState(null) // { chemin, url }

  useEffect(() => {
    if (imageConnue(chemin)) return
    let annule = false
    chargerImage(chemin)
      .then(url => { if (url && !annule) setRecue({ chemin, url }) })
      .catch(() => {})
    return () => { annule = true }
  }, [chemin])

  const src = imageConnue(chemin) || (recue?.chemin === chemin ? recue.url : null)
  if (!src) return repli || null
  return <img src={src} alt={alt} className={className} width={width} />
}

export default ImageProtegee
