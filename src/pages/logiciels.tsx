import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

type Software = {
  slug: string;
  name: string;
  badge: string;
  description: string;
  version?: string;
  docsHref: string;
  repoHref: string;
  releasesHref?: string;
};

const SOFTWARE: Software[] = [
  {
    slug: 'mediaftp',
    name: 'MediaFTP',
    badge: 'Windows 10/11',
    description:
      'Médiacenter pour Windows : connectez votre serveur FTP ou FTPS et lisez vos vidéos, musiques et images en streaming, sans les télécharger en entier.',
    version: '1.0.0',
    docsHref: '/docs/mediaftp',
    repoHref: 'https://github.com/dewebner/MediaFTP',
    releasesHref: 'https://github.com/dewebner/MediaFTP/releases',
  },
];

export default function Logiciels(): ReactNode {
  return (
    <Layout
      title="Logiciels"
      description="Catalogue des logiciels publiés par Dewebner."
    >
      <main className="container" style={{padding: '3rem 1rem'}}>
        <header style={{marginBottom: '2rem', textAlign: 'center'}}>
          <h1 style={{marginBottom: '0.5rem'}}>Logiciels</h1>
          <p style={{color: 'var(--site-color-text-muted)', maxWidth: 600, margin: '0 auto'}}>
            Chaque logiciel est publié en open source sur GitHub. Aucun service
            tiers, aucune télémétrie. Les données restent sur votre machine.
          </p>
        </header>

        <div className="software-grid">
          {SOFTWARE.map((s) => (
            <article key={s.slug} className="software-card">
              <span className="software-card__badge">{s.badge}</span>
              <h2 className="software-card__title">{s.name}</h2>
              {s.version && (
                <p style={{color: 'var(--site-color-text-muted)', margin: '0 0 0.75rem', fontSize: '0.85rem'}}>
                  Version {s.version}
                </p>
              )}
              <p className="software-card__description">{s.description}</p>
              <div className="software-card__meta">
                <span>Open source</span>
                <span style={{display: 'flex', gap: '0.75rem'}}>
                  <Link to={s.docsHref} className="software-card__link">
                    Documentation
                  </Link>
                  <a href={s.repoHref} className="software-card__link" target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                </span>
              </div>
            </article>
          ))}
        </div>
      </main>
    </Layout>
  );
}
