import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useGameStore } from '~/store/useGameStore'

export const ssr = false

export default function Home() {
  const [name, setName] = useState('')
  const setPlayerName = useGameStore((s) => s.setPlayerName)
  const navigate = useNavigate()

  const handleStart = () => {
    if (!name.trim()) return
    setPlayerName(name.trim())
    navigate('/game')
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8">

      {/* Título */}
      <div className="text-center">
        <h1 className="text-5xl font-bold text-amber-400 tracking-widest uppercase mb-2">
          ⚔️ RPG Navigator
        </h1>
        <p className="text-stone-400 text-lg">
          Adéntrate en la oscuridad. Tu destino te espera.
        </p>
      </div>

      {/* Formulario */}
      <div className="bg-stone-800 border border-amber-800/40 rounded-xl p-8 w-full max-w-md flex flex-col gap-4 shadow-xl">
        <label className="text-stone-300 text-sm font-medium tracking-wide uppercase">
          ¿Cómo te llamas, aventurero?
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleStart()}
          placeholder="Ej: Kael el Oscuro..."
          className="bg-stone-900 border border-stone-600 rounded-lg px-4 py-3
            text-stone-100 placeholder-stone-500 focus:outline-none
            focus:border-amber-500 transition-colors"
        />
        <button
          onClick={handleStart}
          disabled={!name.trim()}
          className="mt-2 bg-amber-600 hover:bg-amber-500 disabled:bg-stone-700
            disabled:text-stone-500 disabled:cursor-not-allowed text-stone-900
            font-bold py-3 rounded-lg transition-colors tracking-wide uppercase"
        >
          Comenzar Aventura
        </button>
      </div>
    </div>
  )
}