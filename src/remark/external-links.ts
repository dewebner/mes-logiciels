/**
 * Plugin Remark local : ouvre dans un nouvel onglet tous les liens Markdown
 * qui pointent vers un site externe.
 *
 * Docusaurus rend les liens Markdown `[texte](https://...)` en simples
 * balises `<a href>` sans attribut `target` : ils remplacent l'onglet courant
 * et l'utilisateur perd la page qu'il était en train de lire.
 *
 * Ce plugin ajoute `target="_blank"` et `rel="noopener noreferrer"` sur les
 * noeuds `link` dont l'URL est absolue. Les liens internes (`/docs/...`,
 * `./autre.md`, `#ancre`) ne sont pas modifiés.
 */

const URL_EXTERNE = /^([a-z][a-z0-9+.-]*:|\/\/)/i;

type Noeud = {
  type?: string;
  url?: string;
  data?: {hProperties?: Record<string, unknown>};
  children?: Noeud[];
};

function estExterne(url: string): boolean {
  return URL_EXTERNE.test(url);
}

function parcourir(noeud: Noeud): void {
  if (!noeud || typeof noeud !== 'object') {
    return;
  }

  if (noeud.type === 'link' && typeof noeud.url === 'string' && estExterne(noeud.url)) {
    noeud.data = noeud.data ?? {};
    noeud.data.hProperties = {
      ...(noeud.data.hProperties ?? {}),
      target: '_blank',
      rel: 'noopener noreferrer',
    };
  }

  if (Array.isArray(noeud.children)) {
    noeud.children.forEach(parcourir);
  }
}

export default function remarkExternalLinks() {
  return (arbre: Noeud): void => {
    parcourir(arbre);
  };
}
