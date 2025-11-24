import React, { useState, useEffect } from 'react';
import axios from 'axios';
import bgImage from './3.png';
import './App.css';

const apiBase = process.env.REACT_APP_API_BASE || 'http://localhost:5272/api/Estudiante';

export default function App() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [form, setForm] = useState({ Nombre:'', Celular:'', Email:'' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchAll() }, []);

  async function fetchAll() {
    try {
      const res = await axios.get(apiBase);
      setEstudiantes(res.data);
    } catch (e) { console.error(e); }
  }

  async function create() {
    if(!form.Nombre) return alert('El nombre es requerido');
    await axios.post(apiBase, form);
    setForm({ Nombre:'', Celular:'', Email:'' });
    fetchAll();
  }

  async function updateContacto(id) {
    try {
      await axios.put(`${apiBase}/${id}`, form);
      setForm({ Nombre:'', Celular:'', Email:'' });
      setEditingId(null);
      fetchAll();
      alert('Actualización exitosa');
    } catch (error) {
      console.error(error);
      alert('Error al actualizar el estudiante');
    }
  }

  async function deleteEstudiante(id) {
    await axios.delete(`${apiBase}/${id}`);
    fetchAll();
  }

  return (
    <div className="app-container" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="overlay"></div>
      <header><h1>Estudiante Contacto - SAADS</h1></header>

      <div className="content">
        <div className="form-container">
          <h3>{editingId ? 'Editar contacto' : 'Nuevo estudiante'}</h3>

          <input
            placeholder='Nombre'
            value={form.Nombre}
            onChange={e => setForm({...form, Nombre: e.target.value})}
          />
          <input
            placeholder='Celular'
            value={form.Celular}
            onChange={e => setForm({...form, Celular: e.target.value})}
          />
          <input
            placeholder='Email'
            value={form.Email}
            onChange={e => setForm({...form, Email: e.target.value})}
          />

          {editingId ? (
            <button onClick={() => updateContacto(editingId)}>Actualizar</button>
          ) : (
            <button onClick={create}>Crear</button>
          )}
        </div>

        <div className="table-container">
          <h3>Estudiantes</h3>
          <table>
            <thead>
              <tr><th>Id</th><th>Nombre</th><th>Celular</th><th>Email</th><th>Acciones</th></tr>
            </thead>
            <tbody>
              {estudiantes.map(s => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.nombre}</td>
                  <td>{s.celular}</td>
                  <td>{s.email}</td>
                  <td>
                    <button onClick={() => {
                      setEditingId(s.id);
                      setForm({ Nombre: s.nombre, Celular: s.celular, Email: s.email });
                    }}>Editar</button>
                    <button onClick={() => deleteEstudiante(s.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
