import "../Illustration.css";

// 16:9 : illustration complète ; 1:1 : l'objet principal seul (voiture sans permis + pastille clé)
const CADRAGES = { "16:9": "0 0 400 225", "1:1": "213 23 195 195" };

/** P-07 Avenir Carrosserie : atelier, voiture sans permis, clé. Décorative. */
export default function IllustrationP07({ cadrage = "16:9" }) {
  const seul = cadrage === "1:1";
  return (
    <svg
      className="illustration"
      viewBox={CADRAGES[cadrage]}
      aria-hidden="true"
      focusable="false"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ stroke: "var(--color-noir)" }}
    >
      {/* Sol et atelier */}
      {!seul && (
        <g>
          <line x1="24" y1="200" x2="376" y2="200" />
          <rect x="40" y="72" width="200" height="128" className="ill-blanc" />
          <path d="M30 74H250L240 58H40Z" className="ill-pale" />
          <rect x="100" y="80" width="80" height="16" />
          <line x1="112" y1="88" x2="168" y2="88" />
          <rect x="70" y="108" width="120" height="92" className="ill-surface" />
          <line x1="70" y1="120" x2="190" y2="120" />
          <line x1="70" y1="132" x2="190" y2="132" />
          <line x1="70" y1="144" x2="190" y2="144" />
          <line x1="70" y1="156" x2="190" y2="156" />
          <line x1="70" y1="168" x2="190" y2="168" />
          <line x1="70" y1="180" x2="190" y2="180" />
          <rect x="204" y="116" width="24" height="30" />
        </g>
      )}
      {/* Objet principal : la voiture sans permis et la pastille clé */}
      <g>
        <path
          d="M252 188V152C252 142 258 136 268 134L288 110C290 107 294 106 298 106H322C330 106 336 112 338 120L344 140C352 142 358 148 358 156V188Z"
          className="ill-blanc"
        />
        <path d="M294 132L302 116H320L326 132Z" className="ill-pale" />
        <line x1="312" y1="134" x2="312" y2="180" />
        <line x1="318" y1="148" x2="326" y2="148" />
        <circle cx="276" cy="188" r="13" className="ill-blanc" />
        <circle cx="276" cy="188" r="5" />
        <circle cx="334" cy="188" r="13" className="ill-blanc" />
        <circle cx="334" cy="188" r="5" />
        <circle cx="352" cy="56" r="16" className="ill-orange" />
        <path d="M344 64L357 51" strokeWidth="3" />
        <path d="M356 46a5 5 0 1 0 6 6l-3-1-2-2Z" className="ill-noir" stroke="none" />
      </g>
    </svg>
  );
}
