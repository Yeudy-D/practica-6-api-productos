const mongoose = require('mongoose')

// Esquema del usuario para registro y autenticación
const usuarioSchema = new mongoose.Schema(
    {
        nombre: {
            type: String,
            required: [true, 'El nombre es obligatorio'],
            trim: true
        },
        email: {
            type: String,
            required: [true, 'El correo es obligatorio'],
            unique: true,
            lowercase: true,
            trim: true
        },
        password: {
            type: String,
            required: [true, 'La contraseña es obligatoria']
        }
    },
    { timestamps: true }
)

module.exports = mongoose.model('Usuario', usuarioSchema)