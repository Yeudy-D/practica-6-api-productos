const jwt = require('jsonwebtoken')

// Middleware para verificar el token JWT en el encabezado Authorization
const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization

    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'Acceso denegado: falta el token o el formato no es Bearer'
        })
    }

    const token = encabezado.split(' ')[1]

    try {
        const decodificado = jwt.verify(token, process.env.JWT_SECRET)
        req.usuario = decodificado
        return next()
    } catch (error) {
        return res.status(401).json({
            mensaje: 'Token invalido o expirado'
        })
    }
}

module.exports = verificarToken
