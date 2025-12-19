import Usuario from '../models/user.js';
import jwt from 'jsonwebtoken';
import { esCorreoInstitucional } from '../utils/correoInstitucional.js';

const generarToken = (usuario) => {
  return jwt.sign(
    { id: usuario._id, rol: usuario.rol },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );
};

export const registrarUsuario = async (req, res) => {
  try {
    const { nombre, correo, contraseña, rol } = req.body;

    if (!esCorreoInstitucional(correo)) {
      return res.status(400).json({ mensaje: 'Correo no institucional' });
    }

    const existe = await Usuario.findOne({ correo });
    if (existe) {
      return res.status(400).json({ mensaje: 'El usuario ya existe' });
    }

    const usuario = await Usuario.create({
      nombre,
      correo,
      contraseña,
      rol
    });

    const token = generarToken(usuario);
    res.status(201).json({ token, usuario });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: 'Error al registrar usuario',
      error: error.message
    });
  }
  
};

export const iniciarSesion = async (req, res) => {
  try {
    const { correo, contraseña } = req.body;

    const usuario = await Usuario.findOne({ correo });
    if (!usuario) {
      return res.status(400).json({ mensaje: 'Credenciales inválidas' });
    }

    const valido = await usuario.compararContraseña(contraseña);
    if (!valido) {
      return res.status(400).json({ mensaje: 'Credenciales inválidas' });
    }

    const token = generarToken(usuario);
    res.json({ token, usuario });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al iniciar sesión' });
  }
};
