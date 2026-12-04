const { pool } = require('../config/db')

const UsuarioModel = {
    async obtenerPorEmail(email) {
        const [filas] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email])
        return filas[0]
    },

    async obtenerPorId(id) {
        const [filas] = await pool.query(
            'SELECT id, nombre, email, rol, creado_en FROM usuarios WHERE id = ?',
            [id]
        )
        return filas[0]
    },

    async crear({ nombre, email, password, rol = 'usuario' }) {
        const [resultado] = await pool.query(
            'INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)',
            [nombre, email, password, rol]
        )

        return { id: resultado.insertId, nombre, email, rol }
    }
}

module.exports = UsuarioModel
