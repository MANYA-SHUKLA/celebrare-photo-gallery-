import { ThemeProvider } from './contexts/ThemeContext'
import { Gallery } from './components/Gallery'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col">
        <Gallery />
        <footer className="mt-auto py-6 px-3 sm:px-6 text-center text-[var(--text-muted-soft)] text-sm">
          Made with <span className="text-[var(--accent-heart)]" aria-hidden>♥</span> by Manya Shukla · WP 8005586588
        </footer>
      </div>
    </ThemeProvider>
  )
}

export default App
