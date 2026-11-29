require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models/Producto')

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

// Conexión a MongoDB mediante Mongoose
mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado a MongoDB correctamente')
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    })
    .catch((error) => {
        console.error('Error de conexión a MongoDB:', error.message)
    })

// GET /productos - Listar todos los productos desde MongoDB
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find()
        return res.status(200).json(productos)
    } catch (error) {
        return res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
})

// GET /productos/:id - Obtener un producto por su _id
app.get('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        return res.status(200).json(producto)
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }
        return res.status(500).json({ mensaje: 'Error al consultar el producto' })
    }
})

// POST /productos - Crear un nuevo producto en MongoDB
app.post('/productos', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        if (!nombre || !descripcion || precio === undefined || precio === null || precio === '') {
            return res.status(400).json({
                mensaje: 'Los campos nombre, descripcion y precio son obligatorios'
            })
        }

        const precioNumerico = Number(precio)
        if (Number.isNaN(precioNumerico) || precioNumerico < 0) {
            return res.status(400).json({
                mensaje: 'El precio debe ser un numero valido y no negativo'
            })
        }

        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio: precioNumerico
        })

        return res.status(201).json(nuevoProducto)
    } catch (error) {
        console.error('Error real en POST /productos:', error)
        return res.status(500).json({
            mensaje: 'Error al crear el producto',
            detalle: error.message
        })
    }
})

// PUT /productos/:id - Actualizar un producto existente en MongoDB
app.put('/productos/:id', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        if (
            !nombre ||
            !descripcion ||
            precio === undefined ||
            precio === null ||
            precio === ''
        ) {
            return res.status(400).json({
                mensaje: 'Los campos nombre, descripcion y precio son obligatorios'
            })
        }

        const precioNumerico = Number(precio)
        if (Number.isNaN(precioNumerico) || precioNumerico < 0) {
            return res.status(400).json({
                mensaje: 'El precio debe ser un numero valido y no negativo'
            })
        }

        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            {
                nombre,
                descripcion,
                precio: precioNumerico
            },
            { new: true, runValidators: true }
        )

        if (!productoActualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        return res.status(200).json(productoActualizado)
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }
        if (error.name === 'ValidationError') {
            return res.status(400).json({ mensaje: error.message })
        }
        return res.status(500).json({ mensaje: 'Error al actualizar el producto' })
    }
})

// DELETE /productos/:id - Eliminar un producto por su _id
app.delete('/productos/:id', async (req, res) => {
    try {
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        return res.status(200).json({
            mensaje: 'Producto eliminado',
            producto: productoEliminado
        })
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }
        return res.status(500).json({ mensaje: 'Error al eliminar el producto' })
    }
})