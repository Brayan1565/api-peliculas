const PeliculaModel = require('../models/peliculaModel')

const PeliculaController = {
    //GET
    async listar(req, res) {
        try {
            const peliculas = await PeliculaModel.obtenerTodos()
            res.json(peliculas)
        } catch (error) {
            res.status(500).json({ mensaje: 'Error obteniendo las peliculas.' })
        }
    },

    // GET :id
    async obtener(req, res) {
        try {
            const id = parseInt(req.params.id)
            const peliculas = await PeliculaModel.obtenerPorId(id)

            if (!peliculas) {
                return res.status(404).json({ mensaje: 'Pelicula no encontrada.' })
            }

            res.json(peliculas)
        } catch (error) {
            res.status(500).json({ mensaje: 'Error obteniendo la pelicula.' })
        }
    },

    //POST
    async crear(req, res) {
        try {
            const { titulo, director, anio, genero, duracion } = req.body

            if (!titulo || !anio) {
                return res.status(400).json({ mensaje: 'El titulo y año son obligatorios.' })
            }

            const nuevaPelicula = await PeliculaModel.crear({
                titulo,
                director,
                anio: parseInt(anio),
                genero,
                duracion: duracion ? parseInt(duracion) : null
            })

            res.status(201).json(nuevaPelicula)
        } catch (error) {
            res.status(500).json({ mensaje: 'Error al crear la pelicula.' })
        }
    },

    //PUT
    async actualizar(req, res) {
        try {
            const id = parseInt(req.params.id)
            const { titulo, director, anio, genero, duracion } = req.body

            if (!titulo || !director || !anio || !genero || !duracion) {
                return res.status(400).json({ mensaje: 'El titulo, director, año, genero y duracion son obligatorios.' })
            }

            const datos = { titulo, director, anio: parseInt(anio), genero, duracion: duracion ? parseInt(duracion) : null }
            const filasAfectadas = await PeliculaModel.actualizar(id, datos)

            if (filasAfectadas === 0) {
                return res.statu(404).json({ mensaje: 'La pelicula que estas intentando actualizar no existe!' })
            }

            res.json({ id, ...datos })


        } catch (error) {
            res.status(500).json({ mensaje: 'Error al actualizar la pelicula.' })
        }
    },

    //DELETE :id
    async eliminar(req, res) {
        try {
            const id = parseInt(req.params.id)
            const peliculas = await PeliculaModel.obtenerPorId(id)

            if (!peliculas) {
                return res.status(404).json({ mensaje: 'La pelicula que es estas intentando eliminar no fue encontrada' })
            }

            await PeliculaModel.eliminar(id)

            res.json({
                mensaje: 'Pelicula eliminado',
                peliculas
            })

        } catch (error) {
            res.status(500).json({ mensaje: 'Error al intentar eliminar la pelicula.' })
        }
    }
}

module.exports = PeliculaController