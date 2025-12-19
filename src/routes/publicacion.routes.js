import express from 'express';
import {
  crearPublicacion,
  obtenerPublicaciones,
  darMeGusta,
  agregarComentario
} from '../controllers/publicacion.controller.js';

import { verificarToken } from '../middlewares/auth.middleware.js';




const router = express.Router();

// Publicaciones
router.post('/', verificarToken, crearPublicacion);
router.get('/', verificarToken, obtenerPublicaciones);

// Likes y comentarios
router.post('/:id/like', verificarToken, darMeGusta);
router.post('/:id/comentario', verificarToken, agregarComentario);

export default router;
