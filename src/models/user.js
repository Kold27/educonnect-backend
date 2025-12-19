import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';


const usuarioSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  correo: {
    type: String,
    required: true,
    unique: true
  },
  contraseña: {
    type: String,
    required: true
  },
  rol: {
    type: String,
    enum: ['estudiante', 'docente', 'investigador', 'administrador'],
    default: 'estudiante'
  },
  activo: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

usuarioSchema.pre('save', async function () {
  if (!this.isModified('contraseña')) return;

  const salt = await bcrypt.genSalt(10);
  this.contraseña = await bcrypt.hash(this.contraseña, salt);
});


usuarioSchema.methods.compararContraseña = function (entrada) {
  return bcrypt.compare(entrada, this.contraseña);
};

export default mongoose.model('Usuario', usuarioSchema);
