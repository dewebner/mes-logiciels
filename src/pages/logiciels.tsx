import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Catalogue from '../components/Catalogue';

export default function Logiciels(): ReactNode {
  return (
    <Layout
      title="Logiciels"
      description="Catalogue des logiciels publiés par Jean-Jacques."
    >
      <main className="container" style={{padding: '3rem 1rem'}}>
        <header style={{marginBottom: '2rem', textAlign: 'center'}}>
          <h1 style={{marginBottom: '0.5rem'}}>Logiciels</h1>
          <p style={{color: 'var(--site-color-text-muted)', maxWidth: 600, margin: '0 auto'}}>
            Chaque logiciel est publié en open source sur GitHub. Aucun service
            tiers, aucune télémétrie. Les données restent sur votre machine.
          </p>
        </header>

        <Catalogue />
      </main>
    </Layout>
  );
}
