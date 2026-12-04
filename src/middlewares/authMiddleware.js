const { verificarToken } = require('../utils/jwt')

const autenticar = (req, res, next) => {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Token no proporcionado.' })
    }

    const token = authHeader.split(' ')[1]

    try {
        const payload = verificarToken(token)
        req.usuario = payload
        next()
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ mensaje: 'El token ha expirado.' })
        }

        return res.status(401).json({ mensaje: 'Token invalido.' })
    }
}

const autorizar = (...rolesPermitidos) => {
    return (req, res, next) => {
        if (!req.usuario) {
            return res.status(401).json({ mensaje: 'No autenticado.' })
        }

        if (!rolesPermitidos.includes(req.usuario.rol)) {
            return res.status(403).json({ mensaje: 'No tienes permiso para realizar esta accion.' })
        }

        next()
    }
}

module.exports = {
    autenticar,
    autorizar
}
