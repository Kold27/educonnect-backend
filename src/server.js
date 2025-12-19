import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import { conectarBaseDatos } from './config/db.js';
import userRoutes from './routes/user.routes.js';
import adminRoutes from './routes/admin.routes.js';
import cursoRoutes from './routes/curso.routes.js';
import eventoRoutes from './routes/evento.routes.js';
import publicacionRoutes from './routes/publicacion.routes.js';






dotenv.config();

const app = express();


app.use(cors());
app.use(express.json());

app.use('/api/cursos', cursoRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/usuarios', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/eventos', eventoRoutes);
app.use('/api/publicaciones', publicacionRoutes);


app.get('/', (_, res) => {
  res.json({ ok: true });
});

conectarBaseDatos();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
