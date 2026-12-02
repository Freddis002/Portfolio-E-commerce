import "../Illustration.css";

// 16:9 : illustration complète ; 1:1 : l'objet principal seul (l'anneau de répartition)
const CADRAGES = { "16:9": "0 0 400 225", "1:1": "220 75 114 114" };

/** E-04 Data & Analytics : tableau de bord, histogramme, anneau de progression. Décorative. */
export default function IllustrationE04({ cadrage = "16:9" }) {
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
      <g transform="translate(24 30) scale(0.88)">
        {/* Tableau de bord et histogramme */}
        {!seul && (
          <g>
            <rect x="50" y="28" width="300" height="168" className="ill-blanc" />
            <line x1="72" y1="50" x2="150" y2="50" />
            <line x1="72" y1="60" x2="118" y2="60" className="ill-trait-pierre" />
            <line x1="74" y1="172" x2="222" y2="172" />
            <rect x="86" y="132" width="20" height="40" className="ill-blanc" />
            <rect x="118" y="108" width="20" height="64" className="ill-pale" />
            <rect x="150" y="120" width="20" height="52" className="ill-blanc" />
            <rect x="182" y="82" width="20" height="90" className="ill-orange" />
          </g>
        )}
        {/* Objet principal : l'anneau de répartition */}
        <g>
          <circle cx="288" cy="116" r="38" className="ill-trait-pale" strokeWidth="16" />
          <circle
            cx="288"
            cy="116"
            r="38"
            strokeWidth="16"
            strokeDasharray="90 149"
            transform="rotate(-90 288 116)"
          />
          <circle cx="288" cy="116" r="46" />
          <circle cx="288" cy="116" r="30" />
          <line x1="276" y1="112" x2="300" y2="112" />
          <line x1="280" y1="121" x2="296" y2="121" className="ill-trait-pierre" />
        </g>
      </g>
    </svg>
  );
}
