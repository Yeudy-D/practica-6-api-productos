require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

// Rutas de autenticación y productos
app.use('/auth', require('./routes/authRoutes'))
app.use('/productos', require('./routes/productoRoutes'))

// Conexión a MongoDB y arranque del servidor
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
