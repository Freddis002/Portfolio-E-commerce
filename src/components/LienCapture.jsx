import "./LienCapture.css";

/**
 * Lien vers la vraie page d'une capture (fiche produit, site), placé sous sa
 * légende. Seul ce texte est un lien : l'image n'est pas cliquable, pour éviter
 * deux arrêts au clavier vers la même page. Sans url, rien n'est affiché.
 * - url : adresse ; la page d'accueil d'un site donne « Voir le site »
 * - legende : nom de la capture, lu par les lecteurs d'écran
 */
export default function LienCapture({ url, legende }) {
  if (!url) return null;
  const accueil = new URL(url).pathname === "/";
  return (
    <a className="lien-capture" href={url} target="_blank" rel="noopener noreferrer">
      {accueil ? "Voir le site" : "Voir la fiche en ligne"} <span aria-hidden="true">↗</span>
      <span className="visuellement-cache">
        {" "}
        : {legende} (nouvel onglet)
      </span>
    </a>
  );
}
