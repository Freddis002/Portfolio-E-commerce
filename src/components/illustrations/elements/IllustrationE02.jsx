import "../Illustration.css";

// 16:9 : illustration complète ; 1:1 : l'objet principal seul (la loupe)
const CADRAGES = { "16:9": "0 0 400 225", "1:1": "256 108 110 110" };

/** E-02 SEO : page de résultats de recherche, loupe. Décorative. */
export default function IllustrationE02({ cadrage = "16:9" }) {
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
      {/* Page de résultats */}
      {!seul && (
        <g>
          <rect x="60" y="28" width="240" height="172" className="ill-blanc" />
          <rect x="76" y="42" width="208" height="18" rx="9" />
          <rect x="72" y="72" width="216" height="38" className="ill-pale" stroke="none" />
          <circle cx="90" cy="91" r="8" className="ill-orange" />
          <line x1="106" y1="84" x2="210" y2="84" />
          <line x1="106" y1="93" x2="170" y2="93" className="ill-trait-pierre" />
          <line x1="106" y1="102" x2="240" y2="102" />
          <line x1="106" y1="124" x2="200" y2="124" />
          <line x1="106" y1="133" x2="160" y2="133" className="ill-trait-pierre" />
          <line x1="106" y1="142" x2="230" y2="142" />
          <line x1="106" y1="160" x2="190" y2="160" />
          <line x1="106" y1="169" x2="150" y2="169" className="ill-trait-pierre" />
          <line x1="106" y1="178" x2="220" y2="178" />
          <circle cx="90" cy="129" r="6" />
          <circle cx="90" cy="165" r="6" />
        </g>
      )}
      {/* Objet principal : la loupe */}
      <g>
        <path d="M324 176l28 28" strokeWidth="8" />
        <circle cx="300" cy="152" r="34" className="ill-blanc" />
        <circle cx="300" cy="152" r="24" />
        <path d="M288 160l8-10 7 6 9-12" />
      </g>
    </svg>
  );
}
