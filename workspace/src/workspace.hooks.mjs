/**
 * The hooks of Pokedex for the Workspace Wayfinder checks, named by the root package.json `wayfinder.hooks`: what the
 * checks cannot read for themselves from the product's code. Each hook receives { settings, repoRoot, readRepo, exists }.
 */

const ROUTER = 'src/app/routing/root-router-config.tsx';
const NAVIGATION = 'src/app/config/default-layout.config.ts';

/** Comment lines blanked out, every position kept. */
const withoutComments = (source) => source.replace(/^[ \t]*\/\/.*$/gm, (line) => ' '.repeat(line.length));

/**
 * The paths that show a page, read from React Router's route objects (`createBrowserRouter([…])`). A route whose
 * element is a redirect (`<Navigate>`, or a constant holding one) is not a page, nor is a layout, which has children.
 * Each route object gives its `path` (or `index`) before its `element`, and its `element` before its `children`.
 */
export function pagePaths(source) {
  const code = withoutComments(source);
  const start = code.indexOf('createBrowserRouter([');
  if (start === -1) {
    throw new Error(`workspace.hooks: ${ROUTER} has no createBrowserRouter([ … ]); the reader needs updating`);
  }
  const parents = [];
  const pages = [];
  let current = '';
  let currentPage = false;
  const tokens = /\bpath:\s*'([^']*)'|\b(index):\s*true|\belement:\s*<(\w+)|\b(children):\s*\[|(\])/g;
  tokens.lastIndex = start + 'createBrowserRouter(['.length;
  for (let match; (match = tokens.exec(code)); ) {
    const [, path, index, element, children, close] = match;
    if (path !== undefined || index) {
      current = path ?? '';
      currentPage = false;
    } else if (element && element !== 'Navigate') {
      pages.push(`/${[...parents, current].join('/')}`.replace(/\/+/g, '/').replace(/(.)\/$/, '$1'));
      currentPage = true;
    } else if (children) {
      if (currentPage) pages.pop();
      currentPage = false;
      parents.push(current);
    } else if (close) {
      parents.pop();
    }
  }
  if (pages.length === 0) throw new Error(`workspace.hooks: no page was read from ${ROUTER}; the reader needs updating`);
  return pages;
}

/** The header's links, `{ label, path }`, in order. */
export function headerLinks(source) {
  const links = [
    ...withoutComments(source).matchAll(/\{\s*label:\s*'([^']+)',\s*action:\s*'link',\s*config:\s*'([^']+)'\s*\}/g),
  ].map(([, label, path]) => ({ label, path }));
  if (links.length === 0) throw new Error(`workspace.hooks: no link was read from ${NAVIGATION}; the reader needs updating`);
  return links;
}

/** The product's routes and its navigation's paths: the assess-features skill builds the route mirror from them. */
export function productRoutes({ readRepo }) {
  return {
    routes: pagePaths(readRepo(ROUTER)),
    sidebar: headerLinks(readRepo(NAVIGATION)).map((link) => link.path),
    source: ROUTER,
    sidebarSource: NAVIGATION,
  };
}

/** The navigation labels some Platform Docs page should mention. */
export function navLabels({ readRepo }) {
  return headerLinks(readRepo(NAVIGATION)).map((link) => link.label);
}
