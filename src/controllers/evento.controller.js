import Evento from '../models/evento.js';

export const crearEvento = async (req, res) => {
  try {
    const { titulo, descripcion, fecha } = req.body;

    const nuevoEvento = await Evento.create({
      titulo,
      descripcion,
      fecha,
      creador: req.usuario.id
    });

    res.status(201).json(nuevoEvento);
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al crear el evento'
    });
  }
};

export const listarEventos = async (req, res) => {
  try {
    const eventos = await Evento.find()
      .populate('creador', 'nombre correo')
      .sort({ fecha: 1 });

    res.json(eventos);
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al listar eventos'
    });
  }
};
