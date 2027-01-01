/**
 * Catalogue des logiciels publiés.
 *
 * Pour ajouter un logiciel, copiez un bloc { … } et changez ses valeurs.
 *   - `image`   : capture d'écran principale (affichée en grand à gauche)
 *   - `images`  : captures supplémentaires (facultatif) : vignettes de la galerie
 *   - `sources` : points de téléchargement (Microsoft Store, GitHub, etc.)
 */
export type Source = {
  label: string;
  href: string;
  icon: string;
  kind: 'primary' | 'secondary';
};

export type Logiciel = {
  name: string;
  system: string;
  description: string;
  logo: string;
  image: string;
  images?: {src: string; alt: string}[];
  sources: Source[];
  docs: string;
  /** Bandeau d'information (projet en cours, indisponible, etc.). */
  statut?: {label: string; detail: string};
};

export const LOGICIELS: Logiciel[] = [
  {
    name: 'MediaFTP v1.3.8',
    system: 'Windows 10/11',
    description:
      'Médiacenter pour lire les vidéos, musiques et images de votre serveur FTP ou FTPS.',
    logo: '/img/logo-mediaftp.png',
    image: '/img/mediaftp-bibliotheque.jpg',
    sources: [
      {
        label: 'Microsoft Store',
        href: 'ms-windows-store://pdp/?productid=9N0B6B407HW2',
        icon: '/img/microsoft-store.svg',
        kind: 'primary',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/dewebner/MediaFTP/releases/latest',
        icon: '/img/github.svg',
        kind: 'secondary',
      },
    ],
    docs: '/docs/mediaftp',
  },
  {
    name: 'JobTrace v1.0.1',
    system: 'Windows 10/11 · PWA',
    description:
      'Logiciel gratuit de suivi de recherche d’emploi : candidatures, contacts, relances et courriers, tout reste sur votre machine.',
    logo: '/img/jobtrace-logo.png',
    image: '/img/jobtrace-1-tableau-de-bord.png',
    images: [
      {
        src: '/img/jobtrace-2-candidatures.png',
        alt: 'Onglet Candidatures : liste des candidatures, filtres par statut et recherche',
      },
      {
        src: '/img/jobtrace-3-contacts-relances.png',
        alt: 'Onglet Contacts et relances : historique par agence et bouton « Relance faite »',
      },
      {
        src: '/img/jobtrace-4-entreprises-demarchees.png',
        alt: 'Onglet Entreprises démarchées : synthèse et exports Excel, CSV et PDF',
      },
      {
        src: '/img/jobtrace-5-courriers.png',
        alt: 'Onglet Courriers : modèle de lettre pré-rempli et export Word ou PDF',
      },
    ],
    sources: [
      {
        label: 'GitHub',
        href: 'https://github.com/dewebner/JobTrace/releases/latest',
        icon: '/img/github.svg',
        kind: 'primary',
      },
    ],
    docs: '/docs/jobtrace',
  },
  {
    name: 'PrépaLive',
    system: 'Windows 10/11 · éditions VP et VM',
    description:
      'Logiciel de logistique de préparation de commandes, en français : bons de préparation, palettes, zones, quais et journal, en direct dans un simple dossier partagé.',
    logo: '/img/prepalive-logo.png',
    image: '/img/prepalive-1-tableau-de-bord.png',
    images: [
      {
        src: '/img/prepalive-2-preparations-atelier.png',
        alt: 'Écran Préparations de l’édition VP : les catégories PRECH, APPUIS et DECO, les palettes et les boutons « Je prends »',
      },
      {
        src: '/img/prepalive-3-bon-de-preparation.png',
        alt: 'Bon de préparation détaillé : palettes par catégorie, zone de stockage et préparateurs affectés',
      },
      {
        src: '/img/prepalive-4-livraisons-quais.png',
        alt: 'Écran Livraisons & quais : camions, heures de chargement, durée et cariste',
      },
      {
        src: '/img/prepalive-5-journal.png',
        alt: 'Écran Journal : qui a fait quoi, sur quel poste et sur quelle machine',
      },
      {
        src: '/img/prepalive-6-reglages.png',
        alt: 'Écran Réglages : mode d’accès au dépôt, équipe, zones, quais et catégories',
      },
    ],
    sources: [],
    docs: '/docs/prepalive',
    statut: {
      label: 'En développement, pas encore distribué',
      detail:
        'Le projet existe seulement sur mon poste de développement. Le portage pour PrépaLive VP et PrépaLive VM est en cours : aucune version downloadable n’est publiée pour le moment.',
    },
  },
  {
    name: 'Solio v1.0.0',
    system: 'Windows 10/11',
    description:
      'Logiciel de gestion pour entrepreneur individuel : clients, devis, factures, dépenses, échéances URSSAF et revenus de plateforme.',
    logo: '/img/solio-logo.png',
    image: '/img/solio-1-tableau-de-bord.png',
    images: [
      {
        src: '/img/solio-2-clients.png',
        alt: 'Liste des clients particuliers, professionnels avec SIRET, et clients étrangers',
      },
      {
        src: '/img/solio-4-factures.png',
        alt: 'Liste des factures avec statut d’encaissement et obligation de facturation électronique',
      },
      {
        src: '/img/solio-6-echeances-urssaf.png',
        alt: 'Échéancier fiscal et social avec les déclarations de chiffre d’affaires',
      },
      {
        src: '/img/solio-7-revenus.png',
        alt: 'Revenus de plateforme par service, après frais et retenue',
      },
    ],
    sources: [
      {
        label: 'GitHub',
        href: 'https://github.com/dewebner/solio',
        icon: '/img/github.svg',
        kind: 'primary',
      },
    ],
    docs: '/docs/solio',
    statut: {
      label: 'Première version en cours de publication',
      detail:
        'Les installeurs Windows (portable, MSI et NSIS) sont prêts et attendent la publication de la release GitHub. La version Microsoft Store n’est pas encore disponible.',
    },
  },
];
