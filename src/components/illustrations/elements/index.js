import IllustrationE01 from "./IllustrationE01";
import IllustrationE02 from "./IllustrationE02";
import IllustrationE03 from "./IllustrationE03";
import IllustrationE04 from "./IllustrationE04";
import IllustrationE05 from "./IllustrationE05";
import IllustrationP01 from "./IllustrationP01";
import IllustrationP02 from "./IllustrationP02";
import IllustrationP03 from "./IllustrationP03";
import IllustrationP04 from "./IllustrationP04";
import IllustrationP05 from "./IllustrationP05";
import IllustrationP06 from "./IllustrationP06";
import IllustrationP07 from "./IllustrationP07";
import { IllustrationH01, IllustrationH02, IllustrationH03, IllustrationH04 } from "../IllustrationPassionsObjet";

/*
 * Illustrations des éléments du catalogue, par référence.
 * CarteProduit affiche celle de l'élément : zone visuel 16:9 des cartes,
 * vignette carrée (prop cadrage="1:1") : l'objet principal SEUL (groupes <g>), centré.
 * Un élément absent de cette liste garde l'emplacement hachuré.
 */
export const ILLUSTRATIONS_ELEMENTS = {
  "P-01": IllustrationP01,
  "P-02": IllustrationP02,
  "P-03": IllustrationP03,
  "P-04": IllustrationP04,
  "P-05": IllustrationP05,
  "P-06": IllustrationP06,
  "P-07": IllustrationP07,
  "E-01": IllustrationE01,
  "E-02": IllustrationE02,
  "E-03": IllustrationE03,
  "E-04": IllustrationE04,
  "E-05": IllustrationE05,
  // Passions : un objet de l'illustration Passions, toujours en cadrage carré
  "H-01": IllustrationH01,
  "H-02": IllustrationH02,
  "H-03": IllustrationH03,
  "H-04": IllustrationH04,
};
