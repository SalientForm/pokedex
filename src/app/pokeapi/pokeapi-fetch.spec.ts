import { MAX_KEPT_RESPONSES, POKEAPI_BASE_URL, POKEMON_INDEX_URL, pokeApiFetch } from './pokeapi-fetch';

const url = `${POKEAPI_BASE_URL}pokemon/25`;
const DAY = 24 * 60 * 60 * 1000;

/** Cache Storage as the module uses it: one cache, in insertion order, a replaced entry going last. */
function fakeCacheStorage() {
  const entries = new Map<string, Response>();
  const urlOf = (request: RequestInfo | URL) => (request instanceof Request ? request.url : request.toString());
  const cache = {
    match: async (request: RequestInfo) => entries.get(urlOf(request))?.clone(),
    put: async (request: RequestInfo, response: Response) => {
      entries.delete(urlOf(request));
      entries.set(urlOf(request), response);
    },
    keys: async () => [...entries.keys()].map((key) => new Request(key)),
    delete: async (request: RequestInfo) => entries.delete(urlOf(request)),
  };
  return { entries, caches: { open: async () => cache } };
}

describe('pokeApiFetch', () => {
  let storage: ReturnType<typeof fakeCacheStorage>;
  const network = vi.fn<typeof fetch>();
  const load = async (from = url) => (await pokeApiFetch(from)).json();
  const loadAndKeep = async (from = url) => {
    const body = await load(from);
    await vi.waitFor(() => expect(storage.entries.has(from)).toBe(true));
    return body;
  };

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    storage = fakeCacheStorage();
    vi.stubGlobal('caches', storage.caches);
    vi.stubGlobal('fetch', network);
    network.mockReset();
    network.mockImplementation(async () => Response.json({ from: 'network' }));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('uses the kept response for a week, then fetches again', async () => {
    expect(await loadAndKeep()).toEqual({ from: 'network' });
    vi.setSystemTime(Date.now() + 6 * DAY);
    expect(await load()).toEqual({ from: 'network' });
    expect(network).toHaveBeenCalledTimes(1);

    vi.setSystemTime(Date.now() + 2 * DAY);
    network.mockImplementation(async () => Response.json({ from: 'network, later' }));
    expect(await load()).toEqual({ from: 'network, later' });
    expect(network).toHaveBeenCalledTimes(2);
  });

  it('uses an old kept response when PokeAPI is unreachable or failing', async () => {
    await loadAndKeep();
    vi.setSystemTime(Date.now() + 30 * DAY);
    network.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    expect(await load()).toEqual({ from: 'network' });
    network.mockResolvedValueOnce(new Response('', { status: 503 }));
    expect(await load()).toEqual({ from: 'network' });
  });

  it('keeps no failed response, and passes the failure on', async () => {
    network.mockResolvedValueOnce(new Response('', { status: 503 }));
    expect((await pokeApiFetch(url)).status).toBe(503);
    expect(storage.entries.size).toBe(0);
    network.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    await expect(pokeApiFetch(url)).rejects.toThrow('Failed to fetch');
  });

  it('drops the oldest responses over the limit, never the index', async () => {
    await loadAndKeep(POKEMON_INDEX_URL);
    for (let id = 1; id <= MAX_KEPT_RESPONSES + 1; id++) {
      await loadAndKeep(`${POKEAPI_BASE_URL}pokemon/${id}`);
    }
    await vi.waitFor(() => expect(storage.entries.size).toBe(MAX_KEPT_RESPONSES + 1));
    expect(storage.entries.has(POKEMON_INDEX_URL)).toBe(true);
    expect(storage.entries.has(`${POKEAPI_BASE_URL}pokemon/1`)).toBe(false);
    expect(storage.entries.has(`${POKEAPI_BASE_URL}pokemon/2`)).toBe(true);
  });

  it('is a plain fetch without Cache Storage', async () => {
    vi.stubGlobal('caches', { open: () => Promise.reject(new Error('SecurityError')) });
    expect(await load()).toEqual({ from: 'network' });
    expect(await load()).toEqual({ from: 'network' });
    expect(network).toHaveBeenCalledTimes(2);
  });
});
