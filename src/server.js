const express = require('express')
require('dotenv').config()
const PeliculaRoutes = require('./routes/peliculaRoutes')

const app = express()
app.use(express.json())

app.use('/peliculas', PeliculaRoutes)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
