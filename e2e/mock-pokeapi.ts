import type { Page } from '@playwright/test';
import fixtures from './fixtures/pokeapi.json' with { type: 'json' };

/**
 * Serves PokeAPI from `fixtures/pokeapi.json`: an index of five Pokemon (bulbasaur, ivysaur, venusaur, pikachu,
 * eevee), each one's details trimmed to the fields the app reads, their species, and their evolution chains
 * (Eevee's branches). Sprites are a 1x1 PNG. Anything else from PokeAPI is a 404, so a test never reaches the network.
 */
export async function mockPokeApi(page: Page) {
  const pixel = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
    'base64'
  );
  await page.route(/\.png(\?.*)?$/, (route) => route.fulfill({ contentType: 'image/png', body: pixel }));

  await page.route('https://pokeapi.co/api/v2/**', (route) => {
    const path = new URL(route.request().url()).pathname.replace('/api/v2/', '').replace(/\/$/, '');
    const [resource, key] = path.split('/');
    const body =
      resource === 'pokemon' && !key
        ? fixtures.index
        : resource === 'pokemon'
          ? fixtures.pokemon[key as keyof typeof fixtures.pokemon]
          : resource === 'pokemon-species'
            ? fixtures.species[key as keyof typeof fixtures.species]
            : resource === 'evolution-chain'
              ? fixtures.chains[key as keyof typeof fixtures.chains]
              : undefined;
    return body ? route.fulfill({ json: body }) : route.fulfill({ status: 404, json: { detail: 'Not found' } });
  });
}
