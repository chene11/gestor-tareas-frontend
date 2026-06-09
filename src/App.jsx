import { useState, useEffect } from "react"
import "./App.css"

function App() {
  const [tareas, setTareas] = useState([])
  const [nuevaTarea, setNuevaTarea] = useState("")

  useEffect(() => {
    obtenerTareas()
  }, [])

  const obtenerTareas = async () => {
    const respuesta = await fetch("http://localhost:4000/tareas")
    const datos = await respuesta.json()
    setTareas(datos)
  }

  const agregarTarea = async () => {
    if(nuevaTarea.trim() === "") return
    await fetch("http://localhost:4000/tareas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo: nuevaTarea })
    })
    setNuevaTarea("")
    obtenerTareas()
  }

  const eliminarTarea = async (id) => {
    await fetch(`http://localhost:4000/tareas/${id}`, {
      method: "DELETE"
    })
    obtenerTareas()
  }

  return (
    <div className="app">
      <h1>Gestor de Tareas</h1>
      
      <div className="formulario">
        <input
          type="text"
          placeholder="Nueva tarea..."
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
        />
        <button onClick={agregarTarea}>Agregar</button>
      </div>

      <ul className="lista">
        {tareas.map((tarea) => (
          <li key={tarea.id} className="tarea">
            <span>{tarea.titulo}</span>
            <button onClick={() => eliminarTarea(tarea.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App