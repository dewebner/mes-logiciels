import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import {LOGICIELS} from '../logiciels-data';

type CatalogueProps = {
  /**
   * Affiche la galerie des captures supplémentaires sous la capture principale.
   * Sur l'accueil, on ne garde que la première capture : les autres sont
   * accessibles via le lien « En savoir plus » (page de documentation).
   */
  showGallery?: boolean;
};

export default function Catalogue({showGallery = true}: CatalogueProps): ReactNode {
  const {withBaseUrl} = useBaseUrlUtils();
  return (
    <div className="catalogue">
      {LOGICIELS.map((l) => (
        <article key={l.name} className="fiche">
          <div className="fiche__media">
            <img
              className="fiche__image"
              src={withBaseUrl(l.image)}
              alt={'Aperçu de ' + l.name}
              loading="lazy"
            />
            {showGallery && l.images && l.images.length > 0 && (
              <div className="captures">
                <p className="captures__titre">Captures d’écran</p>
                <div className="captures__grille">
                  {l.images.map((im) => (
                    <a
                      key={im.src}
                      className="captures__lien"
                      href={withBaseUrl(im.src)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={im.alt}
                    >
                      <img src={withBaseUrl(im.src)} alt={im.alt} loading="lazy" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="fiche__texte">
            <img src={withBaseUrl(l.logo)} alt="" width="56" height="56" />
            <h3>{l.name}</h3>
            <p>{l.description}</p>
            <p><small>{l.system}</small></p>
            <div className="hero-dw__actions">
              <Link className="button button--primary" href={l.download}>Télécharger</Link>
              <Link className="button button--secondary" to={l.docs}>En savoir plus</Link>
            </div>

            {l.images && l.images.length > 0 && (
              <p className="captures__note">
                Données de démonstration fictives : aucune information
                personnelle réelle n’apparaît sur ces captures.
              </p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
