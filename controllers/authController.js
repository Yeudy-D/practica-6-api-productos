const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// POST /auth/registro - Registrar un nuevo usuario con contraseña encriptada
const registrarUsuario = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        if (!nombre || !email || !password) {
            return res.status(400).json({
                mensaje: 'Los campos nombre, email y password son obligatorios'
            })
        }

        const emailNormalizado = String(email).trim().toLowerCase()
        const usuarioExistente = await Usuario.findOne({ email: emailNormalizado })

        if (usuarioExistente) {
            return res.status(409).json({
                mensaje: 'Ya existe un usuario registrado con ese email'
            })
        }

        const passwordEncriptada = await bcrypt.hash(String(password), 10)

        const usuarioCreado = await Usuario.create({
            nombre: String(nombre).trim(),
            email: emailNormalizado,
            password: passwordEncriptada
        })

        return res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                id: usuarioCreado._id,
                nombre: usuarioCreado.nombre,
                email: usuarioCreado.email
            }
        })
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                mensaje: 'Ya existe un usuario registrado con ese email'
            })
        }
        return res.status(500).json({
            mensaje: 'Error al registrar el usuario'
        })
    }
}

// POST /auth/login - Verificar credenciales y devolver token JWT
const loginUsuario = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                mensaje: 'Los campos email y password son obligatorios'
            })
        }

        const emailNormalizado = String(email).trim().toLowerCase()
        const usuario = await Usuario.findOne({ email: emailNormalizado })

        if (!usuario) {
            return res.status(401).json({
                mensaje: 'Credenciales invalidas'
            })
        }

        const passwordValida = await bcrypt.compare(String(password), usuario.password)
        if (!passwordValida) {
            return res.status(401).json({
                mensaje: 'Credenciales invalidas'
            })
        }

        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        return res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })
    } catch (error) {
        return res.status(500).json({
            mensaje: 'Error al iniciar sesion'
        })
    }
}

module.exports = {
    registrarUsuario,
    loginUsuario
}