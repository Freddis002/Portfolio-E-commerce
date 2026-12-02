import { useState } from "react";
import { useEstMobile } from "../lib/fiche";
import ImageEmplacement from "./ImageEmplacement";
import { Badge } from "./Etiquettes";
import LienCapture from "./LienCapture";
import Photo from "./Photo";
import "./GalerieProjet.css";

const deux = (n) => String(n).padStart(2, "0");

/**
 * Galerie de fiche projet.
 * - Desktop et tablette : grand visuel 16:10 + miniatures cliquables.
 * - Mobile : rail horizontal qu'on fait glisser du doigt (le visuel suivant
 *   dépasse à droite pour inviter au geste), comme sur la maquette mobile.
 * - visuels (facultatif) : vraies captures publiées [{ photo, legende, alt, url }],
 *   recadrées en 16:10 et ancrées en haut ; le compteur suit leur nombre.
 * - illustration (facultatif) : composant affiché seul si le projet prévoit des
 *   visuels mais qu'aucun n'est encore publié.
 * - sans visuels : emplacements hachurés (nombre = combien)
 * - badges : { nouveau, top, enCours } de l'élément, affichés sur le premier visuel
 */
export default function GalerieProjet({ nombre = 4, badges, visuels, illustration: Illustration }) {
  const [actif, setActif] = useState(0);
  const mobile = useEstMobile();
  const photos = visuels?.length ? visuels : null;
  const total = photos ? photos.length : nombre;

  const pastilles = (badges?.top || badges?.nouveau || badges?.enCours) && (
    <span className="galerie-projet__badges">
      {badges.top && <Badge type="top" />}
      {badges.nouveau && <Badge type="nouveau" />}
      {badges.enCours && <Badge type="en-cours" />}
    </span>
  );
  const compteur = (i) => (
    <span className="galerie-projet__compteur" aria-hidden="true">
      {deux(i + 1)} / {deux(total)}
    </span>
  );

  // Visuels prévus mais pas encore publiés : l'illustration du projet, seule
  if (visuels && !photos && Illustration) {
    return (
      <div className="galerie-projet">
        <div className="galerie-projet__cadre">
          <Illustration />
          {pastilles}
        </div>
      </div>
    );
  }

  // Une vraie capture (photo) ou un emplacement hachuré
  const visuel = (i, superposes, prioritaire = false) =>
    photos ? (
      <figure className="galerie-projet__figure">
        <div className="galerie-projet__cadre">
          <Photo
            src={photos[i].photo.src}
            alt={photos[i].alt}
            largeur={photos[i].photo.largeur}
            hauteur={photos[i].photo.hauteur}
            prioritaire={prioritaire}
            remplir
            className="galerie-projet__photo"
          />
          {superposes}
        </div>
        {/* Légende, puis lien vers la vraie page (il suit l'image affichée) */}
        <figcaption className="galerie-projet__legende">
          <span className="label-mono">{photos[i].legende}</span>
          <LienCapture url={photos[i].url} legende={photos[i].legende} />
        </figcaption>
      </figure>
    ) : (
      <ImageEmplacement type={`Visuel ${deux(i + 1)}`} ratio="16:10">
        {superposes}
      </ImageEmplacement>
    );

  if (mobile) {
    return (
      // tabIndex : le rail peut aussi défiler au clavier (flèches gauche/droite)
      <ul className="galerie-projet__rail" aria-label="Galerie : faites glisser pour voir les visuels" tabIndex={0}>
        {Array.from({ length: total }, (_, i) => (
          <li key={i} className="galerie-projet__diapo">
            {visuel(
              i,
              <>
                {i === 0 && pastilles}
                {compteur(i)}
              </>,
              i === 0,
            )}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="galerie-projet">
      {visuel(
        actif,
        <>
          {pastilles}
          {compteur(actif)}
        </>,
        actif === 0,
      )}

      <div className="galerie-projet__miniatures" role="group" aria-label="Choisir une image">
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            type="button"
            className="galerie-projet__miniature"
            aria-pressed={i === actif}
            aria-label={`Afficher l'image ${i + 1} sur ${total}${photos ? ` : ${photos[i].legende}` : ""}`}
            onClick={() => setActif(i)}
          >
            {photos ? (
              <span className="galerie-projet__cadre" aria-hidden="true">
                <Photo
                  src={photos[i].photo.src}
                  alt=""
                  largeur={photos[i].photo.largeur}
                  hauteur={photos[i].photo.hauteur}
                  remplir
                  className="galerie-projet__photo"
                />
              </span>
            ) : (
              <>
                <ImageEmplacement type="" ratio="16:10" decoratif />
                <span className="galerie-projet__numero" aria-hidden="true">{deux(i + 1)}</span>
              </>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
