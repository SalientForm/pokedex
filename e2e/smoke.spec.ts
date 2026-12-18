import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { mockPokeApi } from './mock-pokeapi';

const detailTitle = (page: Page) => page.getByText(/^[a-z]+ #\d{4}$/).first();

test.beforeEach(async ({ page }) => {
  await mockPokeApi(page);
});

test('opens on the search page once the index has loaded', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/pokedex\/search$/);
  await expect(page.getByText('Pokédex')).toBeVisible();
  await expect(page.getByPlaceholder('Enter search text')).toBeVisible();
});

test('a fuzzy search finds a Pokemon, and its card opens the detail page', async ({ page }) => {
  await page.goto('/pokedex/search');
  await page.getByPlaceholder('Enter search text').fill('pikachoo');
  const card = page.getByText('pikachu', { exact: true });
  await expect(card).toBeVisible();
  await card.click();
  await expect(page).toHaveURL(/\/pokemon\/detail\/25$/);
  await expect(detailTitle(page)).toHaveText('pikachu #0025');
  await expect(page.getByText('static', { exact: true })).toBeVisible();
});

test('search cards show their Pokemon without fetching any of them', async ({ page }) => {
  const detailRequests: string[] = [];
  page.on('request', (request) => {
    if (/\/api\/v2\/pokemon\/\d+/.test(request.url())) {
      detailRequests.push(request.url());
    }
  });
  await page.goto('/pokedex/search');
  await page.getByPlaceholder('Enter search text').fill('saur');
  await expect(page.getByRole('img', { name: 'bulbasaur' })).toHaveAttribute('src', /\/sprites\/pokemon\/1\.png$/);
  await page.waitForLoadState('networkidle');
  expect(detailRequests).toEqual([]);
});

test('what was loaded once survives a reload, with PokeAPI down', async ({ page }) => {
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

test('the detail page shows the name and a placeholder while loading, and moves on from a failure', async ({
  page,
}) => {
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
});

test('previous and next move through the index and wrap at both ends', async ({ page }) => {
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

test('viewed Pokemon appear in the history, and a history item opens its Pokemon again', async ({ page }) => {
  await page.goto('/pokemon/detail/25');
  await expect(detailTitle(page)).toHaveText('pikachu #0025');
  await page.locator('i.bi-chevron-right').click();
  await expect(detailTitle(page)).toHaveText('eevee #0133');
  const history = page.locator('[title="pikachu #0025"]');
  await expect(history).toHaveCount(1);
  await history.click();
  await expect(page).toHaveURL(/\/pokemon\/detail\/25$/);
  await expect(detailTitle(page)).toHaveText('pikachu #0025');
});

test('the header links leave the detail page after its exit animation', async ({ page }) => {
  await page.goto('/pokemon/detail/1');
  await expect(detailTitle(page)).toHaveText('bulbasaur #0001');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page).toHaveURL(/\/pokedex\/search$/);
  await page.getByRole('button', { name: 'Browse' }).click();
  await expect(page).toHaveURL(/\/pokemon\/detail\/\d+$/);
});

test('an unknown path redirects to the search page', async ({ page }) => {
  await page.goto('/no/such/page');
  await expect(page).toHaveURL(/\/pokedex\/search$/);
});

test('a detail id that is not in the index opens the last viewed Pokemon instead', async ({ page }) => {
  await page.goto('/pokemon/detail/25');
  await expect(detailTitle(page)).toHaveText('pikachu #0025');
  await page.goto('/pokemon/detail/abc');
  await expect(page).toHaveURL(/\/pokemon\/detail\/1$/);
  await expect(page.locator('[title*="NaN"]')).toHaveCount(0);
});

test('the first visit shows no "Last viewed" Pokemon', async ({ page }) => {
  await page.goto('/pokedex/search');
  await expect(page.getByText('(No history available.)')).toBeVisible();
  await expect(page.getByText('Last viewed')).toHaveCount(0);
});

test('when PokeAPI is down, the app says so and loads on "Try again"', async ({ page }) => {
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

test('a second click during the exit animation leaves the page visible', async ({ page }) => {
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
  // Search starts the detail page's exit; the history item, clicked before it ends, stays on the detail page.
  await page.getByRole('button', { name: 'Search' }).click();
  await page.locator('[title="pikachu #0025"]').click();
  await page.waitForTimeout(800);
  await expect.poll(shownOpacity).toBe(1);
});
