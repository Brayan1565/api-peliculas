require('dotenv').config()
const bcrypt = require('bcryptjs')
const { pool } = require('../config/db')
const UsuarioModel = require('../models/usuarioModel')

const crearAdmin = async () => {
    const [nombre, email, password] = process.argv.slice(2)

    if (!nombre || !email || !password) {
        console.log('Uso: npm run crear-admin -- "Nombre" email password')
        process.exit(1)
    }

    try {
        const existe = await UsuarioModel.obtenerPorEmail(email)

        if (existe) {
            await pool.query('UPDATE usuarios SET rol = ? WHERE email = ?', ['admin', email])
            console.log(`El usuario ${email} ya existia: ahora tiene el rol admin.`)
        } else {
            const passwordHash = await bcrypt.hash(password, 10)
            await UsuarioModel.crear({ nombre, email, password: passwordHash, rol: 'admin' })
            console.log(`Administrador ${email} creado correctamente.`)
        }
    } catch (error) {
        console.error('Error creando el administrador:', error.message)
    } finally {
        await pool.end()
    }
}

crearAdmin()