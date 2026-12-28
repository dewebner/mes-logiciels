import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

const SOFTWARE = [
  {
    slug: 'mediaftp',
    name: 'MediaFTP',
    badge: 'Windows 10/11',
    description:
      'Médiacenter pour Windows : connectez votre serveur FTP/FTPS et lisez vos vidéos, musiques et images en streaming, sans les télécharger en entier.',
    docsHref: '/docs/mediaftp',
    repoHref: 'https://github.com/dewebner/MediaFTP',
  },
];

export default function Home(): ReactNode {
  return (
    <Layout
      title="Dewebner — Mes logiciels pour Windows"
      description="Catalogue sobre des logiciels personnels publiés par Dewebner."
    >
      <main>
        {/* Hero sobre */}
        <section className="site-hero">
          <h1 className="site-hero__title">Mes logiciels pour Windows</h1>
          <p className="site-hero__subtitle">
            Une sélection de petits logiciels personnels, simples et utiles,
            publiés en open source. Aucun tracker, aucune télémétrie — tout est
            stocké localement sur votre machine.
          </p>
          <div className="site-hero__actions">
            <Link className="button button--primary button--lg" to={useBaseUrl('/logiciels')}>
              Voir les logiciels
            </Link>
            <Link
              className="button button--secondary button--lg"
              to={useBaseUrl('/blog')}
            >
              Lire les actualités
            </Link>
          </div>
        </section>

        {/* Section logiciels à la une */}
        <section className="container" style={{paddingBottom: '3rem'}}>
          <div className="section--soft">
            <h2 className="section__title">Logiciels à la une</h2>
            <div className="software-grid">
              {SOFTWARE.map((s) => (
                <Link key={s.slug} className="software-card" to={s.docsHref}>
                  <span className="software-card__badge">{s.badge}</span>
                  <h3 className="software-card__title">{s.name}</h3>
                  <p className="software-card__description">{s.description}</p>
                  <div className="software-card__meta">
                    <span>Open source</span>
                    <span className="software-card__link">En savoir plus →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
