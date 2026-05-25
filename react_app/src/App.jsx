import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'https://api.sergiomxz.site'

function App() {
  const [registros, setRegistros] = useState([])
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const cargarRegistros = async () => {
    try {
      const res = await fetch(`${API_URL}/registros`)
      if (res.ok) {
        const data = await res.json()
        setRegistros(data)
      }
    } catch (err) {
      setMensaje('Error al conectar con la API')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    cargarRegistros()
  }, [])

  const agregarRegistro = async (e) => {
    e.preventDefault()
    if (!nombre.trim()) return
    setSubmitting(true)
    try {
      const res = await fetch(`${API_URL}/registros`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, descripcion })
      })
      if (res.ok) {
        setNombre('')
        setDescripcion('')
        setMensaje('Registro agregado correctamente')
        cargarRegistros()
      } else {
        setMensaje('Error al agregar registro')
      }
    } catch (err) {
      setMensaje('Error de conexión')
    } finally {
      setSubmitting(false)
      setTimeout(() => setMensaje(''), 3000)
    }
  }

  const eliminarRegistro = async (id) => {
    try {
      const res = await fetch(`${API_URL}/registros/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setMensaje('Registro eliminado')
        cargarRegistros()
      }
    } catch (err) {
      setMensaje('Error al eliminar')
    } finally {
      setTimeout(() => setMensaje(''), 3000)
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📋 Panel de Registros</h1>
        <p className="subtitle">Conectado a FastAPI + PostgreSQL</p>
      </header>

      {mensaje && <div className="toast">{mensaje}</div>}

      <section className="form-section">
        <h2>Agregar nuevo registro</h2>
        <form onSubmit={agregarRegistro} className="form">
          <div className="form-group">
            <label htmlFor="nombre">Nombre</label>
            <input
              id="nombre"
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej: Mi registro"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="descripcion">Descripción</label>
            <input
              id="descripcion"
              type="text"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Ej: Descripción opcional"
            />
          </div>
          <button type="submit" disabled={submitting} className="btn-primary">
            {submitting ? 'Guardando...' : '+ Agregar Registro'}
          </button>
        </form>
      </section>

      <section className="table-section">
        <h2>Registros ({registros.length})</h2>
        {loading ? (
          <p className="loading">Cargando registros...</p>
        ) : registros.length === 0 ? (
          <p className="empty">No hay registros aún. Agrega uno arriba.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Descripción</th>
                  <th>Fecha</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {registros.map((r) => (
                  <tr key={r.id}>
                    <td>{r.id}</td>
                    <td>{r.nombre}</td>
                    <td>{r.descripcion || '—'}</td>
                    <td>{new Date(r.fecha_creacion).toLocaleString()}</td>
                    <td>
                      <button
                        onClick={() => eliminarRegistro(r.id)}
                        className="btn-delete"
                        aria-label={`Eliminar registro ${r.nombre}`}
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
        <p>React + Vite | Consumiendo <a href={`${API_URL}/docs`} target="_blank" rel="noopener noreferrer">FastAPI</a></p>
      </footer>
    </div>
  )
}

export default App
