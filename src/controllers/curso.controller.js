import Curso from '../models/curso.js';

export const crearCurso = async (req, res) => {
  try {
    const curso = await Curso.create({
      ...req.body,
      creador: req.usuario.id
    });
    res.status(201).json(curso);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear curso' });
  }
};

export const obtenerCursos = async (req, res) => {
  try {
    const cursos = await Curso.find().populate('creador', 'nombre correo');
    res.json(cursos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener cursos' });
  }
};
