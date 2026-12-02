import { Appareil, CartePostale, Jeton, Kettlebell, SVG_ILLUSTRATION } from "./objets-passions";

// Un objet par passion, avec son cadrage carré dans le repère de l'illustration complète
const OBJETS = {
  appareil: { Objet: Appareil, viewBox: "204 27 156 156" }, // H-01 Photographie
  carte: { Objet: CartePostale, viewBox: "33 6 176 176" }, // H-02 Voyages
  kettlebell: { Objet: Kettlebell, viewBox: "57 148 140 140" }, // H-03 CrossFit
  jeton: { Objet: Jeton, viewBox: "237 171 110 110" }, // H-04 Poker
};

/**
 * Vignette d'une passion : un seul objet de l'illustration Passions (les objets
 * se chevauchent dans l'illustration complète), en cadrage carré.
 * - objet : "appareil", "carte", "kettlebell" ou "jeton"
 * - cadrage : accepté pour suivre les autres illustrations ; toujours carré
 */
export default function IllustrationPassionsObjet({ objet }) {
  const { Objet, viewBox } = OBJETS[objet];
  return (
    <svg viewBox={viewBox} {...SVG_ILLUSTRATION}>
      <Objet />
    </svg>
  );
}

// Composants prêts à enregistrer dans ILLUSTRATIONS_ELEMENTS (même signature que les autres)
export const IllustrationH01 = (props) => <IllustrationPassionsObjet objet="appareil" {...props} />;
export const IllustrationH02 = (props) => <IllustrationPassionsObjet objet="carte" {...props} />;
export const IllustrationH03 = (props) => <IllustrationPassionsObjet objet="kettlebell" {...props} />;
export const IllustrationH04 = (props) => <IllustrationPassionsObjet objet="jeton" {...props} />;
