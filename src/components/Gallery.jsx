import { useReducer, useCallback, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFetchPhotos } from '../hooks/useFetchPhotos';
import { useTheme } from '../contexts/ThemeContext';
import {
  favouritesReducer,
  FAV_ACTIONS,
  getInitialFavourites,
} from '../reducers/favouritesReducer';
import { PhotoCard } from './PhotoCard';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';

export function Gallery() {
  const { theme, toggleTheme } = useTheme();
  const { photos, loading, error } = useFetchPhotos();
  const [searchQuery, setSearchQuery] = useState('');
  const [favourites, dispatchFavourites] = useReducer(
    favouritesReducer,
    [],
    getInitialFavourites
  );

  const handleToggleFavourite = useCallback((id) => {
    dispatchFavourites({ type: FAV_ACTIONS.TOGGLE, payload: id });
  }, []);

  const handleSearchChange = useCallback((event) => {
    setSearchQuery(event.target.value.trim().toLowerCase());
  }, []);

  const filteredPhotos = useMemo(() => {
    if (!searchQuery) return photos;
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(searchQuery)
    );
  }, [photos, searchQuery]);

  return (
    <div className="min-h-screen w-full min-w-0 px-3 py-6 sm:px-6 sm:py-8 lg:px-8">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-6xl w-full min-w-0 mb-6 sm:mb-10"
      >
        <div className="flex items-center justify-between gap-3 mb-4 sm:mb-6">
          <h1 className="text-xl min-[380px]:text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight bg-gradient-to-r from-[var(--text-primary)] via-[var(--accent)] to-[var(--text-muted)] bg-clip-text text-transparent truncate min-w-0">
            Photo Gallery
          </h1>
          <motion.button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex-shrink-0 rounded-xl p-2.5 sm:p-3 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center border border-[var(--card-border)] bg-[var(--card-bg)] text-[var(--text-muted)] hover:text-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors touch-manipulation"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {theme === 'dark' ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </motion.button>
        </div>
        <p className="text-center text-[var(--text-muted-soft)] text-xs sm:text-sm md:text-base mb-4 sm:mb-6 lg:mb-8 px-1">
          Search by author · Tap the heart to save favourites
        </p>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="relative w-full max-w-xl mx-auto min-w-0"
        >
          <input
            type="search"
            placeholder="Search by author name…"
            value={searchQuery}
            onChange={handleSearchChange}
            aria-label="Search photos by author"
            className="w-full min-w-0 rounded-xl sm:rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] py-3 sm:py-3.5 pl-4 pr-11 sm:pl-5 sm:pr-12 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent transition-shadow duration-200"
          />
          <span className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" aria-hidden>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
        </motion.div>
      </motion.header>

      <main className="mx-auto max-w-6xl w-full min-w-0">
        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} />}

        {!loading && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredPhotos.map((photo, index) => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  index={index}
                  isFavourite={favourites.includes(photo.id)}
                  onToggleFavourite={handleToggleFavourite}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {!loading && !error && filteredPhotos.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-[var(--text-muted-soft)] text-sm sm:text-base py-8 sm:py-12 px-4"
          >
            No photos match your search.
          </motion.p>
        )}
      </main>
    </div>
  );
}
