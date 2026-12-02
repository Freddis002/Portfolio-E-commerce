import "../Illustration.css";

// 16:9 : illustration complète ; 1:1 : l'objet principal seul (le mégaphone)
const CADRAGES = { "16:9": "0 0 400 225", "1:1": "45 53 150 150" };

/** E-03 Marketing digital : mégaphone, e-mail et message des réseaux. Décorative. */
export default function IllustrationE03({ cadrage = "16:9" }) {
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
      {/* Objet principal : le mégaphone */}
      <g>
        <path d="M86 146L94 178H108L102 150" />
        <rect x="50" y="106" width="22" height="38" className="ill-blanc" />
        <path d="M72 108L142 78V172L72 142Z" className="ill-pale" />
        <path d="M156 102C168 114 168 136 156 148" />
        <path d="M168 90C190 110 190 140 168 160" />
      </g>
      {/* E-mail et réseaux */}
      {!seul && (
        <g>
          <rect x="220" y="40" width="116" height="74" className="ill-blanc" />
          <path d="M220 40L278 84L336 40" />
          <path d="M228 134H330V182H272L258 196V182H228Z" className="ill-blanc" />
          <path
            d="M279 176C266 166 262 158 268 152C272 148 277 150 279 154C281 150 286 148 290 152C296 158 292 166 279 176Z"
            className="ill-orange"
          />
        </g>
      )}
    </svg>
  );
}
