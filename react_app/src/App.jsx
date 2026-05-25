import { useState, useEffect } from 'react'
function App() {
  const [data, setData] = useState("Cargando API...")
  useEffect(() => {
    fetch('https://api.sergiomxz.site/')
      .then(res => res.json())
      .then(res => setData(res.mensaje))
      .catch(err => setData("Error conectando a la API"))
  }, [])
  return <h2>Mensaje de la API: {data}</h2>
}
export default App
