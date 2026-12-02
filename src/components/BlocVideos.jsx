import { photoPubliee } from "../lib/photos";
import EnteteSection from "./EnteteSection";
import ImageEmplacement from "./ImageEmplacement";
import Photo from "./Photo";
import "./BlocVideos.css";

/*
 * « Vidéos tournées et montées » (champ « videos » d'un projet).
 * Une carte par vidéo : vignette 9:16 (photo publiée, sinon emplacement
 * hachuré), titre, mention, lien vers la vidéo. AUCUN lecteur intégré ni
 * script tiers (Instagram, YouTube…) : pas de pistage, CSP inchangée.
 * - videos : [{ titre, url, image }] ; image = chemin dans le dossier photos
 *   du projet, ex. "videos/01" → /photos/projets/<slug>/videos/01
 */
export default function BlocVideos({ videos, dossier }) {
  return (
    <section className="fiche__section conteneur" aria-labelledby="fiche-videos">
      <EnteteSection id="fiche-videos" titre="Vidéos tournées et montées" />
      <ul className="bloc-videos">
        {videos.map((v) => {
          const photo = v.image && photoPubliee(`${dossier}/${v.image}`);
          const plateforme = /instagram\.com/.test(v.url) ? "Instagram" : "la plateforme";
          return (
            <li key={v.url} className="bloc-videos__carte">
              <div className="bloc-videos__vignette" aria-hidden="true">
                {photo ? (
                  <Photo src={photo.src} alt="" largeur={photo.largeur} hauteur={photo.hauteur} remplir />
                ) : (
                  <ImageEmplacement type="Vidéo" ratio="9:16" remplir decoratif />
                )}
              </div>
              <div className="bloc-videos__textes">
                <h3 className="bloc-videos__titre">{v.titre}</h3>
                <p className="bloc-videos__mention label-mono">Tournage et montage</p>
                <a className="bloc-videos__lien" href={v.url} target="_blank" rel="noopener noreferrer">
                  Voir sur {plateforme} <span aria-hidden="true">↗</span>
                  <span className="visuellement-cache"> : {v.titre} (nouvel onglet)</span>
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
