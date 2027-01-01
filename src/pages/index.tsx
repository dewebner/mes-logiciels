import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Catalogue from '../components/Catalogue';

export default function Home(): ReactNode {
  return (
    <Layout title="Mes logiciels pour Windows" description="Les logiciels Windows développés par Jean-Jacques.">
      <main>
        <section className="hero-dw">
          <div className="container">
            <h1>Les logiciels de Jean-Jacques</h1>
            <p>Des logiciels pour Windows, avec vos données qui restent sur votre machine.</p>
            <Link
              className="button button--lg hero-dw__primary"
              href="https://github.com/dewebner"
              target="_blank"
              rel="noopener noreferrer"
            >
              Voir mon GitHub
            </Link>
          </div>
        </section>
        <section className="container vitrine">
          <h2>Mes logiciels</h2>
          <Catalogue showGallery={false} />
        </section>
      </main>
    </Layout>
  );
}
