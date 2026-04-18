import { redirect } from 'react-router'
import { useGameStore } from '~/store/useGameStore'

export async function clientLoader() {
  const playerName = useGameStore.getState().playerName
  if (!playerName) return redirect('/')
  return null
}

const mapData = [
  { id: "entrada", nombre: "Entrada de la Cueva", descripcion: "Un arco de piedra antigua cubierto de musgo te da la bienvenida.", direcciones: { norte: "pasillo", sur: null, este: null, oeste: null } },
  { id: "pasillo", nombre: "Pasillo de las Sombras", descripcion: "Antorchas que parpadean proyectan sombras danzantes en las paredes. Hay puertas en todas direcciones.", direcciones: { norte: "trono", sur: "entrada", este: "biblioteca", oeste: "celda" } },
  { id: "biblioteca", nombre: "Gran Biblioteca", descripcion: "Miles de libros polvorientos cubren cada pared desde el suelo hasta el techo.", direcciones: { norte: null, sur: null, este: null, oeste: "pasillo" } },
  { id: "celda", nombre: "Celda Olvidada", descripcion: "Una habitación pequeña y húmeda. Las marcas en las paredes parecen ser una cuenta regresiva.", direcciones: { norte: null, sur: null, este: "pasillo", oeste: null } },
  { id: "trono", nombre: "Salón del Trono", descripcion: "Un salón majestuoso y aterrador. Un trono tallado en hueso preside la estancia vacía.", direcciones: { norte: null, sur: "pasillo", este: null, oeste: null } },
]

export default function MapPage() {
  const currentLocationId = useGameStore((s) => s.currentLocationId)

  return (
    <div className="flex flex-col gap-6 mt-4">
      <h1 className="text-3xl font-bold text-amber-400">🗺️ Mapa del Mundo</h1>

      <div className="flex flex-col gap-4">
        {mapData.map((room) => {
          const isHere = room.id === currentLocationId
          return (
            <div
              key={room.id}
              className={`rounded-xl p-5 border transition-all
                ${isHere
                  ? 'bg-amber-900/40 border-amber-500 shadow-lg shadow-amber-900/30'
                  : 'bg-stone-800 border-stone-700'
                }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <h2 className={`text-lg font-bold ${isHere ? 'text-amber-300' : 'text-stone-200'}`}>
                  {room.nombre}
                </h2>
                {isHere && (
                  <span className="text-xs bg-amber-500 text-stone-900 font-bold px-2 py-0.5 rounded-full">
                    🚩 Estás aquí
                  </span>
                )}
              </div>
              <p className="text-stone-400 text-sm">{room.descripcion}</p>
              <div className="flex gap-2 mt-3 flex-wrap">
                {Object.entries(room.direcciones).map(([dir, dest]) => (
                  dest && (
                    <span key={dir} className="text-xs bg-stone-700 text-stone-300 px-2 py-1 rounded">
                      {dir} → {dest}
                    </span>
                  )
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}