import store from '@/store';

/**
 * Returns the text for the current app language.
 * Use it outside React components (thunks, toasts) or on screens where the
 * language cannot change while they are open. Inside components that should
 * re-render on a language switch, read `ui.language` with useAppSelector.
 */
export const t = (en: string, id: string) =>
  store.getState().ui.language === 'id' ? id : en;
