import { Link } from "react-router";
import { contextes, deuxChiffres, elementsLies, urlElement } from "../data/catalogue";
import { chargerFiche, filFiche, metaFiche, useFicheVue } from "../lib/fiche";
import { photoPubliee } from "../lib/photos";
import { useSelection } from "../lib/selection";
import BasDeFiche from "../components/BasDeFiche";
import BlocJeu from "../components/BlocJeu";
import BlocVideos from "../components/BlocVideos";
import Bouton from "../components/Bouton";
import BoutonAjout from "../components/BoutonAjout";
import Depliable from "../components/Depliable";
import EnBref from "../components/EnBref";
import EnteteSection from "../components/EnteteSection";
import { Badge, Pastilles } from "../components/Etiquettes";
import FilAriane from "../components/FilAriane";
import LienCapture from "../components/LienCapture";
import GalerieProjet from "../components/GalerieProjet";
import ImageEmplacement from "../components/ImageEmplacement";
import Photo from "../components/Photo";
import { ILLUSTRATIONS_ELEMENTS } from "../components/illustrations/elements";
import PointFinal from "../components/PointFinal";
import "./fiche.css";

// Pré-rendu : une page par projet de projets.json ; slug inconnue → 404
export const loader = chargerFiche("projet");
// Même recherche dans le navigateur (navigation interne) : pas de requête réseau,
// et une slug inconnue donne bien une page 404
export const clientLoader = chargerFiche("projet");
export const meta = metaFiche;

// Sections du récit : clé dans « recit » (projets.json) → intitulé
const RECIT = [
  ["contexte", "Contexte"],
  ["problematique", "Problématique"],
  ["role", "Mon rôle"],
  ["demarche", "Ma démarche"],
];

// Avancement d'un projet en cours : état écrit en toutes lettres (pas la couleur seule)
const ETATS = {
  fait: { symbole: "✓", libelle: "Fait" },
  "en-cours": { symbole: "●", libelle: "En cours" },
  "a-venir": { symbole: "○", libelle: "À venir" },
};

export default function FicheProjet({ loaderData: projet }) {
  useFicheVue(projet);
  const { contient, basculer } = useSelection();
  const expertises = elementsLies(projet, "expertise");
  // Le lien n'apparaît que si une vraie adresse est renseignée
  const siteEnLigne = /^https?:\/\//.test(projet.siteEnLigne ?? "") ? projet.siteEnLigne : null;
  const enCours = projet.statut === "en-cours";
  // Captures publiées (une capture absente est ignorée, sans laisser de trou)
  const publiees = (liste) => (liste ?? []).map((v) => ({ ...v, photo: photoPubliee(v.src) })).filter((v) => v.photo);
  const visuels = projet.visuels ? publiees(projet.visuels) : undefined;
  const imagesBas = projet.enImages ? publiees(projet.enImages.images) : [];
  // Durée courte pour la ligne mono : « 24 mois » (le détail reste dans « En bref »)
  const dureeCourte = projet.duree?.split(" (")[0];

  return (
    <main id="contenu" className="fiche fiche--projet">
      {/* Zone produit : galerie + résumé */}
      <div className="fiche__haut conteneur">
        <FilAriane court items={filFiche(projet)} />
        <div className="fiche__produit">
          <div className="fiche__visuel">
            <GalerieProjet
              badges={{ ...projet.badges, enCours }}
              visuels={visuels}
              illustration={ILLUSTRATIONS_ELEMENTS[projet.ref]}
            />
          </div>

          <div className="fiche__resume">
            <p className="fiche__reference label-mono">
              {[projet.ref, "Projet", projet.annee, dureeCourte].filter(Boolean).join(" · ")}
              {enCours && <Badge type="en-cours" />}
            </p>
            {/* Mot de 10 lettres ou plus : taille réduite pour ne pas le couper */}
            <h1 className={`fiche__titre ${/\p{L}{10,}/u.test(projet.titre) ? "fiche__titre--mot-long" : ""}`}>
              {projet.titre}
              <PointFinal />
            </h1>
            <p className="fiche__accroche">{projet.accroche}</p>
            <EnBref
              titre="En bref"
              lignes={[
                {
                  label: "Catégorie",
                  valeur: ["Projet", ...expertises.map((e) => e.titre)].join(" · "),
                },
                { label: "Entreprise", valeur: projet.entreprise },
                { label: "Rôle", valeur: projet.role },
                { label: "Contexte", valeur: contextes[projet.contexte] },
                { label: "Année", valeur: [projet.annee, projet.duree].filter(Boolean).join(" · ") },
                { label: "Outils", valeur: <Pastilles outils={projet.outils} /> },
              ]}
            />
            <div className="fiche__actions">
              <BoutonAjout
                className="fiche__ajout"
                taille="l"
                ajoute={contient(projet.ref)}
                onClick={() => basculer(projet)}
                titre={projet.titre}
                // Fiche avec jeu : le seul bouton orange est « Lancer le jeu »
                secondaire={Boolean(projet.jeu)}
              />
              {siteEnLigne && (
                <Bouton variante="contour" href={siteEnLigne} target="_blank" rel="noopener noreferrer">
                  Voir le site en ligne <span aria-hidden="true">↗</span>
                  <span className="visuellement-cache"> (nouvel onglet)</span>
                </Bouton>
              )}
              <p className="fiche__note">Votre sélection reste sur cet appareil. Aucune inscription.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Jeu jouable dans le navigateur (champ « jeu ») : chargé au clic seulement */}
      {projet.jeu && <BlocJeu jeu={projet.jeu} titre={projet.titre} reference={projet.ref} />}

      {/* Récit : problème → démarche */}
      <section className="fiche__section conteneur" aria-labelledby="fiche-recit">
        <EnteteSection id="fiche-recit" titre="Le projet" />
        <div className="fiche__colonnes fiche__colonnes--4">
          {RECIT.map(([cle, titre], i) => (
            <Depliable key={cle} numero={deuxChiffres(i + 1)} titre={titre} ouvert={i === 0}>
              <p>{projet.recit[cle]}</p>
            </Depliable>
          ))}
        </div>
      </section>

      {/* Avancement d'un projet en cours (champ « avancement ») */}
      {projet.avancement && (
        <section className="fiche__section conteneur" aria-labelledby="fiche-avancement">
          <EnteteSection id="fiche-avancement" titre="Avancement du projet" />
          <ol className="fiche__avancement">
            {projet.avancement.map((a) => (
              <li key={a.etape} className={`fiche__avancement-etape fiche__avancement-etape--${a.etat}`}>
                <p className="fiche__avancement-etat label-mono">
                  <span aria-hidden="true">{ETATS[a.etat].symbole} </span>
                  {ETATS[a.etat].libelle}
                </p>
                <h3 className="fiche__avancement-titre">{a.etape}</h3>
                <p className="fiche__avancement-texte">{a.texte}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Extraits du prototype (champ « galerie ») : photo publiée ou emplacement hachuré */}
      {projet.galerie && (
        <section className="fiche__section conteneur" aria-labelledby="fiche-extraits">
          <EnteteSection id="fiche-extraits" titre="Extraits du prototype" />
          <ul className="fiche__extraits">
            {projet.galerie.map((g) => {
              const photo = photoPubliee(g.src);
              return (
                <li key={g.src}>
                  <figure className="fiche__extrait">
                    {photo ? (
                      <Photo src={photo.src} alt={g.alt} largeur={photo.largeur} hauteur={photo.hauteur} />
                    ) : (
                      <ImageEmplacement type="Capture du prototype" ratio="16:10" />
                    )}
                    <figcaption className="label-mono">{g.legende}</figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Parcours client (champ « parcours ») */}
      {projet.parcours && (
        <section className="fiche__section conteneur" aria-labelledby="fiche-parcours">
          <EnteteSection
            id="fiche-parcours"
            titre={`Le parcours client en ${projet.parcours.length} étapes`}
            intro="Sans inscription : une session temporaire relie la borne, le miroir et, si le client le souhaite, son téléphone."
          />
          <ol className="fiche__parcours">
            {projet.parcours.map((etape, i) => (
              <li key={etape} className="fiche__parcours-etape">
                <span className="fiche__parcours-numero" aria-hidden="true">
                  {deuxChiffres(i + 1)}
                </span>
                {etape}
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Captures commentées (champ « enImages ») : grille, puis capture mobile en portrait */}
      {imagesBas.length > 0 && (
        <section className="fiche__section conteneur" aria-labelledby="fiche-en-images">
          <EnteteSection id="fiche-en-images" titre={projet.enImages.titre} intro={projet.enImages.intro} />
          <ul className="fiche__extraits">
            {imagesBas
              .filter((g) => g.format !== "portrait")
              .map((g) => (
                <li key={g.src}>
                  <figure className="fiche__extrait">
                    <Photo src={g.photo.src} alt={g.alt} largeur={g.photo.largeur} hauteur={g.photo.hauteur} />
                    <figcaption>
                      <span className="label-mono">{g.legende}</span>
                      <LienCapture url={g.url} legende={g.legende} />
                    </figcaption>
                  </figure>
                </li>
              ))}
          </ul>
          {imagesBas
            .filter((g) => g.format === "portrait")
            .map((g) => (
              <figure key={g.src} className="fiche__extrait fiche__extrait--portrait">
                <Photo src={g.photo.src} alt={g.alt} largeur={g.photo.largeur} hauteur={g.photo.hauteur} />
                <figcaption>
                      <span className="label-mono">{g.legende}</span>
                      <LienCapture url={g.url} legende={g.legende} />
                    </figcaption>
              </figure>
            ))}
        </section>
      )}

      {/* Vidéos (champ « videos ») : liens seulement, aucun lecteur intégré */}
      {projet.videos?.length > 0 && <BlocVideos videos={projet.videos} dossier={`/photos/projets/${projet.slug}`} />}

      {/* Résultats : uniquement s'ils sont réels et renseignés dans projets.json */}
      {projet.resultats.length > 0 && (
        <section className="fiche__resultats" aria-labelledby="fiche-resultats">
          <div className="fiche__resultats-interieur conteneur">
            <div>
              <p className="label-mono">05 · Résultats</p>
              <h2 id="fiche-resultats" className="fiche__h2">
                Résultats
              </h2>
            </div>
            <ul className="fiche__kpis">
              {projet.resultats.map((r) => (
                <li key={r.libelle} className="fiche__kpi">
                  <span className="fiche__kpi-valeur">{r.valeur}</span>
                  <span className="label-mono">{r.libelle}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* En images (sauf si le projet a déjà ses extraits) + outils et expertises mobilisés */}
      <section className="fiche__section fiche__images conteneur" aria-label="En images, outils et expertises">
        {!projet.galerie && !projet.enImages && (
          <div className="fiche__images-galerie">
            <h2 className="fiche__h3">En images</h2>
            <div className="fiche__captures">
              <ImageEmplacement type="Capture" ratio="16:9" />
              <ImageEmplacement type="Capture" ratio="16:9" />
            </div>
          </div>
        )}
        <div className="fiche__mobilises">
          <h2 className="fiche__h3">Outils et expertises mobilisés</h2>
          <Pastilles outils={projet.outils} />
          {expertises.length > 0 && (
            <ul className="fiche__liens-pastilles">
              {expertises.map((e) => (
                <li key={e.ref}>
                  <Link to={urlElement(e)} className="pastille-lien">
                    {e.ref} · {e.titre} <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <BasDeFiche element={projet} souvent={elementsLies(projet)} />
    </main>
  );
}
