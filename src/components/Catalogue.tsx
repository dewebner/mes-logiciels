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

/**
 * Un lien est externe dès qu'il contient un protocole (https://, mais aussi
 * ms-windows-store://). Ces liens s'ouvrent tous dans un nouvel onglet : le
 * lien Microsoft Store ouvrirait sinon le Store dans l'onglet courant et
 * ferait perdre la page du site.
 */
const estLienExterne = (href: string): boolean => /^[a-z][a-z0-9+.-]*:/i.test(href);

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
            {l.statut && (
              <p className="fiche__statut">
                <strong>{l.statut.label}</strong>
                <span>{l.statut.detail}</span>
              </p>
            )}
            <div className="hero-dw__actions">
              {l.sources.map((s) => (
                <a
                  key={s.href}
                  className={
                    s.kind === 'primary' ? 'button button--primary' : 'button button--secondary'
                  }
                  href={s.href}
                  {...(estLienExterne(s.href)
                    ? {target: '_blank', rel: 'noopener noreferrer'}
                    : {})}
                >
                  <img src={withBaseUrl(s.icon)} alt="" width="18" height="18" />
                  {s.label}
                </a>
              ))}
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
