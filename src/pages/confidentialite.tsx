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
      'MediaFTP est un logiciel Windows qui se connecte à votre propre serveur FTP ou FTPS pour y lire vos médias. Le logiciel est open source : toutes les affirmations ci-dessous sont vérifiables dans le code publié sur GitHub.',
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
          'Le logiciel n\'établit aucune connexion sortante autre que vers les serveurs FTP/FTPS que vous avez configurés vous-même.',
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
];

export default function Confidentialite(): ReactNode {
  const brokenLinks = useBrokenLinks();
  PRODUCTS.forEach((p) => brokenLinks.collectAnchor(p.slug));
  return (
    <Layout
      title="Confidentialité"
      description="Politique de confidentialité du site et de chaque logiciel publié par Dewebner."
    >
      <main className="container" style={{padding: '3rem 1rem', maxWidth: 820}}>
        <header style={{marginBottom: '2rem'}}>
          <h1>Politique de confidentialité</h1>
          <p style={{color: 'var(--site-color-text-muted)', lineHeight: 1.6}}>
            Cette page décrit comment le site <strong>dewebner-mes-logiciels</strong> et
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
              <a href="https://github.com/dewebner/mes-logiciels">dewebner/mes-logiciels</a>.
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
