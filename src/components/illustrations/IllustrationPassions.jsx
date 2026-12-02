import { Appareil, CartePostale, Jeton, Kettlebell, SVG_ILLUSTRATION } from "./objets-passions";

/**
 * Illustration de la catégorie Passions : carte postale (voyages), appareil photo,
 * kettlebell (CrossFit), jeton de poker. Les objets sont partagés avec les
 * vignettes des passions (voir objets-passions.jsx).
 * Décorative : le titre de la tuile porte l'information.
 */
export default function IllustrationPassions() {
  return (
    <svg viewBox="0 0 400 300" {...SVG_ILLUSTRATION}>
      <CartePostale />
      <Appareil />
      <Kettlebell />
      <Jeton />
    </svg>
  );
}
