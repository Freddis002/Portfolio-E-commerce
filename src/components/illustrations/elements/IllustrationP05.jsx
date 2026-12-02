import "../Illustration.css";

// 16:9 : illustration complète ; 1:1 : l'objet principal seul (le miroir connecté)
const CADRAGES = { "16:9": "0 0 400 225", "1:1": "88 3 224 224" };

/** P-05 MIRRORA : borne tactile, miroir connecté, téléphone avec QR code. Décorative. */
export default function IllustrationP05({ cadrage = "16:9" }) {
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
      {/* Sol et borne tactile */}
      {!seul && (
        <g>
          <line x1="40" y1="200" x2="360" y2="200" />
          <rect x="60" y="70" width="64" height="44" className="ill-blanc" />
          <rect x="68" y="78" width="14" height="14" />
          <rect x="85" y="78" width="14" height="14" className="ill-pale" />
          <rect x="102" y="78" width="14" height="14" />
          <line x1="68" y1="100" x2="110" y2="100" className="ill-trait-pierre" />
          <line x1="92" y1="114" x2="92" y2="196" />
          <rect x="78" y="196" width="28" height="4" className="ill-blanc" />
          <path d="M124 92H150" strokeDasharray="4 6" />
        </g>
      )}
      {/* Objet principal : le miroir connecté */}
      <g>
        <rect x="150" y="22" width="100" height="178" className="ill-blanc" />
        <rect x="160" y="32" width="80" height="158" className="ill-pale" />
        <circle cx="200" cy="70" r="12" className="ill-blanc" />
        <path d="M180 90H220L226 140H174Z" className="ill-blanc" />
        <line x1="190" y1="140" x2="188" y2="182" />
        <line x1="210" y1="140" x2="212" y2="182" />
        <line x1="168" y1="200" x2="160" y2="208" />
        <line x1="232" y1="200" x2="240" y2="208" />
      </g>
      {/* Téléphone avec QR code */}
      {!seul && (
        <g>
          <path d="M250 128H290" strokeDasharray="4 6" />
          <rect x="290" y="96" width="46" height="80" className="ill-blanc" />
          <line x1="306" y1="102" x2="320" y2="102" />
          <rect x="298" y="112" width="12" height="12" className="ill-noir" stroke="none" />
          <rect x="316" y="112" width="12" height="12" />
          <rect x="298" y="130" width="12" height="12" />
          <rect x="316" y="130" width="12" height="12" className="ill-noir" stroke="none" />
          <circle cx="313" cy="160" r="6" className="ill-orange" />
        </g>
      )}
    </svg>
  );
}
