const STORAGE_KEY = 'celebrare-gallery-favourites';

export const FAV_ACTIONS = {
  TOGGLE: 'TOGGLE',
  INIT: 'INIT',
};

function loadFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (_) {}
  return [];
}

function saveToStorage(ids) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch (_) {}
}

export function favouritesReducer(state, action) {
  switch (action.type) {
    case FAV_ACTIONS.TOGGLE: {
      const id = action.payload;
      const next = state.includes(id)
        ? state.filter((favId) => favId !== id)
        : [...state, id];
      saveToStorage(next);
      return next;
    }
    case FAV_ACTIONS.INIT: {
      return action.payload ?? loadFromStorage();
    }
    default:
      return state;
  }
}

export function getInitialFavourites() {
  return loadFromStorage();
}
