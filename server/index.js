// get - obtener
// post - crear
// put - actualizar
// delete - eliminar

const express = require('express');
const cors = require('cors'); // cors permite que el frontend se comunique con el backend
const db = require('./db.js');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/estudiantes', (req, res) => {
    db.query("SELECT * FROM estudiantes", (err, results) => {
        if (err) return res.status(500).json({error: "Error al obtener los estudiantes"});
        res.json(results);
    });
});

app.post("/estudiantes", (req, res) => {
    const {nombre, edad, carrera, correo, semestre} = req.body;

    if (!nombre || !edad || !carrera || !correo || !semestre) {
        return res.status(400).json({error: "Todos los campos deben ser requeridos"});    
    }
    const sql = "INSERT INTO estudiantes(nombre, edad, carrera, correo, semestre) VALUES(?,?,?,?,?)";
    db.query(sql, [nombre, edad, carrera, correo, semestre], (err, result) => {
        if (err) return res.status(500).json({error: "Error al matricular al estudiante"});
        res.json({id: result.insertId, nombre, edad, carrera, correo, semestre});
    });
});


app.put("/estudiantes/:id", (req, res) => {
    const { nombre, edad, carrera, correo, semestre } = req.body;

    const sql = `
        UPDATE estudiantes
        SET nombre = ?, edad = ?, carrera = ?, correo = ?, semestre = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [nombre, edad, carrera, correo, semestre, req.params.id],
        (err, result) => {
            if (err) {
                console.error("Error al actualizar:", err);
                return res.status(500).json({
                    error: "Error al actualizar al estudiante"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    error: "No se encontró el estudiante o no hubo cambios"
                });
            }

            res.json({
                message: "Estudiante actualizado correctamente"
            });
        }
    );
});


app.delete("/estudiantes/:id", (req, res) => {
    const sql = "DELETE FROM estudiantes WHERE id = ?";

    db.query(sql, [req.params.id], (err, result) => {
        if (err) {
            console.error("Error al eliminar:", err);
            return res.status(500).json({
                error: "Error al eliminar al estudiante"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: "No se encontró el estudiante"
            });
        }

        res.json({
            message: "Estudiante eliminado correctamente"
        });
    });
});


app.listen(3001, () => console.log("Servidor corriendo por el puerto 3001"));