import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import remarkExternalLinks from './src/remark/external-links';

const siteUrl = process.env.SITE_URL || 'https://dewebner-mes-logiciels.wasmer.app';

const config: Config = {
  title: 'DeWebNer',
  tagline: 'Mes logiciels pour Windows',
  favicon: 'img/favicon.ico',
  url: siteUrl,
  baseUrl: '/',
  organizationName: 'dewebner',
  projectName: 'mes-logiciels',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',
  i18n: {defaultLocale: 'fr', locales: ['fr']},
  presets: [['classic', {
    // remarkExternalLinks : tout lien Markdown externe s'ouvre dans un nouvel onglet
    docs: {sidebarPath: './sidebars.ts', remarkPlugins: [remarkExternalLinks]},
    // Le blog a été retiré du site
    blog: false,
    sitemap: {},
    theme: {customCss: './src/css/custom.css'},
  } satisfies Preset.Options]],
  themeConfig: {
    colorMode: {defaultMode: 'light', disableSwitch: true, respectPrefersColorScheme: false},
    navbar: {
      title: 'DeWebNer',
      logo: undefined,
      items: [
        {to: '/logiciels', label: 'Logiciels', position: 'left'},
        {to: '/confidentialite', label: 'Confidentialité', position: 'left'},
        {
          href: 'https://github.com/dewebner',
          label: 'GitHub',
          position: 'right',
          target: '_blank',
        },
      ],
    },
    footer: {
      links: [
        {
          title: 'Explorer',
          items: [
            {label: 'Logiciels', to: '/logiciels'},
            {label: 'Confidentialité', to: '/confidentialite'},
            {label: 'GitHub', href: 'https://github.com/dewebner', target: '_blank'},
          ],
        },
      ],
      copyright: `Les logiciels de Jean-Jacques. Site créé avec Docusaurus, hébergé sur Wasmer Edge.`,
    },
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
  } satisfies Preset.ThemeConfig,
};

export default config;
