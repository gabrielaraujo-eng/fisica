const DATA_FILES = {
  areas: 'areas.json',
  scientists: 'scientists.json',
  'historical-events': 'historical-events.json',
  equations: 'equations.json',
  experiments: 'experiments.json',
  sources: 'sources.json',
  connections: 'connections.json'
};

export async function loadContent() {
  const entries = await Promise.all(Object.entries(DATA_FILES).map(async ([key, file]) => {
    const response = await fetch(new URL(`../data/${file}`, import.meta.url));
    if (!response.ok) throw new Error(`Falha ao carregar ${file}: ${response.status}`);
    return [key, await response.json()];
  }));
  return Object.fromEntries(entries);
}
