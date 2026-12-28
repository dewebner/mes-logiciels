import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import {LOGICIELS} from '../logiciels-data';

export default function Catalogue(): ReactNode {
  const {withBaseUrl} = useBaseUrlUtils();
  return (
    <div className="catalogue">
      {LOGICIELS.map((l) => (
        <article key={l.name} className="fiche">
          <img className="fiche__image" src={withBaseUrl(l.image)} alt={'Aperçu de ' + l.name} />
          <div className="fiche__texte">
            <img src={withBaseUrl(l.logo)} alt="" width="56" height="56" />
            <h3>{l.name}</h3>
            <p>{l.description}</p>
            <p><small>{l.system}</small></p>
            <div className="hero-dw__actions">
              <Link className="button button--primary" href={l.download}>Télécharger</Link>
              <Link className="button button--secondary" to={l.docs}>En savoir plus</Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
