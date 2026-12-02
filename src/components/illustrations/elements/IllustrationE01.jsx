import "../Illustration.css";

// 16:9 : illustration complète ; 1:1 : l'objet principal seul (le sac)
const CADRAGES = { "16:9": "0 0 400 225", "1:1": "45 52 150 150" };

/** E-01 E-commerce : sac de courses, fiche produit. Décorative. */
export default function IllustrationE01({ cadrage = "16:9" }) {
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
      {/* Objet principal : le sac */}
      <g>
        <path d="M96 92C96 58 144 58 144 92" />
        <path d="M68 92H172L182 196H58Z" className="ill-pale" />
        <rect x="104" y="112" width="32" height="20" className="ill-blanc" />
        <line x1="112" y1="122" x2="128" y2="122" />
      </g>
      {/* Fiche produit */}
      {!seul && (
        <g>
          <rect x="210" y="36" width="130" height="160" className="ill-blanc" />
          <rect x="222" y="48" width="106" height="70" className="ill-surface" />
          <path d="M232 108l22-24 16 16 10-10 18 18" />
          <circle cx="306" cy="66" r="6" />
          <line x1="222" y1="132" x2="300" y2="132" />
          <line x1="222" y1="142" x2="276" y2="142" className="ill-trait-pierre" />
          <rect x="222" y="160" width="78" height="24" className="ill-noir" />
          <path d="M256 172h10M261 167v10" className="ill-trait-blanc" />
          <circle cx="340" cy="36" r="11" className="ill-orange" />
        </g>
      )}
    </svg>
  );
}
