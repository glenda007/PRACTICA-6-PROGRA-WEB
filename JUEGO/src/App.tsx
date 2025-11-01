import { useState, useEffect } from "react"
import Pieza from "./components/Pieza"
import Ranking from "./components/Ranking"
import { useEjemplo } from "./store/useStoreEjemplo"

function App() {
  const { saveList } = useEjemplo()

  const matrizObjetivo = [
    null, "/img/imagen1.jpg", "/img/imagen2.jpg",
    "/img/imagen3.jpg", "/img/imagen4.jpg", "/img/imagen5.jpg",
    "/img/imagen6.jpg", "/img/imagen7.jpg", "/img/imagen8.jpg"
  ]

  const [matriz, setMatriz] = useState<(string | null)[]>(matrizObjetivo)
  const [piezaSelect, setPiezaSelect] = useState<number | null>(null)
  const [movimientos, setMovimientos] = useState<number>(0)
  const [juegoCompletado, setJuegoCompletado] = useState<boolean>(false)
  const [mostrarRanking, setMostrarRanking] = useState<boolean>(false)
  const [nombreJugador, setNombreJugador] = useState<string>("")

  const desordenarMatriz = (array: (string | null)[]) => {
    const nuevoArray = [...array]
    for (let i = nuevoArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      const temp = nuevoArray[i]
      nuevoArray[i] = nuevoArray[j]
      nuevoArray[j] = temp
    }
    return nuevoArray
  }

  useEffect(() => {
    reiniciarJuego()
  }, [])

  useEffect(() => {
    const esCompletado = JSON.stringify(matriz) === JSON.stringify(matrizObjetivo)
    if (esCompletado && movimientos > 0) {
      setJuegoCompletado(true)
    }
  }, [matriz, movimientos])

  const reiniciarJuego = () => {
    const matrizDesordenada = desordenarMatriz(matrizObjetivo)
    setMatriz(matrizDesordenada)
    setPiezaSelect(null)
    setMovimientos(0)
    setJuegoCompletado(false)
    setNombreJugador("")
  }

  const seleccionarPiezas = (indice: number) => {
    if (!juegoCompletado && matriz[indice] !== null) {
      setPiezaSelect(indice)
    }
  }

  const moverPieza = (indice: number) => {
    if (!juegoCompletado && piezaSelect !== null && validar(indice)) {
      setMovimientos(prev => prev + 1)
      setMatriz(prevList => {
        const nuevaLista = [...prevList]
        // Intercambiar la pieza seleccionada con el espacio vacío
        nuevaLista[indice] = prevList[piezaSelect]
        nuevaLista[piezaSelect] = null
        return nuevaLista
      })
      setPiezaSelect(null)
    }
  }

  const validar = (indice: number): boolean => {
    if (piezaSelect === null || matriz[indice] !== null) {
      return false
    }

    const filaActual = Math.floor(piezaSelect / 3)
    const columnaActual = piezaSelect % 3
    const filaDestino = Math.floor(indice / 3)
    const columnaDestino = indice % 3

    const esAdyacente = 
      (Math.abs(filaActual - filaDestino) === 1 && columnaActual === columnaDestino) ||
      (Math.abs(columnaActual - columnaDestino) === 1 && filaActual === filaDestino)

    return esAdyacente
  }

  const guardarPuntuacion = () => {
    if (nombreJugador.trim() !== "") {
      saveList(nombreJugador.trim(), movimientos)
      setMostrarRanking(true)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      <h1 className="text-3xl font-bold text-center mb-2">Rompecabezas Deslizante</h1>
      
      <div className="text-center mb-4">
        <div className="bg-gray-800 inline-block px-6 py-2 rounded-lg">
          <p className="text-xl font-semibold">Movimientos: <span className="text-green-400">{movimientos}</span></p>
          <p className="text-sm text-gray-400">
            {juegoCompletado ? "🎉 ¡Completado!" : `Pieza seleccionada: ${piezaSelect !== null ? piezaSelect : "Ninguna"}`}
          </p>
        </div>
      </div>

      <div className="flex justify-center gap-4 mb-6">
        <button 
          onClick={reiniciarJuego} 
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors"
        >
          Reiniciar Juego
        </button>
        
        <button 
          onClick={() => setMostrarRanking(!mostrarRanking)} 
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded transition-colors"
        >
          {mostrarRanking ? "Ocultar Ranking" : "Ver Ranking"}
        </button>
      </div>

      <div className='flex justify-center items-center mb-8'>
        <div className="border-2 border-gray-600 aspect-square w-96 max-w-full grid grid-cols-3 gap-1 p-1 bg-gray-800 rounded-lg">
          {matriz.map((pieza, index) => (
            <Pieza 
              letra={pieza} 
              key={index} 
              seleccionarPiezas={seleccionarPiezas} 
              indice={index} 
              moverPieza={moverPieza}
              deshabilitado={juegoCompletado}
            />
          ))}
        </div>
      </div>

      {juegoCompletado && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 p-6 rounded-lg max-w-md w-full">
            <h2 className="text-2xl font-bold text-center mb-4 text-green-400">¡Felicidades! 🎉</h2>
            <p className="text-center mb-4">Completaste el rompecabezas en <span className="text-yellow-400 font-bold">{movimientos}</span> movimientos</p>
            
            {!mostrarRanking ? (
              <>
                <input
                  type="text"
                  placeholder="Ingresa tu nombre"
                  value={nombreJugador}
                  onChange={(e) => setNombreJugador(e.target.value)}
                  className="w-full p-3 bg-gray-700 rounded mb-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  maxLength={20}
                />
                <button
                  onClick={guardarPuntuacion}
                  disabled={nombreJugador.trim() === ""}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white p-3 rounded transition-colors"
                >
                  Guardar Puntuación
                </button>
              </>
            ) : (
              <button
                onClick={() => setMostrarRanking(false)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded transition-colors"
              >
                Cerrar
              </button>
            )}
          </div>
        </div>
      )}

      {mostrarRanking && <Ranking />}
    </div>
  )
}

export default App