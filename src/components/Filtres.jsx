import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import "./Filtres.css";

/**
 * Groupe de filtres à cocher (fieldset + légende), ex. « CATÉGORIE ».
 */
export function GroupeFiltres({ legende, children }) {
  return (
    <fieldset className="filtres-groupe">
      <legend className="filtres-groupe__legende">{legende}</legend>
      <div className="filtres-groupe__options">{children}</div>
    </fieldset>
  );
}

/**
 * Case à cocher de filtre, avec le nombre de résultats associés.
 * Case native (accessible au clavier et aux lecteurs d'écran), teintée Noir Encre.
 * - checked / onChange : état contrôlé par le parent
 * - nombre : résultats pour ce filtre ; 0 → option désactivée
 *   (sauf si elle est cochée : on doit toujours pouvoir la décocher)
 */
export function CaseFiltre({ label, nombre, checked = false, onChange, disabled, ...reste }) {
  const inactif = disabled ?? (nombre === 0 && !checked);
  return (
    <label className={`case-filtre ${inactif ? "case-filtre--inactif" : ""}`}>
      <input
        type="checkbox"
        className="case-filtre__case"
        checked={checked}
        onChange={onChange}
        disabled={inactif}
        {...reste}
      />
      <span className="case-filtre__label">{label}</span>
      {nombre !== undefined && (
        <span className="case-filtre__nombre">
          {String(nombre).padStart(2, "0")}
          <span className="visuellement-cache"> résultat{nombre > 1 ? "s" : ""}</span>
        </span>
      )}
    </label>
  );
}

/**
 * Filtre par familles d'outils (catalogue) : une case par famille, et sous
 * chaque famille, ses outils (dépliables). Familles repliées par défaut, sauf
 * si l'un de leurs outils est coché.
 * - familles : [{ id, libelle, outils }]
 * - familleCochee(id), outilCoche(outil) : états
 * - compterFamille(famille), compterOutil(outil) : nombre de résultats
 * - onFamille(id), onOutil(outil) : bascule
 */
export function FiltreFamilles({ familles, familleCochee, outilCoche, compterFamille, compterOutil, onFamille, onOutil }) {
  const base = useId();
  // null = suivre l'état par défaut (ouverte si un outil est coché seul)
  const [ouvertes, setOuvertes] = useState({});

  return (
    <GroupeFiltres legende="Famille d'outils">
      {familles.map((f) => {
        const cochee = familleCochee(f.id);
        const partielle = !cochee && f.outils.some(outilCoche);
        const ouverte = ouvertes[f.id] ?? partielle;
        const idListe = `${base}-${f.id}`;
        return (
          <div key={f.id} className="famille-filtre">
            <div className="famille-filtre__ligne">
              <CaseFiltre
                label={f.libelle}
                nombre={compterFamille(f)}
                checked={cochee}
                onChange={() => onFamille(f.id)}
                // Case « indéterminée » : une partie seulement des outils est cochée
                ref={(caseACocher) => {
                  if (caseACocher) caseACocher.indeterminate = partielle;
                }}
              />
              <button
                type="button"
                className="famille-filtre__ouvrir"
                aria-expanded={ouverte}
                aria-controls={idListe}
                onClick={() => setOuvertes((o) => ({ ...o, [f.id]: !ouverte }))}
              >
                <ChevronDown size={20} strokeWidth={1.5} aria-hidden="true" />
                <span className="visuellement-cache">Outils : {f.libelle}</span>
              </button>
            </div>
            <div id={idListe} className="famille-filtre__outils" hidden={!ouverte}>
              {f.outils.map((o) => (
                <CaseFiltre
                  key={o}
                  label={o}
                  nombre={compterOutil(o)}
                  checked={cochee || outilCoche(o)}
                  onChange={() => onOutil(o)}
                />
              ))}
            </div>
          </div>
        );
      })}
    </GroupeFiltres>
  );
}
