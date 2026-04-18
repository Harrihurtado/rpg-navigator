import { create } from 'zustand'
import mapData from '~/data/map.json'

// Definimos los tipos
interface Room {
  id: string
  nombre: string
  descripcion: string
  direcciones: {
    norte: string | null
    sur: string | null
    este: string | null
    oeste: string | null
  }
}

interface GameState {
  playerName: string
  currentLocationId: string
  setPlayerName: (name: string) => void
  move: (direction: 'norte' | 'sur' | 'este' | 'oeste') => void
  getCurrentRoom: () => Room | undefined
}

export const useGameStore = create<GameState>((set, get) => ({
  playerName: '',
  currentLocationId: 'entrada',

  setPlayerName: (name) => set({ playerName: name }),

  move: (direction) => {
    const currentRoom = get().getCurrentRoom()
    if (!currentRoom) return

    const nextRoomId = currentRoom.direcciones[direction]
    if (nextRoomId) {
      set({ currentLocationId: nextRoomId })
    }
  },

  getCurrentRoom: () => {
    const { currentLocationId } = get()
    return (mapData as Room[]).find((room) => room.id === currentLocationId)
  },
}))