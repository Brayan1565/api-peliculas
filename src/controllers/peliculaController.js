const PeliculaModel = require('../models/peliculaModel')

const PeliculaController = {
    async listar(req, res) {
        try {
            const peliculas = await PeliculaModel.obtenerTodos()
            res.json(peliculas)
        } catch (error) {
            console.error(error)
            res.status(500).json({ mensaje: 'Error obteniendo las peliculas.' })
        }
    },

    async obtener(req, res) {
        try {
            const id = parseInt(req.params.id)
            const pelicula = await PeliculaModel.obtenerPorId(id)

            if (!pelicula) {
                return res.status(404).json({ mensaje: 'Pelicula no encontrada.' })
            }

            res.json(pelicula)
        } catch (error) {
            console.error(error)
            res.status(500).json({ mensaje: 'Error obteniendo la pelicula.' })
        }
    },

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
            console.error(error)
            res.status(500).json({ mensaje: 'Error al crear la pelicula.' })
        }
    },

    async actualizar(req, res) {
        try {
            const id = parseInt(req.params.id)
            const { titulo, director, anio, genero, duracion } = req.body

            if (!titulo || !director || !anio || !genero || !duracion) {
                return res.status(400).json({ mensaje: 'El titulo, director, año, genero y duracion son obligatorios.' })
            }

            const datos = { titulo, director, anio: parseInt(anio), genero, duracion: parseInt(duracion) }
            const filasAfectadas = await PeliculaModel.actualizar(id, datos)

            if (filasAfectadas === 0) {
                return res.status(404).json({ mensaje: 'La pelicula que estas intentando actualizar no existe!' })
            }

            res.json({ id, ...datos })
        } catch (error) {
            console.error(error)
            res.status(500).json({ mensaje: 'Error al actualizar la pelicula.' })
        }
    },

    async actualizarParcial(req, res) {
        try {
            const id = parseInt(req.params.id)
            const actual = await PeliculaModel.obtenerPorId(id)

            if (!actual) {
                return res.status(404).json({ mensaje: 'La pelicula que estas intentando modificar no existe!' })
            }

            const { titulo, director, anio, genero, duracion } = req.body

            const datos = {
                titulo: titulo !== undefined ? titulo : actual.titulo,
                director: director !== undefined ? director : actual.director,
                anio: anio !== undefined ? parseInt(anio) : actual.anio,
                genero: genero !== undefined ? genero : actual.genero,
                duracion: duracion !== undefined ? parseInt(duracion) : actual.duracion
            }

            await PeliculaModel.actualizar(id, datos)

            res.json({ id, ...datos })
        } catch (error) {
            console.error(error)
            res.status(500).json({ mensaje: 'Error al modificar la pelicula.' })
        }
    },

    async eliminar(req, res) {
        try {
            const id = parseInt(req.params.id)
            const pelicula = await PeliculaModel.obtenerPorId(id)

            if (!pelicula) {
                return res.status(404).json({ mensaje: 'La pelicula que estas intentando eliminar no existe!' })
            }

            await PeliculaModel.eliminar(id)

            res.json({
                mensaje: 'Pelicula eliminada',
                pelicula
            })
        } catch (error) {
            console.error(error)
            res.status(500).json({ mensaje: 'Error al intentar eliminar la pelicula.' })
        }
    }
}

module.exports = PeliculaController
