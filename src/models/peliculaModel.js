const { pool } = require('../config/db')

const PeliculaModel = {
    async obtenerTodos() {
        const [filas] = await pool.query('SELECT * FROM peliculas')
        return filas
    },

    async obtenerPorId(id) {
        const [filas] = await pool.query('SELECT * FROM peliculas WHERE id = ?', [id])

        return filas[0]
    },

    async crear({ titulo, director, anio, genero, duracion }) {
        const [resultado] = await pool.query(
            'INSERT INTO peliculas (titulo, director, anio, genero, duracion) VALUES (?, ?, ?, ?, ?)',
            [titulo, director, anio, genero, duracion]
        )

        return { id: resultado.insertId, titulo, director, anio, genero, duracion }
    },

    async actualizar(id, { titulo, director, anio, genero, duracion }) {
        const [resultado] = await pool.query(
            'UPDATE peliculas SET titulo = ?, director = ?, anio = ?, genero = ?, duracion = ? WHERE id = ?',
            [titulo, director, anio, genero, duracion, id]
        )

        return resultado.affectedRows
    },

    async eliminar(id) {
        const [resultado] = await pool.query('DELETE FROM Peliculas WHERE id = ?', [id])
        return resultado.affectedRows
    }
 }

 module.exports = PeliculaModel