const express = require('express')
require('dotenv').config()
const { probarConexion } = require('./config/db')
const PeliculaRoutes = require('./routes/peliculaRoutes')
const AuthRoutes = require('./routes/authRoutes')

if (!process.env.JWT_SECRET) {
    console.error('Falta la variable JWT_SECRET en el archivo .env')
    process.exit(1)
}

const app = express()
app.use(express.json())

app.use('/auth', AuthRoutes)
app.use('/peliculas', PeliculaRoutes)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
    probarConexion()
})
