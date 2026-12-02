import "../Illustration.css";

// 16:9 : illustration complète ; 1:1 : l'objet principal seul (temple + soleil)
const CADRAGES = { "16:9": "0 0 400 225", "1:1": "64 -23 274 274" };

/** P-06 Athènes 432 : temple grec, soleil, amphore. Décorative. */
export default function IllustrationP06({ cadrage = "16:9" }) {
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
      {!seul && <line x1="30" y1="198" x2="370" y2="198" />}
      {/* Objet principal : le temple et le soleil */}
      <g>
        <circle cx="300" cy="44" r="15" className="ill-orange" />
        <path d="M104 100L200 64L296 100Z" className="ill-pale" />
        <circle cx="200" cy="88" r="5" />
        <rect x="110" y="100" width="180" height="10" className="ill-blanc" />
        <line x1="110" y1="105" x2="290" y2="105" className="ill-trait-pierre" />
        <rect x="122" y="110" width="14" height="58" className="ill-blanc" />
        <rect x="150" y="110" width="14" height="58" className="ill-blanc" />
        <rect x="178" y="110" width="14" height="58" className="ill-blanc" />
        <rect x="208" y="110" width="14" height="58" className="ill-blanc" />
        <rect x="236" y="110" width="14" height="58" className="ill-blanc" />
        <rect x="264" y="110" width="14" height="58" className="ill-blanc" />
        <rect x="110" y="168" width="180" height="10" className="ill-blanc" />
        <rect x="98" y="178" width="204" height="10" className="ill-blanc" />
        <rect x="86" y="188" width="228" height="10" className="ill-blanc" />
      </g>
      {/* L'amphore */}
      {!seul && (
        <g>
          <path d="M58 198C48 176 48 158 60 148V136H74V148C86 158 86 176 76 198Z" className="ill-pale" />
          <path d="M60 150C50 150 50 136 58 136M74 150C84 150 84 136 76 136" />
          <line x1="56" y1="168" x2="78" y2="168" />
        </g>
      )}
    </svg>
  );
}
