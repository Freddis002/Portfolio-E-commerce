import "./BoutonAjout.css";

/**
 * Bouton d'ajout à « Ma sélection ».
 * - ajoute : l'élément est-il déjà dans la sélection ?
 * - onClick : bascule ajout / retrait (géré par le parent)
 * - mode : "bascule" (+ Ajouter / ✓ Ajouté) ou "retirer" (× Retirer, page Ma sélection)
 * - taille : "s" (cartes, 44 px) ou "l" (fiches, 56 px, pleine largeur)
 * - surNoir : version pour les fonds Noir Encre
 * - compact : sur mobile, symbole seul (listes)
 * - symbole : symbole seul à toutes les tailles (carré 44 px) ; le libellé lu
 *   décrit l'action : « Ajouter X à ma sélection » / « Retirer X de ma sélection »
 * - secondaire : en taille "l", contour au lieu du fond orange (quand la fiche a
 *   déjà son bouton orange, ex. « Lancer le jeu »)
 * - court : libellé court « Ajouter / Ajouté » même en taille l (panneau mobile du Carnet)
 * - titre : nom de l'élément, lu par les lecteurs d'écran
 *   (« Ajouter Mon Kit Solaire à ma sélection »)
 *
 * En taille "l" et non ajouté, le bouton est le CTA orange de la fiche.
 */
export default function BoutonAjout({
  ajoute = false,
  onClick,
  mode = "bascule",
  taille = "s",
  surNoir = false,
  titre,
  compact = false,
  symbole: seul = false,
  court = false,
  secondaire = false,
  className = "",
  ...reste
}) {
  const retirer = mode === "retirer";
  const classes = [
    "bouton-ajout",
    `bouton-ajout--${taille}`,
    compact && "bouton-ajout--compact",
    seul && "bouton-ajout--symbole",
    retirer ? "bouton-ajout--retirer" : ajoute && "bouton-ajout--ajoute",
    surNoir && "bouton-ajout--sur-noir",
    secondaire && "bouton-ajout--secondaire",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const long = taille === "l" && !court;
  let symbole;
  let texte;
  let complement;
  if (retirer) {
    symbole = "×";
    texte = "Retirer";
    complement = ` ${titre} de ma sélection`;
  } else if (ajoute && seul) {
    // Aucun texte visible : le libellé peut décrire directement l'action
    symbole = "✓";
    texte = "Retirer";
    complement = ` ${titre} de ma sélection`;
  } else if (ajoute) {
    symbole = "✓";
    texte = long ? "Dans votre sélection" : "Ajouté";
    // Le libellé décrit l'action : « Ajouté : retirer SEO de ma sélection »
    // (« Ajouté » reste dans le nom : c'est le texte visible au-delà de 768 px)
    complement = long ? ` : ${titre} est dans votre sélection. Activer pour le retirer` : ` : retirer ${titre} de ma sélection`;
  } else {
    symbole = "+";
    texte = long ? "Ajouter à ma sélection" : "Ajouter";
    complement = long ? ` : ${titre}` : ` ${titre} à ma sélection`;
  }

  return (
    <button type="button" className={classes} onClick={onClick} {...reste}>
      <span aria-hidden="true">{symbole}</span>
      <span className="bouton-ajout__texte">
        {texte}
        {titre && <span className="visuellement-cache">{complement}</span>}
      </span>
    </button>
  );
}
