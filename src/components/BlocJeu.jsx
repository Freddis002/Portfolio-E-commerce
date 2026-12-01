import { useCallback, useEffect, useId, useRef, useState } from "react";
import { track } from "../lib/analytics";
import Bouton from "./Bouton";
import ImageEmplacement from "./ImageEmplacement";
import "./BlocJeu.css";

/*
 * Bloc « Testez le jeu » d'une fiche projet (champ « jeu » de projets.json).
 *
 * - Le jeu n'est PAS chargé avec la page : l'<iframe> n'est créée qu'au clic
 *   sur « Lancer le jeu » (la fiche reste légère, rien n'est téléchargé avant).
 * - Il s'ouvre en plein écran par-dessus la page ; « Quitter le jeu » ou Échap
 *   le ferment, et le focus revient sur « Lancer le jeu ».
 * - Commandes clavier sur ordinateur (pointer: fine), tactiles sur mobile
 *   (pointer: coarse) : les deux listes sont dans le HTML, le CSS choisit.
 */

// Flèches : dessinées en touches, mais lues en toutes lettres par les lecteurs d'écran
const FLECHES = { "↑": "flèche haut", "↓": "flèche bas", "←": "flèche gauche", "→": "flèche droite" };

function Touche({ texte }) {
  if (!FLECHES[texte]) return <kbd>{texte}</kbd>;
  return (
    <kbd className="bloc-jeu__fleche">
      <span aria-hidden="true">{texte}</span>
      <span className="visuellement-cache">{FLECHES[texte]}</span>
    </kbd>
  );
}

// « Z Q S D », « ↑ ↓ ← → » → une touche par caractère ; « Maj », « Clic + glisser »… → une seule étiquette
function Touches({ texte }) {
  const lettres = texte.split(" ");
  const parLettre = lettres.length > 1 && lettres.every((l) => l.length === 1);
  return parLettre ? (
    lettres.map((l, i) => (
      <span key={l}>
        {i > 0 && " "}
        <Touche texte={l} />
      </span>
    ))
  ) : (
    <Touche texte={texte} />
  );
}

export default function BlocJeu({ jeu, titre, reference }) {
  const [ouvert, setOuvert] = useState(false);
  const [portraitIgnore, setPortraitIgnore] = useState(false);
  const lancer = useRef(null);
  const cadre = useRef(null);
  const ecran = useRef(null);
  const titreId = useId();

  const ouvrir = () => {
    setPortraitIgnore(false);
    setOuvert(true);
    track("lancement_jeu", { id: reference });
  };

  const fermer = useCallback(() => {
    setOuvert(false);
    // Retour du focus sur le bouton qui a ouvert le jeu
    requestAnimationFrame(() => lancer.current?.focus());
  }, []);

  // Pendant le jeu : Échap ferme, la page derrière ne défile plus
  useEffect(() => {
    if (!ouvert) return undefined;
    const echap = (e) => {
      if (e.key === "Escape" && !e.defaultPrevented) fermer();
    };
    window.addEventListener("keydown", echap);
    // Piège à focus : si le focus sort de l'écran du jeu (Tab), il y revient
    const garder = (e) => {
      if (ecran.current && !ecran.current.contains(e.target)) ecran.current.querySelector(".bloc-jeu__quitter")?.focus();
    };
    document.addEventListener("focusin", garder);
    const debordement = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", echap);
      document.removeEventListener("focusin", garder);
      document.body.style.overflow = debordement;
    };
  }, [ouvert, fermer]);

  // Jeu chargé : le focus entre dans le jeu, et Échap y est aussi écouté
  // (même site : le portfolio peut écouter le clavier du jeu). Le jeu utilise
  // Échap pour fermer ses propres fenêtres : il le signale (preventDefault).
  const chargement = () => {
    const fenetre = cadre.current?.contentWindow;
    if (!fenetre) return;
    try {
      fenetre.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !e.defaultPrevented) fermer();
      });
    } catch {
      // Accès refusé : Échap reste disponible quand le focus est sur la page
    }
    cadre.current.focus();
    fenetre.focus();
  };

  return (
    <section className="bloc-jeu conteneur" aria-labelledby={titreId}>
      <div className="bloc-jeu__interieur">
        <div className="bloc-jeu__visuel">
          <ImageEmplacement type="Capture du jeu" ratio="16:9" fond="sombre" />
        </div>

        <div className="bloc-jeu__texte">
          <p className="bloc-jeu__label">Jeu 3D · dans le navigateur</p>
          <h2 id={titreId} className="bloc-jeu__titre">
            Testez le jeu
          </h2>
          <p className="bloc-jeu__resume">{jeu.resume}</p>

          <dl className="bloc-jeu__commandes bloc-jeu__commandes--clavier">
            {jeu.commandesClavier.map(([touche, action]) => (
              <div key={touche}>
                <dt>
                  <Touches texte={touche} />
                </dt>
                <dd>{action}</dd>
              </div>
            ))}
          </dl>
          <dl className="bloc-jeu__commandes bloc-jeu__commandes--tactile">
            {jeu.commandesTactiles.map(([geste, action]) => (
              <div key={geste}>
                <dt>{geste}</dt>
                <dd>{action}</dd>
              </div>
            ))}
          </dl>

          <Bouton ref={lancer} onClick={ouvrir} aria-haspopup="dialog">
            Lancer le jeu <span aria-hidden="true">→</span>
          </Bouton>
          <p className="bloc-jeu__mention">Développé avec l&apos;IA (Claude)</p>
        </div>
      </div>

      {ouvert && (
        <div ref={ecran} className="bloc-jeu__ecran" role="dialog" aria-modal="true" aria-label={`Jeu ${titre}`}>
          <div className="bloc-jeu__barre">
            <span className="bloc-jeu__barre-titre">{titre}</span>
            <button type="button" className="bloc-jeu__quitter" onClick={fermer}>
              Quitter le jeu <span aria-hidden="true">×</span>
            </button>
          </div>

          {/* Téléphone en portrait : conseil de passer en paysage (ignorable) */}
          {!portraitIgnore && (
            <div className="bloc-jeu__paysage">
              <p>Pour mieux jouer, tournez votre téléphone en mode paysage.</p>
              <button type="button" onClick={() => setPortraitIgnore(true)}>
                Jouer en portrait
              </button>
            </div>
          )}

          <iframe
            ref={cadre}
            className="bloc-jeu__cadre"
            src={jeu.url}
            title={`Jeu ${titre}`}
            allow="fullscreen"
            // Scripts et même origine (Three.js, polices du site) ; le lien
            // « Retour au portfolio » du jeu ouvre la page entière (_top),
            // seulement après un clic du joueur
            sandbox="allow-scripts allow-same-origin allow-top-navigation-by-user-activation"
            onLoad={chargement}
          />
        </div>
      )}
    </section>
  );
}
