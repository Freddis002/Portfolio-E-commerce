import { photoPubliee } from "../lib/photos";
import { ILLUSTRATIONS_ELEMENTS } from "./illustrations/elements";
import Photo from "./Photo";

/**
 * Vraie photo d'un élément, si elle est publiée (npm run photos) :
 * - passion : /photos/passions/<slug> (même convention que l'accueil)
 * - lieu du Carnet de route : sa première photo (champ « fichier »)
 */
export function photoElement(element) {
  if (element.categorie === "passion") return photoPubliee(`/photos/passions/${element.slug}`);
  if (element.categorie === "lieu") {
    const fichier = element.photos?.[0]?.fichier;
    return fichier ? photoPubliee(fichier) : null;
  }
  return null;
}

/**
 * Visuel décoratif d'un élément, dans l'ordre : vraie photo, puis illustration
 * (cadrage demandé), sinon null (le parent affiche l'emplacement hachuré).
 */
export default function VisuelElement({ element, cadrage = "16:9" }) {
  const photo = photoElement(element);
  if (photo) {
    return <Photo src={photo.src} alt="" largeur={photo.largeur} hauteur={photo.hauteur} remplir />;
  }
  const Illustration = ILLUSTRATIONS_ELEMENTS[element.ref];
  return Illustration ? <Illustration cadrage={cadrage} /> : null;
}

// Vrai si l'élément a un visuel (photo ou illustration)
export const aUnVisuel = (element) => Boolean(photoElement(element) || ILLUSTRATIONS_ELEMENTS[element.ref]);
