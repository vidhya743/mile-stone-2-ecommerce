import { useEffect, useState } from 'react';

const BASE_URL = 'https://fakestoreapi.com';

export default function useFetch(path) {
  const [state, setState] = useState({ path, data: null, loading: true, error: false });

  useEffect(() => {
    const controller = new AbortController();
    setState({ path, data: null, loading: true, error: false });

    async function load() {
      try {
        const response = await fetch(BASE_URL + path, { signal: controller.signal });
        if (!response.ok) throw new Error(response.status);
        // An unknown product id returns an empty body.
        const text = await response.text();
        const data = text ? JSON.parse(text) : null;
        setState({ path, data, loading: false, error: false });
      } catch (error) {
        if (error.name !== 'AbortError') {
          setState({ path, data: null, loading: false, error: true });
        }
      }
    }

    load();
    return () => controller.abort();
  }, [path]);

  // Do not show the previous page's data while a new path is starting.
  return state.path === path ? state : { data: null, loading: true, error: false };
}
