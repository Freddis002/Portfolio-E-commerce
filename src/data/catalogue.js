import projets from "./projets.json";
import expertises from "./expertises.json";
import passions from "./passions.json";
import voyages from "./voyages.json";
import famillesOutils from "./familles-outils.json";

// Point d'accès unique aux éléments du catalogue (projets, expertises, passions)
export const elements = [...projets, ...expertises, ...passions];

// Infos par catégorie : segment d'URL, libellés, visuel par défaut
export const categories = {
  projet: { chemin: "projets", libelle: "Projet", pluriel: "Projets", code: "P", visuel: "Visuel projet" },
  expertise: { chemin: "expertises", libelle: "Expertise", pluriel: "Expertises", code: "E", visuel: "Illustration" },
  passion: { chemin: "passions", libelle: "Passion", pluriel: "Passions", code: "H", visuel: "Photo" },
};

export const contextes = {
  professionnel: "Professionnel",
  personnel: "Personnel",
};

export function trouverParSlug(categorie, slug) {
  return elements.find((e) => e.categorie === categorie && e.slug === slug);
}

/*
 * Lieux du Carnet de route (voyages.json). Ils ne font pas partie du catalogue
 * (ni filtres ni compteurs), mais on peut les ajouter à « Ma sélection » :
 * ils reçoivent donc les mêmes champs de base que les éléments (ref, titre…).
 */
export const CHEMIN_CARNET = "/passions/carnet-de-route";

export const lieux = voyages.map((l) => ({
  ...l,
  ref: l.id,
  titre: l.nom,
  categorie: "lieu",
  accroche: l.texte,
}));

export const typesLieu = { depart: "Départ", voyage: "Voyage" };

// « France · Normandie », « Irlande »
export function situationLieu(lieu) {
  return [lieu.pays, lieu.region].filter(Boolean).join(" · ");
}

export function trouverParRef(ref) {
  return elements.find((e) => e.ref === ref) ?? lieux.find((l) => l.ref === ref);
}

export function elementsDe(categorie) {
  return elements.filter((e) => e.categorie === categorie);
}

// URL de la fiche d'un élément, ex. /projets/mon-kit-solaire
// (un lieu s'ouvre dans le Carnet de route : /passions/carnet-de-route?lieu=L-03)
export function urlElement(element) {
  if (element.categorie === "lieu") return `${CHEMIN_CARNET}?lieu=${element.ref}`;
  return `/${categories[element.categorie].chemin}/${element.slug}`;
}

// « 4 » → « 04 » (compteurs en IBM Plex Mono)
export function deuxChiffres(n) {
  return String(n).padStart(2, "0");
}

/* ---------- Tri ---------- */

// Comparateurs élémentaires : vrai d'abord, puis nombre croissant (vide à la fin)
const vraiDabord = (cle) => (a, b) => Number(Boolean(cle(b))) - Number(Boolean(cle(a)));
const croissant = (cle) => (a, b) => (cle(a) ?? Infinity) - (cle(b) ?? Infinity);
// Année : plus récente d'abord ; « [AAAA] » (à compléter) ne compte pas
const annee = (e) => (/^\d{4}$/.test(e.annee ?? "") ? Number(e.annee) : null);
const anneeDecroissante = (a, b) => (annee(b) ?? -Infinity) - (annee(a) ?? -Infinity);

function enchainer(...comparateurs) {
  return (a, b) => {
    for (const c of comparateurs) {
      const r = c(a, b);
      if (r !== 0) return r;
    }
    return 0;
  };
}

const parOrdre = croissant((e) => e.ordre);

/**
 * Ordres de tri du catalogue :
 * - pertinence : badge TOP d'abord, puis l'ordre éditorial (champ « ordre »)
 * - recents : badge NOUVEAU, puis année décroissante, puis ordre
 * - demandes : classement (« Les plus demandées »), puis TOP, puis ordre
 */
export const tris = {
  pertinence: enchainer(vraiDabord((e) => e.badges?.top), parOrdre),
  recents: enchainer(vraiDabord((e) => e.badges?.nouveau), anneeDecroissante, parOrdre),
  demandes: enchainer(croissant((e) => e.classement), vraiDabord((e) => e.badges?.top), parOrdre),
};

export function trier(liste, tri = "pertinence") {
  return [...liste].sort(tris[tri] ?? tris.pertinence);
}

/* ---------- Filtres ---------- */

/**
 * Facettes du catalogue. Pour chacune :
 * - valeurs(e) : valeurs portées par un élément (tableau, vide si sans objet)
 * - options : toutes les valeurs possibles, dans l'ordre d'affichage
 * Une facette sans case cochée ne filtre rien. Avec des cases cochées,
 * seuls les éléments qui portent au moins une des valeurs restent
 * (ex. « Professionnel » coché → les passions, sans contexte, sortent).
 */
function valeursUniques(liste) {
  return [...new Set(liste)];
}

/* ---------- Familles d'outils (src/data/familles-outils.json) ---------- */

// Valeur réelle : pas une valeur à compléter entre crochets
const outilReel = (o) => typeof o === "string" && o !== "" && !o.startsWith("[");
const outilsUtilises = valeursUniques(elements.flatMap((e) => e.outils ?? []).filter(outilReel));

/**
 * Familles affichées dans les filtres : seulement les outils réellement
 * utilisés par au moins un élément, et une famille « Autres » (calculée) pour
 * tout outil absent des familles. Une famille vide n'est pas affichée.
 */
const classes = new Set(famillesOutils.flatMap((f) => f.outils));
export const familles = [
  ...famillesOutils.map((f) => ({ ...f, outils: f.outils.filter((o) => outilsUtilises.includes(o)) })),
  { id: "autres", libelle: "Autres", outils: outilsUtilises.filter((o) => !classes.has(o)) },
].filter((f) => f.outils.length > 0);

export const familleParId = (id) => familles.find((f) => f.id === id);
export const familleDeOutil = (outil) => familles.find((f) => f.outils.includes(outil));

/**
 * Outils réellement filtrés : ceux des familles cochées + les outils cochés
 * un par un. Un élément reste s'il possède au moins un de ces outils.
 */
export function outilsChoisis(famillesCochees, outilsCoches) {
  return valeursUniques([...famillesCochees.flatMap((id) => familleParId(id)?.outils ?? []), ...outilsCoches]);
}

/**
 * Cocher / décocher une famille ou un outil ; renvoie { famille, outil } normalisés :
 * - famille cochée = tous ses outils (ses outils cochés un par un sont retirés) ;
 * - décocher un outil d'une famille cochée = cocher ses autres outils ;
 * - cocher le dernier outil d'une famille = cocher la famille.
 */
export function basculerFamille(id, famille, outil) {
  const f = familleParId(id);
  if (famille.includes(id)) return { famille: famille.filter((x) => x !== id), outil };
  return { famille: [...famille, id], outil: outil.filter((o) => !f.outils.includes(o)) };
}

export function basculerOutil(o, famille, outil) {
  const f = familleDeOutil(o);
  if (f && famille.includes(f.id)) {
    return {
      famille: famille.filter((x) => x !== f.id),
      outil: [...outil, ...f.outils.filter((x) => x !== o)],
    };
  }
  if (outil.includes(o)) return { famille, outil: outil.filter((x) => x !== o) };
  const suivant = [...outil, o];
  if (f && f.outils.every((x) => suivant.includes(x))) {
    return { famille: [...famille, f.id], outil: suivant.filter((x) => !f.outils.includes(x)) };
  }
  return { famille, outil: suivant };
}

/**
 * Nombre d'éléments qui possèdent au moins un des outils donnés, compte tenu
 * des AUTRES filtres (catégorie, contexte, année).
 */
export function compterOutils(liste, filtres) {
  return elements.filter(
    (e) => correspond(e, filtres, "outil") && facettes.outil.valeurs(e).some((o) => liste.includes(o)),
  ).length;
}

export const facettes = {
  cat: {
    legende: "Catégorie",
    valeurs: (e) => [categories[e.categorie].chemin],
    options: Object.values(categories).map((c) => ({ valeur: c.chemin, label: c.pluriel })),
  },
  // Outils : affichés par familles (voir plus bas) ; les valeurs à compléter
  // (« [Outil 1] »…) ne sont ni des options, ni comptées
  outil: {
    legende: "Famille d'outils",
    valeurs: (e) => (e.outils ?? []).filter(outilReel),
    options: outilsUtilises.map((o) => ({ valeur: o, label: o })),
  },
  contexte: {
    legende: "Contexte",
    valeurs: (e) => (e.contexte ? [e.contexte] : []),
    options: Object.entries(contextes).map(([valeur, label]) => ({ valeur, label })),
  },
  annee: {
    legende: "Année",
    valeurs: (e) => (e.annee ? [e.annee] : []),
    options: valeursUniques(elements.map((e) => e.annee).filter(Boolean))
      .sort()
      .reverse()
      .map((a) => ({ valeur: a, label: a })),
  },
};

// filtres : { cat: ["projets"], outil: [], ... } — tableau vide = facette inactive
export function correspond(element, filtres, sauf) {
  return Object.entries(filtres).every(([cle, choisis]) => {
    if (cle === sauf || !choisis?.length) return true;
    return facettes[cle].valeurs(element).some((v) => choisis.includes(v));
  });
}

export function filtrer(liste, filtres) {
  return liste.filter((e) => correspond(e, filtres));
}

/**
 * Nombre de résultats pour chaque option, compte tenu des AUTRES facettes
 * (comportement habituel des boutiques : cocher une option ne fait pas
 * tomber à zéro les autres options de la même facette).
 */
export function compterOption(cle, valeur, filtres) {
  return elements.filter(
    (e) => correspond(e, filtres, cle) && facettes[cle].valeurs(e).includes(valeur),
  ).length;
}

/* ---------- Liens entre éléments (fiches) ---------- */

const refsLiees = (e) => [
  ...(e.liens?.projets ?? []),
  ...(e.liens?.expertises ?? []),
  ...(e.liens?.passions ?? []),
];

/**
 * Éléments liés à un élément, dans les deux sens : ceux qu'il cite dans
 * « liens », et ceux qui le citent (ex. SEO ← Mon Kit Solaire).
 * - categorie : pour ne garder qu'une catégorie (ex. "projet")
 */
export function elementsLies(element, categorie) {
  const refs = new Set(refsLiees(element));
  for (const e of elements) {
    if (refsLiees(e).includes(element.ref)) refs.add(e.ref);
  }
  refs.delete(element.ref);
  return elements.filter(
    (e) => refs.has(e.ref) && (!categorie || e.categorie === categorie),
  );
}

// Fiches précédente et suivante dans la catégorie (en boucle)
export function voisins(element) {
  const liste = elementsDe(element.categorie).sort((a, b) => a.ordre - b.ordre);
  const i = liste.findIndex((e) => e.ref === element.ref);
  return {
    precedent: liste[(i - 1 + liste.length) % liste.length],
    suivant: liste[(i + 1) % liste.length],
  };
}
