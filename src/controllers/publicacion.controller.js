import Publicacion from '../models/publicacion.model.js';

export const crearPublicacion = async (req, res) => {
  try {
    const { texto, enlaces, imagenes, archivos } = req.body;

    const publicacion = await Publicacion.create({
      autor: req.usuario.id,
      texto,
      enlaces,
      imagenes,
      archivos
    });

    res.status(201).json(publicacion);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear publicación' });
  }
};

export const obtenerPublicaciones = async (_, res) => {
  const publicaciones = await Publicacion.find()
    .populate('autor', 'nombre correo')
    .populate('comentarios.usuario', 'nombre');

  res.json(publicaciones);
};

export const darMeGusta = async (req, res) => {
  try {
    const publicacion = await Publicacion.findById(req.params.id);

    if (!publicacion) {
      return res.status(404).json({ mensaje: 'Publicación no encontrada' });
    }

    if (publicacion.likes.includes(req.usuario.id)) {
      return res.status(400).json({ mensaje: 'Ya diste me gusta' });
    }

    publicacion.likes.push(req.usuario.id);
    await publicacion.save();

    res.json({ mensaje: 'Me gusta agregado' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al dar me gusta' });
  }
};
export const agregarComentario = async (req, res) => {
  try {
    const { texto } = req.body;

    if (!texto) {
      return res.status(400).json({ mensaje: 'El comentario es obligatorio' });
    }

    const publicacion = await Publicacion.findById(req.params.id);

    if (!publicacion) {
      return res.status(404).json({ mensaje: 'Publicación no encontrada' });
    }

    publicacion.comentarios.push({
      usuario: req.usuario.id,
      texto
    });

    await publicacion.save();

    res.status(201).json({
      mensaje: 'Comentario agregado',
      comentarios: publicacion.comentarios
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al agregar comentario' });
  }
};
