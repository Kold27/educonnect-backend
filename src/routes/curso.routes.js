import express from 'express';
import { crearCurso, obtenerCursos } from '../controllers/curso.controller.js';
import { verificarToken } from '../middlewares/auth.middleware.js';
import { permitirRoles } from '../middlewares/rol.middleware.js';

const router = express.Router();

router.get(
  '/',
  verificarToken,
  obtenerCursos
);

router.post(
  '/',
  verificarToken,
  permitirRoles('docente', 'administrador'),
  crearCurso
);

export default router;
