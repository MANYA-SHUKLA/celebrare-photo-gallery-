import { motion } from 'framer-motion';

export function PhotoCard({ photo, isFavourite, onToggleFavourite, index }) {
  const { id, author, download_url } = photo;
  const imageUrl = `${download_url.replace(/\d+\/\d+$/, '400/300')}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.03, 0.5),
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{
        y: -6,
        transition: { duration: 0.2 },
      }}
      className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-[var(--card-bg)] border border-[var(--card-border)] shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] backdrop-blur-sm w-full min-w-0"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <motion.img
          src={imageUrl}
          alt={`Photo by ${author}`}
          className="h-full w-full object-cover"
          loading="lazy"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--text-primary)]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="flex items-center justify-between gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 min-w-0">
        <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)] truncate min-w-0">
          {author}
        </span>
        <motion.button
          type="button"
          aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          onClick={() => onToggleFavourite(id)}
          className="flex-shrink-0 rounded-full p-2 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 sm:p-1.5 flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--card-bg)] touch-manipulation"
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isFavourite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.5"
            className={`h-6 w-6 sm:h-6 sm:w-6 ${isFavourite ? 'text-[var(--accent-heart)]' : 'text-[var(--accent)]'}`}
            initial={false}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </motion.svg>
        </motion.button>
      </div>
    </motion.article>
  );
}
