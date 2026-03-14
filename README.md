# Celebrare Photo Gallery

A photo gallery web app built with React and Vite. It loads 30 photos from the Picsum API, lets you search by author name, and save favourites that persist even after you refresh the page. The app supports light and dark mode and works smoothly on phones, tablets, and desktops.

---

## What the app does

- **Loads photos** from the [Picsum Photos API](https://picsum.photos/v2/list) (30 images on first load). You see a loading spinner while they load, and an error message if something goes wrong.
- **Shows photos in a grid** that adapts to screen size: 1 column on mobile, 2 on tablet, 3 on medium screens, 4 on desktop.
- **Search** — Type in the search box to filter photos by author name. Filtering happens instantly on the data already loaded (no new API calls).
- **Favourites** — Tap the heart on any photo to add or remove it from favourites. Your favourites are stored in the browser and stay there after you close or refresh the page.
- **Dark mode** — Use the sun/moon button in the header to switch between light and dark theme. Your choice is remembered.

Everything is styled with Tailwind CSS and Framer Motion (no UI component libraries). The code uses React hooks the way the assignment asked: a custom hook for fetching, `useReducer` for favourites, and `useCallback` / `useMemo` where needed.

---

## Folder structure

```
celebrare-photo-gallery/
│
├── index.html                 # Single HTML entry; root div and script tag
├── package.json               # Dependencies and npm scripts
├── vite.config.js             # Vite + React + Tailwind config
├── README.md                   # This file
│
├── public/                     # Static assets (served as-is)
│   └── favicon.svg             # Browser tab icon (MS logo)
│
└── src/
    │
    ├── main.jsx                # React entry: mounts App into #root
    ├── App.jsx                 # Wraps the app in ThemeProvider and renders Gallery
    ├── index.css               # Global styles, Tailwind import, CSS variables (light/dark)
    │
    ├── components/             # UI pieces
    │   ├── Gallery.jsx         # Main screen: header, search, grid, uses useFetchPhotos + reducer
    │   ├── PhotoCard.jsx       # One photo card (image, author, heart button)
    │   ├── LoadingSpinner.jsx  # Shown while photos are loading
    │   └── ErrorMessage.jsx    # Shown when the API request fails
    │
    ├── contexts/
    │   └── ThemeContext.jsx    # Theme state (light/dark), toggle, localStorage sync
    │
    ├── hooks/
    │   └── useFetchPhotos.js   # Custom hook: fetches 30 photos, returns { photos, loading, error }
    │
    └── reducers/
        └── favouritesReducer.js # useReducer logic for favourites + localStorage read/write
```

**In short:**

- **`public/`** — Favicon and any other static files.
- **`src/`** — All React source. `main.jsx` and `App.jsx` bootstrap the app. `index.css` holds Tailwind and theme variables.
- **`components/`** — The visible UI: gallery layout, each photo card, loading spinner, and error message.
- **`contexts/`** — Theme (light/dark) state and the toggle that persists in localStorage.
- **`hooks/`** — `useFetchPhotos`: one place for “fetch photos from API” and loading/error state.
- **`reducers/`** — Favourites state and actions (e.g. toggle, init from localStorage).

---

## How to run it

You need Node.js and npm (or yarn/pnpm).

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the dev server**
   ```bash
   npm run dev
   ```
   Then open the URL shown in the terminal (usually `http://localhost:5173`).

3. **Build for production**
   ```bash
   npm run build
   ```
   Output goes to the `dist/` folder. Serve that folder with any static file server.

4. **Preview the production build**
   ```bash
   npm run preview
   ```

---

## Tech stack

| Thing            | What we use                          |
|------------------|--------------------------------------|
| Framework        | React 18 (functional components)    |
| Build tool       | Vite 6                               |
| Styling          | Tailwind CSS 4                       |
| Animations       | Framer Motion                        |
| Data             | Picsum Photos API                    |
| Persistence      | Browser localStorage (favourites + theme) |

No MUI, Bootstrap, or other component libraries — only Tailwind and Framer Motion.

---

## Features in code (for reviewers)

- **Custom hook** — `useFetchPhotos` in `src/hooks/useFetchPhotos.js` returns `{ photos, loading, error }`. The Gallery uses this hook and does not fetch directly.
- **Favourites** — Implemented with `useReducer` (not `useState`) in `src/reducers/favouritesReducer.js`. Favourite IDs are saved to and restored from localStorage.
- **Search** — The search input filters the `photos` array by author name. The filter handler is wrapped in `useCallback`, and the filtered list is computed with `useMemo` so we don’t recompute on every keystroke unnecessarily.
- **Responsive** — Grid and layout use Tailwind breakpoints; touch targets are at least 44px on small screens.
- **Dark mode** — Implemented via a `ThemeContext` and a `.dark` class on the document; CSS variables in `index.css` switch for light/dark.

---

## Licence and credits

- Photos from [Picsum Photos](https://picsum.photos/).
- Built for the Celebrare Frontend Intern pre-screening assignment.

By - MANYA SHUKLA