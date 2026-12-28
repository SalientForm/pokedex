import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { mockPokeApi } from './mock-pokeapi';

const detailTitle = (page: Page) => page.getByText(/^[a-z]+ #\d{4}$/).first();

test.beforeEach(async ({ page }) => {
  await mockPokeApi(page);
});

test('opens on the search page once the index has loaded', { tag: '@feature:search' }, async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/pokedex\/search$/);
  await expect(page.getByText('Pokédex')).toBeVisible();
  await expect(page.getByPlaceholder('Enter search text')).toBeVisible();
});

test(
  'a fuzzy search finds a Pokemon, and its card opens the detail page',
  { tag: ['@feature:search', '@feature:browse'] },
  async ({ page }) => {
    await page.goto('/pokedex/search');
    await page.getByPlaceholder('Enter search text').fill('pikachoo');
    const card = page.getByText('pikachu', { exact: true });
    await expect(card).toBeVisible();
    await card.click();
    await expect(page).toHaveURL(/\/pokemon\/detail\/25$/);
    await expect(detailTitle(page)).toHaveText('pikachu #0025');
    await expect(page.getByText('static', { exact: true })).toBeVisible();
  }
);

test('search cards show their Pokemon without fetching any of them', { tag: '@feature:search' }, async ({ page }) => {
  const detailRequests: string[] = [];
  page.on('request', (request) => {
    if (/\/api\/v2\/pokemon\/\d+/.test(request.url())) {
      detailRequests.push(request.url());
    }
  });
  await page.goto('/pokedex/search');
  await page.getByPlaceholder('Enter search text').fill('ivy');
  await expect(page.locator('.card .card img')).toHaveCount(1);
  await expect(page.getByRole('img', { name: 'ivysaur' })).toHaveAttribute('src', /\/sprites\/pokemon\/2\.png$/);
  await page.waitForLoadState('networkidle');
  expect(detailRequests).toEqual([]);
});

test('what was loaded once survives a reload, with PokeAPI down', { tag: '@feature:browse' }, async ({ page }) => {
  await page.goto('/pokemon/detail/25');
  await expect(page.getByText('static', { exact: true })).toBeVisible();
  // Kept just after the response is used: wait for both the index and the Pokemon.
  const keptCount = () => page.evaluate(async () => (await (await caches.open('pokedex-pokeapi-v1')).keys()).length);
  await expect.poll(keptCount).toBe(2);
  await page.route('https://pokeapi.co/**', (route) => route.abort());
  await page.reload();
  await expect(detailTitle(page)).toHaveText('pikachu #0025');
  await expect(page.getByText('static', { exact: true })).toBeVisible();
});

test(
  'the detail page shows the name and a placeholder while loading, and moves on from a failure',
  { tag: '@feature:browse' },
  async ({ page }) => {
    let release = () => {};
    const held = new Promise<void>((resolve) => (release = resolve));
    await page.route('https://pokeapi.co/api/v2/pokemon/25', async (route) => {
      await held;
      await route.fallback();
    });
    await page.route('https://pokeapi.co/api/v2/pokemon/133', (route) => route.fulfill({ status: 503, body: '' }));
    await page.goto('/pokemon/detail/25');
    await expect(detailTitle(page)).toHaveText('pikachu #0025');
    await expect(page.getByRole('status')).toHaveText(/Loading/);
    release();
    await expect(page.getByText('static', { exact: true })).toBeVisible();
    await page.locator('i.bi-chevron-right').click();
    await expect(page.getByRole('alert')).toHaveText('This Pokemon could not be loaded.');
    await expect(detailTitle(page)).toHaveText('eevee #0133');
    await page.locator('i.bi-chevron-right').click();
    await expect(detailTitle(page)).toHaveText('bulbasaur #0001');
    await expect(page.getByText('overgrow', { exact: true })).toBeVisible();
  }
);

test('previous and next move through the index and wrap at both ends', { tag: '@feature:browse' }, async ({ page }) => {
  await page.goto('/pokemon/detail/25');
  await expect(detailTitle(page)).toHaveText('pikachu #0025');
  await page.locator('i.bi-chevron-right').click();
  await expect(page).toHaveURL(/\/pokemon\/detail\/133$/);
  await expect(detailTitle(page)).toHaveText('eevee #0133');
  await page.locator('i.bi-chevron-right').click();
  await expect(page).toHaveURL(/\/pokemon\/detail\/1$/);
  await expect(detailTitle(page)).toHaveText('bulbasaur #0001');
  await page.locator('i.bi-chevron-left').click();
  await expect(page).toHaveURL(/\/pokemon\/detail\/133$/);
});

test(
  'viewed Pokemon appear in the history, and a history item opens its Pokemon again',
  { tag: '@feature:view-history' },
  async ({ page }) => {
    await page.goto('/pokemon/detail/25');
    await expect(detailTitle(page)).toHaveText('pikachu #0025');
    await page.locator('i.bi-chevron-right').click();
    await expect(detailTitle(page)).toHaveText('eevee #0133');
    const history = page.locator('[title="pikachu #0025"]');
    await expect(history).toHaveCount(1);
    await history.click();
    await expect(page).toHaveURL(/\/pokemon\/detail\/25$/);
    await expect(detailTitle(page)).toHaveText('pikachu #0025');
  }
);

test(
  'the header links leave the detail page and come back to it',
  { tag: ['@feature:search', '@feature:browse'] },
  async ({ page }) => {
    await page.goto('/pokemon/detail/1');
    await expect(detailTitle(page)).toHaveText('bulbasaur #0001');
    await page.getByRole('button', { name: 'Search' }).click();
    await expect(page).toHaveURL(/\/pokedex\/search$/);
    await page.getByRole('button', { name: 'Browse' }).click();
    await expect(page).toHaveURL(/\/pokemon\/detail\/\d+$/);
  }
);

test('an unknown path redirects to the search page', { tag: '@feature:search' }, async ({ page }) => {
  await page.goto('/no/such/page');
  await expect(page).toHaveURL(/\/pokedex\/search$/);
});

test(
  'a detail id that is not in the index opens the last viewed Pokemon instead',
  { tag: '@feature:browse' },
  async ({ page }) => {
    await page.goto('/pokemon/detail/25');
    await expect(detailTitle(page)).toHaveText('pikachu #0025');
    await page.goto('/pokemon/detail/abc');
    await expect(page).toHaveURL(/\/pokemon\/detail\/1$/);
    await expect(page.locator('[title*="NaN"]')).toHaveCount(0);
  }
);

test('the first visit shows no "Last viewed" Pokemon', { tag: '@feature:view-history' }, async ({ page }) => {
  await page.goto('/pokedex/search');
  await expect(page.getByText('(No history available.)')).toBeVisible();
  await expect(page.getByText('Last viewed')).toHaveCount(0);
});

test('when PokeAPI is down, the app says so and loads on "Try again"', { tag: '@feature:search' }, async ({ page }) => {
  let down = true;
  await page.route('https://pokeapi.co/api/v2/pokemon/?*', (route) =>
    down ? route.fulfill({ status: 503, body: '' }) : route.fallback()
  );
  await page.goto('/pokedex/search');
  await expect(page.getByRole('alert')).toContainText('could not be loaded');
  down = false;
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByPlaceholder('Enter search text')).toBeVisible();
});

test(
  'a second click during a page transition leaves the page visible',
  { tag: '@feature:browse' },
  async ({ page }) => {
    // The opacity the user sees: the product of every ancestor's.
    const shownOpacity = () =>
      page.evaluate(() => {
        let element: Element | null = document.querySelector('i.bi-chevron-right');
        let opacity = 1;
        for (; element; element = element.parentElement) {
          opacity *= Number(getComputedStyle(element).opacity);
        }
        return opacity;
      });
    await page.goto('/pokemon/detail/25');
    await expect(detailTitle(page)).toHaveText('pikachu #0025');
    await page.locator('i.bi-chevron-right').click();
    await expect(detailTitle(page)).toHaveText('eevee #0133');
    // Search starts a page transition; a history item, clicked before it ends, cuts it short and opens its Pokemon.
    // The pointer cannot reach the page during a transition, so the second click goes to the element itself.
    await page.getByRole('button', { name: 'Search' }).click();
    await page.locator('[title="pikachu #0025"]').first().dispatchEvent('click');
    await expect(page).toHaveURL(/\/pokemon\/detail\/25$/);
    await page.waitForTimeout(1200);
    await expect.poll(shownOpacity).toBe(1);
  }
);

test(
  'leaving a page moves its parts in series; previous and next change the page at once',
  { tag: ['@feature:search', '@feature:browse'] },
  async ({ page }) => {
    // Records, for each view transition, the parts it animates and their delays.
    await page.addInitScript(() => {
      const transitions: { part: string; delay: number }[][] = [];
      Object.assign(window, { transitions });
      const start = document.startViewTransition.bind(document);
      document.startViewTransition = ((update: ViewTransitionUpdateCallback) => {
        const transition = start(update);
        void transition.ready.then(() => {
          transitions.push(
            document
              .getAnimations()
              .map((animation) => ({ effect: animation.effect as KeyframeEffect, animation }))
              .filter(({ effect }) => effect.pseudoElement?.startsWith('::view-transition-'))
              .map(({ effect }) => ({ part: effect.pseudoElement ?? '', delay: Number(effect.getTiming().delay) }))
          );
        });
        return transition;
      }) as typeof document.startViewTransition;
    });
    const transitions = () =>
      page.evaluate(() => (window as unknown as { transitions: { part: string; delay: number }[][] }).transitions);
    const delayOf = (parts: { part: string; delay: number }[], part: string) =>
      parts.find((p) => p.part === part)?.delay;

    await page.goto('/pokemon/detail/25');
    await expect(detailTitle(page)).toHaveText('pikachu #0025');
    await page.locator('i.bi-chevron-right').click();
    await expect(detailTitle(page)).toHaveText('eevee #0133');
    expect(await transitions()).toHaveLength(0);

    await page.getByRole('button', { name: 'Search' }).click();
    await expect.poll(async () => (await transitions()).length).toBe(1);
    const [parts] = await transitions();
    // The detail page's parts leave in turn, then the search page's arrive in turn, after them.
    const outDetail = delayOf(parts, '::view-transition-old(detail)') ?? NaN;
    const outHistory = delayOf(parts, '::view-transition-old(history-pokemon)') ?? NaN;
    const inSearch = delayOf(parts, '::view-transition-new(search)') ?? NaN;
    const inHistory = delayOf(parts, '::view-transition-new(history-pokedex)') ?? NaN;
    expect(outDetail).toBeLessThan(outHistory);
    expect(outHistory).toBeLessThan(inSearch);
    expect(inSearch).toBeLessThan(inHistory);
    // The page around them is not captured: the background and the header stay live.
    expect(parts.some((p) => p.part.endsWith('(root)'))).toBe(false);
  }
);

/** Watches every result card, frame by frame, from before the page loads: which ones showed, and any that dimmed. */
const watchCards = (page: Page) =>
  page.addInitScript(() => {
    const watched = { names: [] as string[], dimmed: [] as string[] };
    Object.assign(window, { watched });
    const opacities = new Map<Element, number>();
    const tick = () => {
      for (const image of document.querySelectorAll('.card .card img')) {
        const card = image.closest('.card') as Element;
        const name = image.getAttribute('alt') ?? '';
        const opacity = Number(getComputedStyle(card).opacity);
        if (!watched.names.includes(name)) {
          watched.names.push(name);
        }
        if (opacity < (opacities.get(card) ?? 0) - 0.01) {
          watched.dimmed.push(`${name}: ${opacities.get(card)} to ${opacity}`);
        }
        opacities.set(card, opacity);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
type Watched = { names: string[]; dimmed: string[] };
const watchedCards = (page: Page) => page.evaluate(() => (window as unknown as { watched: Watched }).watched);

test('a result card fades in once, though more typing moves it', { tag: '@feature:search' }, async ({ page }) => {
  await watchCards(page);
  await page.goto('/pokedex/search');
  const search = page.getByPlaceholder('Enter search text');
  const namesShown = () =>
    page.locator('.card .card img').evaluateAll((images) => images.map((image) => image.getAttribute('alt')));
  const all = ['bulbasaur', 'ivysaur', 'venusaur', 'pikachu', 'eevee'];
  // Venusaur and Eevee swap places each time, so React moves one of them: first mid-fade, then fully shown.
  await expect.poll(namesShown).toEqual(all);
  await search.fill('e');
  await expect.poll(namesShown).toEqual(['eevee', 'venusaur']);
  await page.waitForTimeout(1200);
  await search.fill('');
  await expect.poll(namesShown).toEqual(all);
  await page.waitForTimeout(300);
  expect((await watchedCards(page)).dimmed).toEqual([]);
});

test('a saved search shows its own results from the start', { tag: '@feature:search' }, async ({ page }) => {
  await page.goto('/pokedex/search');
  await page.getByPlaceholder('Enter search text').fill('pikachu');
  await expect(page.locator('.card .card img')).toHaveCount(1);
  await watchCards(page);
  await page.reload();
  await expect(page.getByText('pikachu', { exact: true })).toBeVisible();
  await page.waitForTimeout(500);
  expect((await watchedCards(page)).names).toEqual(['pikachu']);
});

test(
  'the background stays put while the index loads and when it fails',
  { tag: '@feature:search' },
  async ({ page }) => {
    // The page's grey covers the poke-ball drawn on <html> only where <body> is. A margin on the first thing shown
    // collapses through <body> and moves it down, showing a strip of the poke-ball above it.
    const bodyTop = () => page.evaluate(() => document.body.getBoundingClientRect().top);
    let release = () => {};
    const held = new Promise<void>((resolve) => (release = resolve));
    let fail = false;
    await page.route('https://pokeapi.co/api/v2/pokemon/?*', async (route) => {
      await held;
      return fail ? route.fulfill({ status: 503, body: '' }) : route.fallback();
    });
    await page.goto('/pokedex/search');
    await expect(page.getByRole('status')).toHaveText(/Loading/);
    expect(await bodyTop()).toBe(0);
    fail = true;
    release();
    await expect(page.getByRole('alert')).toContainText('could not be loaded');
    expect(await bodyTop()).toBe(0);
  }
);
