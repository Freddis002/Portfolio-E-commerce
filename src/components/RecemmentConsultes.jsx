import { Link } from "react-router";
import { categories, trouverParRef, urlElement } from "../data/catalogue";
import { fichesVues } from "../lib/stockage";
import ImageEmplacement from "./ImageEmplacement";
import VisuelElement, { aUnVisuel } from "./VisuelElement";
import "./RecemmentConsultes.css";

/**
 * « Récemment consultés » : fiches ouvertes récemment (gardées dans le
 * navigateur, identifiants seulement). Rien n'est affiché si la liste est vide.
 * - exclure : référence à ne pas montrer (la fiche en cours)
 * Vignette carrée : vraie photo, sinon illustration 1:1, sinon (lieu du Carnet
 * de route sans photo) emplacement hachuré. Décorative : le titre porte l'info.
 */
export default function RecemmentConsultes({ exclure, className = "" }) {
  const vues = fichesVues
    .utiliser()
    .filter((ref) => ref !== exclure)
    .map(trouverParRef)
    .filter(Boolean);
  if (vues.length === 0) return null;

  return (
    <section className={`recents ${className}`} aria-labelledby="recents-titre">
      <h2 id="recents-titre" className="recents__titre">
        Récemment consultés
      </h2>
      <ul className="recents__liste">
        {vues.map((e) => (
          <li key={e.ref}>
            <Link to={urlElement(e)} className="recents__lien">
              <span className="recents__vignette" aria-hidden="true">
                {aUnVisuel(e) ? (
                  <VisuelElement element={e} cadrage="1:1" />
                ) : (
                  <ImageEmplacement type={categories[e.categorie]?.visuel ?? "Photo"} ratio="1:1" decoratif />
                )}
              </span>
              <span className="recents__textes">
                <span className="recents__ref">{e.ref}</span>
                <span className="recents__nom">{e.titre}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
