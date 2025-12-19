import { Router } from 'express';
import { verificarToken } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/perfil', verificarToken, (req, res) => {
  res.json(req.usuario);
});

export default router;
