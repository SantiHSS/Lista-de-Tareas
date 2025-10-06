import React, { useEffect, useState } from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
const API = "http://localhost:3001/api/tareas";

function App() {
  const [tareas, setTareas] = useState([]);
  const [titulo, setTitulo] = useState("");
  useEffect(() => {
    cargarTareas();
  }, []);
  const cargarTareas = async () => {
    const res = await axios.get(API);
    setTareas(res.data);
  };
  const crearTarea = async (e) => {
    e.preventDefault();

    // Validar que el campo no esté vacío
    if (!titulo.trim()) return;
    await axios.post(API, { titulo });
    setTitulo("");
    cargarTareas();
  };
  const cambiarEstado = async (id, completada) => {
    await axios.put(`${API}/${id}`, { completada: !completada });
    cargarTareas();
  };
  const eliminarTarea = async (id) => {
    await axios.delete(`${API}/${id}`);
    cargarTareas();
  };
  return (
    <div className="container py-5">
      <h1 className="mb-4 text-center">📋 Lista de Tareas</h1>
      <form onSubmit={crearTarea} className="input-group mb-4">
        <input
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          className="form-control"
          placeholder="Escribe una tarea"
        />
        <button type="submit" className="btn btn-primary">
          Agregar
        </button>
      </form>
      <ul className="list-group">
        {tareas.map((t) => (
          <li
            key={t.id}
            className={`list-group-item d-flexjustify-content-between align-items-center ${t.completada ? "list-group-item-success" : ""}`}>

            <span
              onClick={() => cambiarEstado(t.id, t.completada)}
              style={{
                cursor: "pointer", textDecoration:

                  t.completada ? "line-through" : "none"
              }}

            >
              {t.titulo}
            </span>
            <button onClick={() => eliminarTarea(t.id)}

              className="btn btn-sm btn-danger">

              🗑
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;