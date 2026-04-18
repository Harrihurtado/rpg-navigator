import { Link } from 'react-router'
import { useTheme } from '~/context/ThemeContext'
import { useGameStore } from '~/store/useGameStore'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const playerName = useGameStore((s) => s.playerName)

  return (
    <nav style={{
      backgroundColor: 'var(--color-nav-bg)',
      borderBottom: '1px solid var(--color-border)',
      color: 'var(--color-text)',
    }}
      className="w-full px-6 py-4 flex items-center justify-between transition-colors duration-300"
    >
      {/* Logo */}
      <span className="font-bold text-lg tracking-widest uppercase"
        style={{ color: 'var(--color-accent)' }}>
        ⚔️ RPG Navigator
      </span>

      {/* Links */}
      <div className="flex items-center gap-6 text-sm font-medium">
        {(['/', '/game', '/map'] as const).map((path) => {
          const labels: Record<string, string> = { '/': 'Inicio', '/game': 'Explorar', '/map': 'Mapa' }
          return (
            <Link
              key={path}
              to={path}
              style={{ color: 'var(--color-text-muted)' }}
              className="hover:opacity-100 transition-opacity"
            >
              {labels[path]}
            </Link>
          )
        })}
      </div>

      {/* Jugador + Toggle */}
      <div className="flex items-center gap-4">
        {playerName && (
          <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            🧙 {playerName}
          </span>
        )}
        <button
          onClick={toggleTheme}
          className="flex items-center gap-2 text-sm px-3 py-1 rounded-full border transition-all hover:scale-105"
          style={{
            borderColor: 'var(--color-border)',
            color: 'var(--color-accent)',
          }}
          title="Cambiar tema"
        >
          {theme === 'dark' ? '🌙 Calabozo' : '☀️ Pergamino'}
        </button>
      </div>
    </nav>
  )
}