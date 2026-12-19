/**
 * The Engineering Workspace of Pokedex: the data half of its Workspace Wayfinder config. Plain values only: Vite, the
 * browser and plain node (the check scripts, through the root package.json `wayfinder.config`) all load it. Every
 * setting is documented in the kit's declarations, workspace/node_modules/@salientform/workspace-wayfinder/dist/settings.d.ts.
 */
import type { WorkspaceSettings } from '@salientform/workspace-wayfinder';

export default {
  title: 'Pokedex Workspace',
  product: 'Pokedex',
  repository: { url: 'https://github.com/SalientForm/pokedex', branch: 'main' },
  // The app has no Tailwind, so the workspace uses the kit's compiled stylesheet.
  app: { tailwind: false },
  // The workspace's one port, inside the project's block 4310-4319, held for it since POK-M1.2.
  ports: { dev: 4314 },
  // The hosts the dev server answers besides localhost: Tailscale Serve proxies 4314 to the tailnet.
  allowedHosts: ['.ts.net'],
  // The app: the header links to it, and Features links each route into it, on the same host's port 4310.
  links: [{ label: 'Pokedex', port: 4310 }],
  origins: { product: { port: 4310 } },
  // The route mirror, built from the hooks file's productRoutes.
  productRoutes: 'workspace/src/product-routes.json',
  // Areas in header order: all six, always. An area the repository cannot support yet is a placeholder that says why
  // and what would fill it (the onboarding skill, §2).
  areas: {
    readme: {
      collection: 'readmes',
      sections: [],
      description: 'The repository README, rendered from source.',
    },
    audit: {
      reviews: 'docs/reviews',
      // Every roadmap and TODO id carries the prefix: POK-M1.2, POK-X3, POK-4.
      idPrefix: 'POK',
      roadmap: 'docs/ROADMAP.md',
      phaseKinds: ['feature', 'infrastructure', 'migration'],
      todo: 'docs/TODO.md',
      todoAreas: ['app', 'docs', 'repo'],
      todoSources: ['idea', 'user', 'feature-audit:'],
      architecture: 'docs/ARCHITECTURE.md',
      featureAudit: 'workspace/src/feature-audit.json',
      unusedExports: {
        roots: ['src'],
        entries: ['**/main.{ts,tsx}', '**/index.html'],
        // PokeAPI's response types, copied whole from pokenode-ts and kept as they came (audit F12).
        ignore: ['src/app/pokeapi/model/'],
      },
    },
    features: {
      directory: 'docs/features',
      reviewedAt: '2026-12-19',
      // The product's pages and what they share; not the app's frame, or PokeAPI's copied types.
      sourceRoots: ['src/app/pokedex', 'src/app/pokemon', 'src/app/common'],
      tests: {
        // Narrower than the proposal's `**`, which also takes the checkouts in .worktrees/.
        include: ['e2e/**/*.spec.ts', 'src/**/*.spec.{ts,tsx}'],
        // The page frame every feature sits in: the start-up and its errors, the header and the layout.
        infrastructure: ['src/app/app.spec.tsx', 'src/app/layout/**/*.spec.tsx'],
      },
    },
    api: {
      placeholder: {
        reason:
          'Pokedex has no HTTP API: it runs in the browser and reads PokeAPI, which is not its own. No OpenAPI document was found in the repository.',
        toFill: 'Add an HTTP API with an OpenAPI 3 JSON document, then run assess-api.',
      },
    },
    'platform-docs': {
      directory: 'docs/platform',
      reviewedAt: '2026-12-19',
    },
    about: {
      manifest: 'workspace/src/about-manifest.ts',
      prose: 'workspace/prose',
    },
  },
  content: {
    readmes: ['README.md'],
    markdown: ['*.md', 'docs/*.md', 'docs/specs/**/*.md', 'docs/plans/**/*.md', 'docs/platform/*.md', 'workspace/prose/*.md'],
    skills: [
      '.agents/skills/{assess-*,document-repo,todo,wayfinder-onboard}/SKILL.md',
      '.agents/skills/{assess-*,document-repo,todo,wayfinder-onboard}/scripts/*.mjs',
      '.agents/skills/{assess-*,document-repo,todo,wayfinder-onboard}/REPOSITORY.md',
      'package.json',
      'workspace/package.json',
    ],
    reviews: ['docs/reviews/**/*.md', 'docs/reviews/.agents/**/*.md'],
    features: ['docs/features/*.md', 'workspace/src/product-routes.json'],
    audit: ['workspace/src/feature-audit.json'],
    sources: ['workspace/src/about-manifest.ts'],
  },
} as const satisfies WorkspaceSettings;
