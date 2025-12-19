import express from 'express';
import {
  crearEvento,
  listarEventos
} from '../controllers/evento.controller.js';
import { verificarToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/', verificarToken, crearEvento);
router.get('/', verificarToken, listarEventos);

export default router;
