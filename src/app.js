import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import authRoutes from './routes/auth.routes.js';
import { protegerRuta } from './middlewares/auth.middleware.js';

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use('/api/auth', authRoutes);

app.get('/api/protegida', protegerRuta, (_, res) => {
  res.json({ mensaje: 'Acceso autorizado' });
});

export default app;
