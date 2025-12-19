import { Router } from 'express';
import { verificarToken } from '../middlewares/auth.middleware.js';
import { permitirRoles } from '../middlewares/rol.middleware.js';

const router = Router();

router.get(
  '/dashboard',
  verificarToken,
  permitirRoles('administrador'),
  (req, res) => {
    res.json({ mensaje: 'Bienvenido al panel de administrador' });
  }
);

export default router;
