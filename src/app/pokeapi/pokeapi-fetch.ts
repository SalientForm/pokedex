/**
 * `fetch` for PokeAPI that keeps every response in the browser's Cache Storage, so what was loaded once survives a
 * reload. PokeAPI's data rarely changes: a kept response is used as is for `FRESH_FOR_MS`, then fetched again. If
 * PokeAPI cannot be reached, or answers with an error, the kept response is used however old it is.
 *
 * Cache Storage needs a secure context (https or localhost). Without it, or if it fails, this is a plain `fetch`.
 */

export const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2/';

/** Every Pokemon's name and id in one response: PokeAPI has no fuzzy search, so the app searches this. */
export const POKEMON_INDEX_URL = `${POKEAPI_BASE_URL}pokemon/?offset=0&limit=2000`;

/** Change the version when what is kept changes shape. Other sites on the same origin share Cache Storage. */
export const CACHE_NAME = 'pokedex-pokeapi-v1';
const FRESH_FOR_MS = 7 * 24 * 60 * 60 * 1000;
/** A Pokemon's record is up to 350 KB; the oldest kept ones go first. The index always stays. */
export const MAX_KEPT_RESPONSES = 200;
const STORED_AT_HEADER = 'x-stored-at';

const openCache = async () => {
  try {
    return 'caches' in globalThis ? await caches.open(CACHE_NAME) : undefined;
  } catch {
    return undefined;
  }
};

const keep = async (cache: Cache, url: string, body: string) => {
  try {
    await cache.put(
      url,
      new Response(body, {
        headers: { 'content-type': 'application/json', [STORED_AT_HEADER]: Date.now().toString() },
      })
    );
    const others = (await cache.keys()).filter((request) => request.url !== POKEMON_INDEX_URL);
    const excess = others.slice(0, Math.max(0, others.length - MAX_KEPT_RESPONSES));
    await Promise.all(excess.map((request) => cache.delete(request)));
  } catch {
    // Storage is full or unavailable: the response is still used, only not kept.
  }
};

const isFresh = (response: Response) => Date.now() - Number(response.headers.get(STORED_AT_HEADER)) < FRESH_FOR_MS;

export const pokeApiFetch: typeof fetch = async (input, init) => {
  const request = new Request(input, init);
  const cache = await openCache();
  const kept = await cache?.match(request.url).catch(() => undefined);
  if (kept && isFresh(kept)) {
    return kept;
  }
  try {
    const response = await fetch(request);
    if (!response.ok) {
      return kept ?? response;
    }
    if (!cache) {
      return response;
    }
    const body = await response.text();
    void keep(cache, request.url, body);
    return new Response(body, { status: response.status, headers: response.headers });
  } catch (error) {
    if (kept && !request.signal.aborted) {
      return kept;
    }
    throw error;
  }
};
