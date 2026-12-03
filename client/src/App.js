
import { useState, useEffect } from "react";
import "./App.css";

const API = "http://localhost:3001/estudiantes";

function App() {
    const [nombre, setNombre] = useState("");
    const [edad, setEdad] = useState(0);
    const [carrera, setCarrera] = useState("");
    const [correo, setCorreo] = useState("");
    const [semestre, setSemestre] = useState(0);

    const [registros, setRegistros] = useState([]);
    const [editIndex, setEditIndex] = useState(null);

    useEffect(() => {
        cargarEstudiantes();
    }, []);

    const limpiar = () => {
        setNombre("");
        setEdad(0);
        setCarrera("");
        setCorreo("");
        setSemestre(0);
    };

    const cargarEstudiantes = async () => {
        try {
            const response = await fetch(API);
            setRegistros(await response.json());
        } catch (error) {
            alert("Error al cargar los estudiantes");
        }
    };

    const registrarDatos = async (e) => {
        e.preventDefault();

        const body = JSON.stringify({
            nombre, edad, carrera, correo, semestre
        });

        const headers = {
            "Content-Type": "application/json"
        };

        try {
            if (editIndex !== null) {
                const estudiante = registros[editIndex];

                const response = await fetch(`${API}/${estudiante.id}`, {
                    method: "PUT",
                    headers,
                    body
                });

                if (response.ok) {
                    const nuevos = [...registros];

                    nuevos[editIndex] = {
                        ...estudiante,
                        nombre, edad, carrera, correo, semestre
                    };

                    setRegistros(nuevos);
                    setEditIndex(null);

                    alert("Estudiante actualizado correctamente");
                } else {
                    alert("Error al actualizar el estudiante");
                }

            } else {
                const response = await fetch(API, {
                    method: "POST",
                    headers,
                    body
                });

                const data = await response.json();

                if (response.ok) {
                    setRegistros([...registros, data]);
                    alert("Estudiante matriculado correctamente");
                } else {
                    alert("Error al matricular el estudiante");
                }
            }
        } catch (error) {
            alert("Error de conexión");
        }

        limpiar();
    };

    const eliminarRegistro = async (idx) => {
        const estudiante = registros[idx];

        try {
            const response = await fetch(`${API}/${estudiante.id}`, {
                method: "DELETE"
            });

            if (response.ok) {
                setRegistros(registros.filter((_, i) => i !== idx));

                if (editIndex === idx) {
                    setEditIndex(null);
                    limpiar();
                }

                alert("Estudiante eliminado correctamente");
            } else {
                alert("Error al eliminar el estudiante");
            }
        } catch (error) {
            alert("Error de conexión");
        }
    };

    const editarRegistro = (idx) => {
        const reg = registros[idx];

        setNombre(reg.nombre);
        setEdad(reg.edad);
        setCarrera(reg.carrera);
        setCorreo(reg.correo);
        setSemestre(reg.semestre);

        setEditIndex(idx);
    };

    return (
        <div className="App">
            <header className="encabezado">

                <div className="logo-universidad">
                    <span className="logo-placeholder">
                        <img
                            src="/logo-universidad.png"
                            alt="Logo de la universidad"
                        />
                    </span>
                </div>

                <div className="titulo-sistema">
                    <h1>Sistema de Gestión de Matrículas</h1>
                    <p>Administración y registro de estudiantes</p>
                </div>

            </header>
            <div className="datos">
                <label>Nombre:
                    <input type="text" value={nombre}
                        onChange={(e) => setNombre(e.target.value)} />
                </label>

                <label>Edad:
                    <input type="number" value={edad}
                        onChange={(e) => setEdad(Number(e.target.value))} />
                </label>

                <label>Carrera:
                    <input type="text" value={carrera}
                        onChange={(e) => setCarrera(e.target.value)} />
                </label>

                <label>Correo:
                    <input type="text" value={correo}
                        onChange={(e) => setCorreo(e.target.value)} />
                </label>

                <label>Semestre:
                    <input type="number" value={semestre}
                        onChange={(e) => setSemestre(Number(e.target.value))} />
                </label>

                <button onClick={registrarDatos}>
                    {editIndex !== null ? "Actualizar" : "Matricular"}
                </button>
            </div>

            {registros.length > 0 && (
                <div className="tabla-container">
                    <table className="tabla-registros">
                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>Edad</th>
                                <th>Carrera</th>
                                <th>Correo</th>
                                <th>Semestre</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {registros.map((reg, idx) => (
                                <tr key={idx}>
                                    <td>{reg.nombre}</td>
                                    <td>{reg.edad}</td>
                                    <td>{reg.carrera}</td>
                                    <td>{reg.correo}</td>
                                    <td>{reg.semestre}</td>
                                    <td>
                                        <button
                                            className="btn-editar"
                                            onClick={() => editarRegistro(idx)}>
                                            Editar
                                        </button>

                                        <button
                                            className="btn-eliminar"
                                            onClick={() => eliminarRegistro(idx)}>
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default App;
