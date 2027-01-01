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
            Des logiciels pour Windows, proposés en version portable, en installeur
            ou via le Microsoft Store. Vos données restent sur votre machine : aucun
            compte, aucune télémétrie, aucune publicité.
          </p>
        </header>

        <Catalogue />
      </main>
    </Layout>
  );
}
