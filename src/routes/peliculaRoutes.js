const express = require('express')
const router = express.Router()
const PeliculaController = require('../controllers/peliculaController')
const { autenticar, autorizar } = require('../middlewares/authMiddleware')

router.get('/', autenticar, PeliculaController.listar)
router.get('/:id', autenticar, PeliculaController.obtener)

router.post('/', autenticar, autorizar('admin'), PeliculaController.crear)
router.put('/:id', autenticar, autorizar('admin'), PeliculaController.actualizar)
router.patch('/:id', autenticar, autorizar('admin'), PeliculaController.actualizarParcial)
router.delete('/:id', autenticar, autorizar('admin'), PeliculaController.eliminar)

module.exports = router
