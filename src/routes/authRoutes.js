const express = require('express')
const router = express.Router()
const AuthController = require('../controllers/authController')
const { autenticar } = require('../middlewares/authMiddleware')

router.post('/registro', AuthController.registro)
router.post('/login', AuthController.login)
router.get('/perfil', autenticar, AuthController.perfil)

module.exports = router