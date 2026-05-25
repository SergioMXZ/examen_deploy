import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'https://api.sergiomxz.site'

function App() {
  const [jugadores, setJugadores] = useState([])
  const [nombre, setNombre] = useState('')
  const [equipo, setEquipo] = useState('')
  const [posicion, setPosicion] = useState('')
  const [numero, setNumero] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [stats, setStats] = useState({ total_jugadores: 0, total_equipos: 0 })

  const cargarJugadores = async () => {
    try {
      const res = await fetch(`${API_URL}/jugadores`)
      if (res.ok) {
        const data = await res.json()
        setJugadores(data)
      }
    } catch (err) {
      setMensaje('❌ Error al conectar con la API')
    } finally {
      setLoading(false)
    }
  }

  const cargarStats = async () => {
    try {
      const res = await fetch(`${API_URL}/stats`)
      if (res.ok) {
        const data = await res.json()
        setStats(data)
      }
    } catch (err) { /* silencioso */ }
  }

  useEffect(() => {
    cargarJugadores()
    cargarStats()
  }, [])

  const agregarJugador = async (e) => {
    e.preventDefault()
    if (!nombre.trim()) return
    setSubmitting(true)
    try {
      const res = await fetch(`${API_URL}/jugadores`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre,
          equipo,
          posicion,
          numero: numero ? parseInt(numero) : 0
        })
      })
      if (res.ok) {
        setNombre('')
        setEquipo('')
        setPosicion('')
        setNumero('')
        setMensaje('⚽ Jugador registrado correctamente')
        cargarJugadores()
        cargarStats()
      } else {
        setMensaje('❌ Error al registrar jugador')
      }
    } catch (err) {
      setMensaje('❌ Error de conexión')
    } finally {
      setSubmitting(false)
      setTimeout(() => setMensaje(''), 3000)
    }
  }

  const eliminarJugador = async (id) => {
    try {
      const res = await fetch(`${API_URL}/jugadores/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setMensaje('🗑️ Jugador eliminado')
        cargarJugadores()
        cargarStats()
      }
    } catch (err) {
      setMensaje('❌ Error al eliminar')
    } finally {
      setTimeout(() => setMensaje(''), 3000)
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>⚽ Gestión de Jugadores</h1>
        <p className="subtitle">Panel de administración de plantilla futbolística</p>
        <div className="stats-bar">
          <span className="stat-badge">🏃 {stats.total_jugadores} jugadores</span>
          <span className="stat-badge">🏟️ {stats.total_equipos} equipos</span>
        </div>
      </header>

      {mensaje && <div className="toast">{mensaje}</div>}

      <section className="form-section">
        <h2>➕ Registrar Jugador</h2>
        <form onSubmit={agregarJugador} className="form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nombre">Nombre del jugador</label>
              <input
                id="nombre"
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej: Lionel Messi"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="equipo">Equipo</label>
              <input
                id="equipo"
                type="text"
                value={equipo}
                onChange={(e) => setEquipo(e.target.value)}
                placeholder="Ej: Inter Miami"
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="posicion">Posición</label>
              <select
                id="posicion"
                value={posicion}
                onChange={(e) => setPosicion(e.target.value)}
              >
                <option value="">Seleccionar...</option>
                <option value="Portero">Portero</option>
                <option value="Defensa">Defensa</option>
                <option value="Mediocampista">Mediocampista</option>
                <option value="Delantero">Delantero</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="numero">Número</label>
              <input
                id="numero"
                type="number"
                min="1"
                max="99"
                value={numero}
                onChange={(e) => setNumero(e.target.value)}
                placeholder="Ej: 10"
              />
            </div>
            <button type="submit" disabled={submitting} className="btn-primary">
              {submitting ? 'Guardando...' : '⚽ Registrar'}
            </button>
          </div>
        </form>
      </section>

      <section className="table-section">
        <h2>📋 Plantilla ({jugadores.length})</h2>
        {loading ? (
          <p className="loading">Cargando jugadores...</p>
        ) : jugadores.length === 0 ? (
          <p className="empty">No hay jugadores registrados. ¡Agrega el primero!</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Jugador</th>
                  <th>Equipo</th>
                  <th>Posición</th>
                  <th>Dorsal</th>
                  <th>Registro</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {jugadores.map((j) => (
                  <tr key={j.id}>
                    <td>{j.id}</td>
                    <td className="player-name">{j.nombre}</td>
                    <td><span className="team-badge">{j.equipo || '—'}</span></td>
                    <td><span className={`pos-badge pos-${(j.posicion || '').toLowerCase()}`}>{j.posicion || '—'}</span></td>
                    <td className="dorsal">{j.numero || '—'}</td>
                    <td className="date">{j.fecha_registro ? new Date(j.fecha_registro).toLocaleDateString() : '—'}</td>
                    <td>
                      <button
                        onClick={() => eliminarJugador(j.id)}
                        className="btn-delete"
                        aria-label={`Eliminar jugador ${j.nombre}`}
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <footer className="app-footer">
        <p>⚽ React + Vite | Consumiendo <a href={`${API_URL}/docs`} target="_blank" rel="noopener noreferrer">FastAPI</a></p>
      </footer>
    </div>
  )
}

export default App
