const bcrypt = require('bcryptjs')
const UsuarioModel = require('../models/usuarioModel')
const { generarToken } = require('../utils/jwt')

const SALT_ROUNDS = 10

const AuthController = {
    async registro(req, res) {
        try {
            const { nombre, email, password } = req.body

            if (!nombre || !email || !password) {
                return res.status(400).json({ mensaje: 'El nombre, email y password son obligatorios.' })
            }

            if (password.length < 6) {
                return res.status(400).json({ mensaje: 'El password debe tener al menos 6 caracteres.' })
            }

            const existe = await UsuarioModel.obtenerPorEmail(email)

            if (existe) {
                return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email.' })
            }

            const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)

            const nuevoUsuario = await UsuarioModel.crear({
                nombre,
                email,
                password: passwordHash
            })

            const token = generarToken(nuevoUsuario)

            res.status(201).json({
                mensaje: 'Usuario registrado correctamente.',
                usuario: nuevoUsuario,
                token
            })
        } catch (error) {
            console.error(error)
            res.status(500).json({ mensaje: 'Error al registrar el usuario.' })
        }
    },

    async login(req, res) {
        try {
            const { email, password } = req.body

            if (!email || !password) {
                return res.status(400).json({ mensaje: 'El email y password son obligatorios.' })
            }

            const usuario = await UsuarioModel.obtenerPorEmail(email)

            if (!usuario) {
                return res.status(401).json({ mensaje: 'Credenciales inválidas.' })
            }

            const passwordValido = await bcrypt.compare(password, usuario.password)

            if (!passwordValido) {
                return res.status(401).json({ mensaje: 'Credenciales inválidas.' })
            }

            const token = generarToken(usuario)

            res.json({
                mensaje: 'Login exitoso.',
                usuario: {
                    id: usuario.id,
                    nombre: usuario.nombre,
                    email: usuario.email,
                    rol: usuario.rol
                },
                token
            })
        } catch (error) {
            console.error(error)
            res.status(500).json({ mensaje: 'Error al iniciar sesion.' })
        }
    },

    async perfil(req, res) {
        try {
            const usuario = await UsuarioModel.obtenerPorId(req.usuario.id)

            if (!usuario) {
                return res.status(404).json({ mensaje: 'Usuario no encontrado.' })
            }

            res.json(usuario)
        } catch (error) {
            console.error(error)
            res.status(500).json({ mensaje: 'Error obteniendo el perfil.' })
        }
    }
}

module.exports = AuthController
