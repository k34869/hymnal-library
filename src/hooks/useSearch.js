import { data } from '../assets/json/db.json';

const worker = new Worker(
  new URL('../workers/init.search.index.worker.js', import.meta.url),
  { type: 'module' },
);

worker.postMessage({ type: 'build', data });

export function useSearch() {
  function search(options = {}, callback) {
    worker.postMessage({ type: 'search', ...options });

    worker.onmessage = event => {
      const { data } = event.data;
      callback(data);
    };
  }

  return {
    search,
    data,
  };
}
