import { relative, resolve } from 'node:path';
import { defineConfig, runnerImport, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

type SeoModule = typeof import('./src/seo/staticPages');

const seoModulePath = '/src/seo/staticPages.ts';
const emptyRoot = '<div id="root"></div>';

/**
 * Adds structured data and a static, crawlable copy of the page text to every
 * public HTML entry. See src/seo/staticPages.ts for what is generated and why.
 *
 * The module is loaded through Vite at the moment an HTML file is transformed
 * rather than imported at the top of this file: a static import would make the
 * content files dependencies of the config, and every content edit would then
 * restart the dev server.
 */
function staticSeo(): Plugin {
  let root = __dirname;
  let buildModule: Promise<SeoModule> | undefined;

  const loadForBuild = () =>
    (buildModule ??= runnerImport<SeoModule>(resolve(root, `.${seoModulePath}`), {
      root,
      configFile: false,
      logLevel: 'error',
    }).then((result) => result.module));

  return {
    name: 'pesan-cinta-static-seo',
    configResolved(config) {
      root = config.root;
    },
    async generateBundle() {
      const seo = await loadForBuild();
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: seo.llmsTxt() });
    },
    transformIndexHtml: {
      order: 'pre',
      async handler(html, context) {
        const entry = relative(root, context.filename).split('\\').join('/');

        const seo: SeoModule = context.server
          ? ((await context.server.ssrLoadModule(seoModulePath)) as SeoModule)
          : await loadForBuild();

        const build = seo.staticPages[entry];
        if (!build) return html;

        if (!html.includes(emptyRoot)) {
          throw new Error(`[seo] ${entry} has no empty ${emptyRoot} to fill.`);
        }

        const page = build();
        const head = `${seo.staticContentHead}\n<script type="application/ld+json">${seo.serializeJsonLd(page.jsonLd)}</script>\n</head>`;
        // Replacer functions, so a "$" in the content is never read as a pattern.
        return html.replace(emptyRoot, () => `<div id="root">${page.html}</div>`).replace('</head>', () => head);
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticSeo()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        workshop: resolve(__dirname, 'the-inner-compass-workshop/index.html'),
        disconnectToReconnect: resolve(__dirname, 'disconnect-to-reconnect/index.html'),
        tuhanKenapaSaya: resolve(__dirname, 'tuhan-kenapa-saya/index.html'),
      },
    },
  },
});
