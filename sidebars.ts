import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

/**
 * Sidebar des pages de documentation.
 * Pour ajouter un nouveau logiciel, ajoutez son identifiant ici.
 * (Voir `docs/<slug>.mdx` : `id` du front-matter.)
 */
const sidebars: SidebarsConfig = {
  logicielsSidebar: ['mediaftp', 'jobtrace', 'prepalive', 'solio'],
};

export default sidebars;
