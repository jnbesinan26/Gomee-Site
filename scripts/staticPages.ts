import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';

/**
 * Pages with a real address (/account-deletion/ and /privacy-policy/). The site itself uses hash
 * routes, for which the server only knows the home page. These are complete without JavaScript.
 */

// From the root of the repository, where every script runs
const PAGES_DIR = 'src/static-pages';
const DELETION_SCRIPT = `${PAGES_DIR}/accountDeletion.ts`;

const read = (file: string) => readFileSync(path.resolve(file), 'utf8');

/**
 * The policy of PrivacyPage.vue as plain HTML, so that there is only one text. Fails when the
 * page uses something this does not know, instead of leaving out a part of the policy.
 */
export const renderPrivacyPolicy = (page: string): string => {
  const template = /<template>([\s\S]*)<\/template>/.exec(page)?.[1];
  if (!template) throw new Error('PrivacyPage.vue has no template');

  const html = template
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<\/?(q-page|base-container)(\s[^>]*)?>/g, '')
    .replace(/<legal-section([^>]*?)\stitle="([^"]*)">/g, '<section$1>\n<h2>$2</h2>')
    .replace(/<\/legal-section>/g, '</section>')
    .replace(/\sclass="[^"]*"/g, '');

  const unknown = /<\/?[a-z]+-[^>]*>|\{\{|<[^>]*\s(?:v-|:|@)[^>]*>/.exec(html);
  if (unknown) throw new Error(`Not supported in PrivacyPage.vue: ${unknown[0]}`);
  return html;
};

const renderDocument = (title: string, description: string, main: string, script = '') => `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="referrer" content="no-referrer" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="icon" href="/favicon.ico" />
    <style>
${read(`${PAGES_DIR}/style.css`)}    </style>
  </head>
  <body>
    <header><a href="/">Gomee</a></header>
    <main>
${main}
      <p>
        <a href="/privacy-policy/">Privacy Policy</a> &middot;
        <a href="/#/terms">Terms of Service</a> &middot;
        <a href="/account-deletion/">Delete your account</a> &middot;
        <a href="mailto:support@gomee.app">support@gomee.app</a>
      </p>
    </main>${script && `\n    <script type="module" src="${script}"></script>`}
  </body>
</html>
`;

const renderPages = (script: string): Record<string, string> => ({
  'account-deletion/index.html': renderDocument(
    'Delete your Gomee account',
    'Delete your Gomee account and its data, without the app. Gomee (developer: Gomee).',
    read(`${PAGES_DIR}/account-deletion.html`),
    script,
  ),
  'privacy-policy/index.html': renderDocument(
    'Gomee Privacy Policy',
    'Privacy Policy of the Gomee app and website. Gomee (developer: Gomee).',
    renderPrivacyPolicy(read('src/pages/PrivacyPage.vue')),
  ),
});

/** Vite plugin that adds the pages to the build, and serves them in development */
export const staticPages = (): Plugin => {
  let isBuild = false;
  let script = '';

  return {
    name: 'gomee-static-pages',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    buildStart() {
      if (!isBuild) return;
      script = this.emitFile({
        type: 'chunk',
        id: path.resolve(DELETION_SCRIPT),
        name: 'account-deletion',
      });
    },
    generateBundle() {
      const pages = renderPages(`/${this.getFileName(script)}`);
      Object.entries(pages).forEach(([fileName, source]) =>
        this.emitFile({ type: 'asset', fileName, source }),
      );
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const name = /^\/([\w-]+)\/?(\?|$)/.exec(request.url ?? '')?.[1];
        const page = name && renderPages(`/${DELETION_SCRIPT}`)[`${name}/index.html`];
        if (!page) return next();
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.end(page);
      });
    },
  };
};
