import useBrokenLinks from '@docusaurus/useBrokenLinks';
import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

type ProductPrivacy = {
  slug: string;
  name: string;
  intro: string;
  bullets: {label: string; text: string}[];
  link?: {label: string; href: string};
};

/**
 * Termes de confidentialité par produit.
 * Pour ajouter un nouveau produit, ajoutez un objet dans ce tableau :
 * - `slug` : identifiant URL-friendly
 * - `name` : nom affiché
 * - `intro` : phrase d'introduction de la section
 * - `bullets` : liste de points clairs (stockage, chiffrement, réseau, etc.)
 * - `link` : lien facultatif vers la documentation ou le dépôt
 */
const PRODUCTS: ProductPrivacy[] = [
  {
    slug: 'mediaftp',
    name: 'MediaFTP',
    intro:
      'MediaFTP est un logiciel Windows qui se connecte à votre propre serveur FTP ou FTPS pour y lire vos médias. Il est distribué gratuitement via le Microsoft Store et les versions releases publiées sur GitHub.',
    bullets: [
      {
        label: 'Stockage local uniquement',
        text:
          'Vos réglages, votre liste de serveurs, vos favoris et votre historique de lecture sont enregistrés dans le dossier `donnees/`, à côté du fichier `.exe`. Aucune de ces données n\'est envoyée vers un serveur tiers.',
      },
      {
        label: 'Identifiants chiffrés par Windows',
        text:
          'Vos identifiants de connexion FTP sont protégés via les mécanismes natifs de Windows (DPAPI). Le mot de passe n\'est jamais stocké en clair sur le disque.',
      },
      {
        label: 'Pas de télémétrie',
        text:
          'Le logiciel n\'envoie aucune donnée personnelle vers un serveur. Hormis les connexions vers les serveurs FTP/FTPS que vous avez configurés vous-même, la seule requête sortante est la recherche de mise à jour, adressée à GitHub.',
      },
      {
        label: 'Réseau : préférez FTPS',
        text:
          'Le protocole FTP simple n\'est pas chiffré : vos identifiants et fichiers transitent en clair sur le réseau. Utilisez FTPS (FTP over TLS) dès que possible, surtout sur un réseau non maîtrisé.',
      },
      {
        label: 'Dossier `donnees/`',
        text:
          'Ce dossier contient vos serveurs et votre historique : ne le partagez pas, ne le synchronisez pas sur un service cloud public sans l\'avoir chiffré vous-même au préalable.',
      },
    ],
    link: {
      label: 'Voir la documentation de MediaFTP',
      href: '/docs/mediaftp',
    },
  },
  {
    slug: 'jobtrace',
    name: 'JobTrace',
    intro:
      'JobTrace est un logiciel gratuit de suivi de recherche d\'emploi (candidatures, contacts, relances, courriers). Il fonctionne hors ligne : vos données ne sont jamais envoyées vers un serveur, aucun compte n\'est nécessaire et aucun traceur n\'est présent. Il est distribué gratuitement via les versions releases publiées sur GitHub.',
    bullets: [
      {
        label: 'Stockage local uniquement',
        text:
          'Vos candidatures, contacts, relances, courriers et modèles de lettres sont enregistrés sur votre appareil : `donnees\\jobtrace.json` à côté de l\'exécutable en version portable, `%APPDATA%\\JobTrace\\donnees\\` en version installée, `%LOCALAPPDATA%\\JobTrace\\donnees\\` en version Microsoft Store, et le stockage local du navigateur (IndexedDB) en version PWA.',
      },
      {
        label: 'Pas de télémétrie, pas de compte',
        text:
          'Le logiciel n\'envoie rien sur un serveur et ne demande ni compte ni adresse e-mail. Sur les versions Windows portable et installée, la seule connexion sortante est la recherche facultative de mise à jour, adressée à l\'API GitHub (`api.github.com/repos/dewebner/JobTrace`) : elle est désactivable dans les réglages et ne contient aucune information personnelle. Dans la version Microsoft Store, aucune requête réseau n\'est effectuée : les mises à jour sont gérées par le Store. Le logiciel ne se connecte à aucun site d\'emploi ni à aucun organisme.',
      },
      {
        label: 'Vos coordonnées restent locales',
        text:
          'Nom, adresse, téléphone, e-mail et identifiant France Travail que vous saisissez dans les réglages servent uniquement à imprimer vos propres courriers et exports. Ils restent dans le fichier de données local et ne sont jamais transmis.',
      },
      {
        label: 'Aucune reconnexion à un service externe',
        text:
          'Le logiciel ne se connecte pas aux portails de recrutement, aux agences ou à France Travail. Les importations se font depuis vos propres fichiers (Excel, CSV, JSON) et les exports sont écrits sur votre disque ou dans votre presse-papiers.',
      },
      {
        label: 'Sauvegarde à vous',
        text:
          'Vos données vous appartiennent : exportez régulièrement une sauvegarde JSON depuis l\'écran « Import, réglages & sauvegarde ». Ce fichier contient l\'ensemble de vos données : ne le confiez pas et ne le partagez pas. En cas de perte de l\'ordinateur, c\'est la seule façon de retrouver votre suivi.',
      },
      {
        label: 'Captures d\'écran du site',
        text:
          'Les captures d\'écran publiées sur ce site utilisent des données de démonstration entièrement fictives : noms, entreprises, numéros de téléphone et dates ont été remplacés. Aucune information personnelle réelle n\'y figure.',
      },
    ],
    link: {
      label: 'Voir la documentation de JobTrace',
      href: '/docs/jobtrace',
    },
  },
  {
    slug: 'prepalive',
    name: 'PrépaLive',
    intro:
      'PrépaLive est un logiciel de logistique de préparation de commandes, prévu pour fonctionner avec un simple dossier partagé (partage Windows, disque réseau ou dossier synchronisé). Aucune version n\'est publiée pour le moment : le projet existe seulement sur le poste de développement de l\'auteur, et le portage pour les deux exécutables (PrépaLive VP et PrépaLive VM) est en cours. Les règles ci-dessous décrivent le comportement du logiciel tel qu\'il est écrit.',
    bullets: [
      {
        label: 'Stockage dans le dossier que vous choisissez',
        text:
          'Les bons de préparation, les livraisons, l\'équipe, le journal et les réglages sont écrits dans le dossier du dépôt que vous désignez : un fichier JSON par bon de préparation, un par livraison, un par collaborateur, un par jour de journal, plus `reglages.json`. Un second mode, « poste seul », garde tout dans le navigateur (IndexedDB) sur ce poste.',
      },
      {
        label: 'Aucun serveur, aucune donnée envoyée',
        text:
          'Le logiciel ne fait transiter vos données par aucun serveur : il lit et écrit directement les fichiers du dossier que vous avez choisi, sur votre réseau ou votre disque. Aucune connexion sortante n\'est établie, en dehors de votre propre partage ou de votre dossier synchronisé.',
      },
      {
        label: 'Identité de poste conservée sur le PC',
        text:
          'Le nom de la machine, l\'identifiant du poste de travail et la personne connectée sont mémorisés dans le navigateur ou dans les réglages du poste. Ils ne sont jamais écrits dans le dossier partagé, qui ne contient donc que les données de l\'atelier (bons, livraisons, équipe, journal).',
      },
      {
        label: 'Le journal est une donnée sensible',
        text:
          'Pour chaque action, le journal enregistre une personne, une machine, une édition, un rôle, une action, une cible et une heure. C\'est une trace d\'activité à traiter comme telle : elle reste dans votre dossier et disparaît avec lui.',
      },
      {
        label: 'Captures d\'écran du site',
        text:
          'Les captures publiées sur ce site proviennent d\'un jeu de démonstration entièrement fictif : clients, transporteurs, plaques, collaborateurs, identifiants de poste et de machine ont été inventés. Aucun dossier de dépôt réel et aucun nom de machine réel n\'y figure.',
      },
    ],
    link: {
      label: 'Voir la documentation de PrépaLive',
      href: '/docs/prepalive',
    },
  },
  {
    slug: 'solio',
    name: 'Solio',
    intro:
      'Solio est un logiciel de gestion pour entrepreneur individuel (clients, devis, factures, dépenses, échéances URSSAF, revenus de plateforme). Il fonctionne entièrement hors ligne : aucun compte, aucun serveur, aucune télémétrie. Vos données financières et vos données clients restent sur votre poste.',
    bullets: [
      {
        label: 'Stockage local uniquement',
        text:
          'Vos clients, devis, factures, dépenses, échéances, revenus et réglages sont enregistrés sur votre poste : dossier `solio-data\\` à côté de l\'exécutable en version portable, données de l\'application Windows en version installée ou sur le Microsoft Store, et stockage local du navigateur (IndexedDB) en version web.',
      },
      {
        label: 'Aucun envoi, aucun compte',
        text:
          'Le logiciel ne crée aucun compte, ne demande aucune adresse e-mail et n\'envoie rien à un serveur. La seule requête sortante est la vérification de mise à jour, adressée à GitHub (`github.com/dewebner/solio/releases/latest/download/latest.json`), avec vérification de la signature du manifeste.',
      },
      {
        label: 'Vos données clients sont sensibles',
        text:
          'SIRET, adresses, téléphones, e-mails, chiffre d\'affaires et documents de facturation sont stockés en clair dans les données locales. Exportez régulièrement une sauvegarde JSON : ce fichier contient l\'ensemble de vos données, ne le partagez pas et ne le mettez pas dans un espace de stockage public.',
      },
      {
        label: 'Sauvegarde à vous, en local',
        text:
          'La sauvegarde JSON et la restauration se font depuis l\'écran Réglages, sur votre poste. Aucun espace de stockage en ligne, aucune synchronisation cloud et aucun partage en réseau ne sont proposés : la conservation de vos données vous appartient.',
      },
      {
        label: 'Exports sur votre disque',
        text:
          'Les exports CSV, JSON et le document de facture imprimable sont écrits par votre navigateur ou par l\'application, à l\'emplacement que vous choisissez. Les fichiers contiennent les mêmes informations que les données locales.',
      },
      {
        label: 'Captures d\'écran du site',
        text:
          'Les captures publiées sur ce site proviennent du mode démonstration de Solio, avec un jeu de données entièrement fictif : entreprises, SIRET, adresses, téléphones et e-mails ont été inventés. Aucun client réel n\'y figure.',
      },
    ],
    link: {
      label: 'Voir la documentation de Solio',
      href: '/docs/solio',
    },
  },
];

export default function Confidentialite(): ReactNode {
  const brokenLinks = useBrokenLinks();
  PRODUCTS.forEach((p) => brokenLinks.collectAnchor(p.slug));
  return (
    <Layout
      title="Confidentialité"
      description="Politique de confidentialité du site et de chaque logiciel publié par Jean-Jacques."
    >
      <main className="container" style={{padding: '3rem 1rem', maxWidth: 820}}>
        <header style={{marginBottom: '2rem'}}>
          <h1>Politique de confidentialité</h1>
          <p style={{color: 'var(--site-color-text-muted)', lineHeight: 1.6}}>
            Cette page décrit comment le site <strong>DeWebNer</strong> et
            chaque logiciel publié traitent vos données. La règle est simple :
            aucune donnée n'est collectée à des fins commerciales ou
            publicitaires.
          </p>
        </header>

        {/* Section site */}
        <section className="section--soft">
          <h2 className="section__title">Le site</h2>
          <ul style={{paddingLeft: '1.25rem', lineHeight: 1.7, margin: 0}}>
            <li>
              <strong>Aucun cookie de suivi.</strong> Le site n'utilise pas de
              cookies analytiques ou publicitaires (pas de Google Analytics, pas
              de Matomo, etc.).
            </li>
            <li>
              <strong>Hébergement :</strong> le site est servi en statique par
              Wasmer Edge. L'hébergeur peut, comme tout serveur HTTP, enregistrer
              des journaux techniques standards (adresse IP, requête, code de
              réponse) à des fins de débogage et de sécurité. Ces journaux ne
              sont pas exploités à des fins commerciales.
            </li>
            <li>
              <strong>Contenu :</strong> toutes les pages sont générées à partir
              de fichiers Markdown présents dans le code source ouvert du site.
            </li>
            <li>
              <strong>Contact :</strong> pour toute question concernant vos
              données, ouvrez une issue sur le dépôt GitHub&nbsp;
              <a
                href="https://github.com/dewebner/mes-logiciels"
                target="_blank"
                rel="noopener noreferrer"
              >
                dewebner/mes-logiciels
              </a>.
            </li>
          </ul>
        </section>

        {/* Sections par produit */}
        <section style={{marginTop: '2rem'}}>
          <h2 className="section__title">Par logiciel</h2>
          <p style={{color: 'var(--site-color-text-muted)', marginBottom: '1.5rem'}}>
            Chaque logiciel a sa propre politique. La liste s'enrichit au fur et à
            mesure des publications.
          </p>

          {PRODUCTS.map((p) => (
            <article
              key={p.slug}
              id={p.slug}
              className="section--soft"
              style={{marginBottom: '1rem'}}
            >
              <h3 style={{marginTop: 0, marginBottom: '0.75rem'}}>{p.name}</h3>
              <p style={{color: 'var(--site-color-text-muted)', lineHeight: 1.6}}>
                {p.intro}
              </p>
              <dl style={{margin: 0}}>
                {p.bullets.map((b) => (
                  <div key={b.label} style={{marginBottom: '0.85rem'}}>
                    <dt style={{fontWeight: 600, color: 'var(--site-color-text)'}}>
                      {b.label}
                    </dt>
                    <dd
                      style={{
                        margin: '0.25rem 0 0',
                        color: 'var(--site-color-text-muted)',
                        lineHeight: 1.6,
                      }}
                    >
                      {b.text}
                    </dd>
                  </div>
                ))}
              </dl>
              {p.link && (
                <p style={{marginTop: '1rem', marginBottom: 0}}>
                  <Link to={p.link.href}>{p.link.label} →</Link>
                </p>
              )}
            </article>
          ))}
        </section>

        <footer style={{marginTop: '2.5rem', fontSize: '0.85rem', color: 'var(--site-color-text-muted)'}}>
          Dernière mise à jour : décembre 2026.
        </footer>
      </main>
    </Layout>
  );
}
