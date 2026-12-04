const express = require('express')
const router = express.Router()
const verificarToken = require('../middlewares/auth')
const {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController')

// Rutas públicas de consulta
router.get('/', obtenerProductos)
router.get('/:id', obtenerProductoPorId)

// Rutas protegidas con JWT
router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, eliminarProducto)

module.exports = router

