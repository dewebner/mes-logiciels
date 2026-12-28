import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const RELEASES = 'https://github.com/dewebner/MediaFTP/releases/latest';

const FILES = [
  {name: 'Vacances à la mer.mp4', type: 'Vidéo'},
  {name: 'Concert en direct.flac', type: 'Musique'},
  {name: 'Album photo', type: 'Images'},
];

const FEATURES = [
  ['Sans tout télécharger', 'Vos vidéos et musiques sont lues en streaming depuis votre serveur FTP ou FTPS.'],
  ['Vous reprenez où vous étiez', 'Reprise de lecture, historique, favoris et liste de lecture.'],
  ['Vos données restent chez vous', 'Aucun tracker, et les mots de passe sont chiffrés par Windows.'],
];

export default function Home(): ReactNode {
  return (
    <Layout
      title="Mes logiciels pour Windows"
      description="MediaFTP et les logiciels Windows publiés par DeWebNer.">
      <main>
        <section className="hero-dw">
          <div className="container hero-dw__grid">
            <div>
              <h1>Vos médias sur FTP, lus comme s’ils étaient sur votre PC</h1>
              <p>MediaFTP est un médiacenter open source pour Windows 10 et 11.</p>
              <div className="hero-dw__actions">
                <Link className="button button--lg hero-dw__primary" href={RELEASES}>
                  Télécharger MediaFTP
                </Link>
                <Link className="button button--lg hero-dw__ghost" to="/docs/mediaftp">
                  Voir le fonctionnement
                </Link>
              </div>
            </div>

            <div className="player" role="img" aria-label="Illustration d’un lecteur parcourant un serveur FTP">
              <div className="player__bar">ftp://mon-serveur/medias</div>
              <ul>
                {FILES.map((f) => (
                  <li key={f.name}><span>{f.name}</span><small>{f.type}</small></li>
                ))}
              </ul>
              <div className="player__controls">
                <span className="player__play" />
                <span className="player__track"><i /></span>
              </div>
            </div>
          </div>
        </section>

        <section className="container features-dw">
          {FEATURES.map(([title, text]) => (
            <div key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          ))}
        </section>

        <section className="container more-dw">
          <p>Suivez les nouvelles versions et les prochains logiciels.</p>
          <Link className="button button--secondary" to="/blog">Lire les actualités</Link>
        </section>
      </main>
    </Layout>
  );
}
