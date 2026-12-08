import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * False in the prerendered HTML and during the first client render of it,
 * true from then on. Use it for anything the prerender cannot know (the URL
 * query, today's date), so the first render always matches the server HTML.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
