/**
 * ⚠️ CONTENU D'EXEMPLE — remplace les textes, chiffres, rôles et liens par tes vrais projets.
 * Pour utiliser de vraies captures : mets-les dans /public/projects/ et renseigne `image`
 * (ex. image: "/projects/pulse-analytics.png"). Sans `image`, une illustration est dessinée.
 */

export type ProjectCategory = "saas" | "mobile" | "ecommerce" | "infra";
export type ProjectVisualKind = "dashboard" | "phones" | "store" | "network";

export type Project = {
  slug: string;
  index: string;
  tag: string;
  title: string;
  category: ProjectCategory;
  description: string;
  award?: string;
  role: string;
  duration: string;
  year: string;
  stack: string[];
  stats: { value: string; label: string }[];
  challenge: string;
  solution: string;
  solutionPoints: string[];
  result: string;
  /** Adresse affichée dans la fausse fenêtre de navigateur */
  url: string;
  link?: string;
  code?: string;
  image?: string;
  visual: ProjectVisualKind;
};

export const projectFilters = [
  { id: "all", label: "Tous" },
  { id: "saas", label: "SaaS" },
  { id: "mobile", label: "Mobile" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "infra", label: "Infra" },
] as const;

export const projects: Project[] = [
  {
    slug: "pulse-analytics",
    index: "01",
    tag: "Projet client · Studio Lagune",
    title: "Pulse Analytics",
    category: "saas",
    description: "Plateforme d'analyse temps réel pour équipes produit.",
    award: "Produit de l'année — AfricArena 2026",
    role: "Lead technique",
    duration: "6 mois",
    year: "2026",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Tailwind"],
    stats: [
      { value: "12M", label: "Événements / jour" },
      { value: "<80ms", label: "Temps de réponse" },
    ],
    challenge:
      "Les équipes produit attendaient des heures pour obtenir leurs rapports : les données étaient dispersées dans plusieurs outils et les requêtes saturaient la base.",
    solution:
      "Tableau de bord temps réel qui agrège des millions d'événements par jour. Architecture orientée événements, graphiques interactifs et rapports partageables.",
    solutionPoints: [
      "Pipeline d'ingestion orienté événements avec files Redis et agrégations incrémentales.",
      "Graphiques interactifs rendus côté client avec filtres instantanés.",
      "Rapports partageables par lien, avec droits d'accès par équipe.",
    ],
    result:
      "Les rapports s'affichent en moins de 80 ms et l'équipe client a supprimé trois outils payants.",
    url: "pulse-analytics.app",
    link: "#",
    code: "#",
    visual: "dashboard",
  },
  {
    slug: "wari-pay",
    index: "02",
    tag: "Startup fintech",
    title: "Wari Pay",
    category: "mobile",
    description: "Application de paiement mobile pour l'Afrique de l'Ouest.",
    role: "Développeur mobile",
    duration: "4 mois",
    year: "2025",
    stack: ["React Native", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    stats: [
      { value: "40k+", label: "Utilisateurs" },
      { value: "4.8★", label: "Note store" },
    ],
    challenge:
      "Les paiements mobiles étaient lents et peu fiables dans les zones à faible connexion, ce qui freinait l'adoption chez les commerçants.",
    solution:
      "Une application pensée hors-ligne d'abord : les transactions sont mises en file localement puis synchronisées dès que le réseau revient.",
    solutionPoints: [
      "File de transactions locale avec reprise automatique en cas de coupure.",
      "Interface simple pour envoyer, recevoir et suivre ses paiements.",
      "API sécurisée avec double validation pour les montants sensibles.",
    ],
    result:
      "Les commerçants encaissent même sans réseau stable, et la note de l'application dépasse 4,8 sur les stores.",
    url: "wari-pay.app",
    link: "#",
    code: "#",
    visual: "phones",
  },
  {
    slug: "atelier-kente",
    index: "03",
    tag: "Projet freelance",
    title: "Atelier Kente",
    category: "ecommerce",
    description: "Boutique en ligne pour un atelier de tissus et d'artisanat.",
    role: "Développeur web",
    duration: "2 mois",
    year: "2025",
    stack: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
    stats: [
      { value: "+120%", label: "Ventes en ligne" },
      { value: "1,8 s", label: "Chargement" },
    ],
    challenge:
      "L'atelier vendait uniquement en boutique et sur les réseaux sociaux, sans catalogue clair ni paiement en ligne.",
    solution:
      "Une boutique rapide et soignée qui met les tissus en valeur, avec un catalogue facile à tenir à jour par l'équipe.",
    solutionPoints: [
      "Catalogue avec filtres par motif, couleur et usage.",
      "Paiement en ligne et suivi des commandes.",
      "Interface d'administration pour gérer les produits sans coder.",
    ],
    result:
      "Les ventes en ligne ont plus que doublé dès les premiers mois, avec des clients dans toute la sous-région.",
    url: "atelier-kente.com",
    link: "#",
    visual: "store",
  },
  {
    slug: "nodeflow-api",
    index: "04",
    tag: "Projet open source",
    title: "Nodeflow API",
    category: "infra",
    description: "Moteur open source pour orchestrer des flux de données entre API.",
    role: "Créateur & mainteneur",
    duration: "En continu",
    year: "2026",
    stack: ["Go", "Docker", "GraphQL", "Redis"],
    stats: [
      { value: "1,2k", label: "Étoiles GitHub" },
      { value: "30+", label: "Contributeurs" },
    ],
    challenge:
      "Relier plusieurs services entre eux demandait beaucoup de code répétitif, difficile à tester et à faire évoluer.",
    solution:
      "Un moteur léger qui décrit les flux de données de façon déclarative et les exécute de manière fiable, avec des traces claires.",
    solutionPoints: [
      "Définition des flux en fichiers lisibles, versionnés avec le code.",
      "Exécution en parallèle avec reprise sur erreur.",
      "Traces et métriques prêtes à brancher sur ton outil de supervision.",
    ],
    result:
      "Le projet est utilisé par des équipes qui ont divisé par trois le code d'intégration à maintenir.",
    url: "github.com/nodeflow",
    link: "#",
    code: "#",
    visual: "network",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}