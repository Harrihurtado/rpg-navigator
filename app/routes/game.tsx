import { redirect } from 'react-router'
import { useGameStore } from '~/store/useGameStore'

const DIRECTIONS = [
  { key: 'norte', label: '▲ Norte' },
  { key: 'sur',   label: '▼ Sur'   },
  { key: 'este',  label: '▶ Este'  },
  { key: 'oeste', label: '◀ Oeste' },
] as const

export async function clientLoader() {
  const playerName = useGameStore.getState().playerName
  if (!playerName) return redirect('/')
  return null
}

const mapData = [
  { id: "entrada", nombre: "Entrada de la Cueva", descripcion: "Un arco de piedra antigua cubierto de musgo te da la bienvenida. El aire es gélido y huele a tierra mojada.", direcciones: { norte: "pasillo", sur: null, este: null, oeste: null } },
  { id: "pasillo", nombre: "Pasillo de las Sombras", descripcion: "Antorchas que parpadean proyectan sombras danzantes en las paredes. Hay puertas en todas direcciones.", direcciones: { norte: "trono", sur: "entrada", este: "biblioteca", oeste: "celda" } },
  { id: "biblioteca", nombre: "Gran Biblioteca", descripcion: "Miles de libros polvorientos cubren cada pared desde el suelo hasta el techo.", direcciones: { norte: null, sur: null, este: null, oeste: "pasillo" } },
  { id: "celda", nombre: "Celda Olvidada", descripcion: "Una habitación pequeña y húmeda. Las marcas en las paredes parecen ser una cuenta regresiva.", direcciones: { norte: null, sur: null, este: "pasillo", oeste: null } },
  { id: "trono", nombre: "Salón del Trono", descripcion: "Un salón majestuoso y aterrador. Un trono tallado en hueso preside la estancia vacía.", direcciones: { norte: null, sur: "pasillo", este: null, oeste: null } },
]

export default function Game() {
  const { playerName, currentLocationId, move } = useGameStore()
  const currentRoom = mapData.find((r) => r.id === currentLocationId)

  if (!currentRoom) return <p className="text-center text-red-400">Sala no encontrada.</p>

  return (
    <div className="flex flex-col gap-8 mt-4">
      <div>
        <p className="text-stone-400 text-sm uppercase tracking-widest mb-1">
          🧙 {playerName}
        </p>
        <h1 className="text-3xl font-bold text-amber-400">
          {currentRoom.nombre}
        </h1>
      </div>

      <div className="bg-stone-800 border border-amber-800/30 rounded-xl p-6 shadow-lg">
        <p className="text-stone-300 text-lg leading-relaxed italic">
          "{currentRoom.descripcion}"
        </p>
      </div>

      <div>
        <p className="text-stone-500 text-sm uppercase tracking-widest mb-4">
          ¿Hacia dónde vas?
        </p>
        <div className="grid grid-cols-2 gap-3">
          {DIRECTIONS.map(({ key, label }) => {
            const available = currentRoom.direcciones[key] !== null
            return (
              <button
                key={key}
                onClick={() => move(key)}
                disabled={!available}
                className={`py-4 rounded-lg font-semibold tracking-wide transition-all
                  ${available
                    ? 'bg-stone-700 hover:bg-amber-700 hover:text-stone-900 text-stone-100 cursor-pointer'
                    : 'bg-stone-800/50 text-stone-600 cursor-not-allowed'
                  }`}
              >
                {label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}