import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { headerLinks, navLabels, pagePaths, productRoutes } from './workspace.hooks.mjs';

const readRepo = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');

test('reads the real router and header', () => {
  const { routes, sidebar } = productRoutes({ readRepo });
  assert.deepEqual(routes, ['/pokedex/search', '/pokemon/detail', '/pokemon/detail/:id']);
  assert.deepEqual(sidebar, ['/pokedex/search', '/pokemon/detail']);
  assert.deepEqual(navLabels({ readRepo }), ['Search', 'Browse']);
});

test('leaves out redirects, layouts and commented routes, and follows nesting back out', () => {
  const source = `createBrowserRouter([
    { path: '/', element: <Root />, errorElement: <ErrorPage />, children: [
      { index: true, element: <Home /> },
      // { path: 'old', element: <Old /> },
      { path: 'a', children: [{ index: true, element: <Navigate to='/a/b' /> }, { path: 'b', element: <B /> }] },
      { path: 'c', element: <C /> },
      { path: '*', element: toHome },
    ] },
  ]);`;
  assert.deepEqual(pagePaths(source), ['/', '/a/b', '/c']);
});

test('fails by name when the files no longer have the shape it reads', () => {
  assert.throws(() => pagePaths('createHashRouter([])'), /root-router-config\.tsx has no createBrowserRouter/);
  assert.throws(() => headerLinks('export const links = [];'), /default-layout\.config\.ts/);
});
