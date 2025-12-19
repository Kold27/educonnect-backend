import mongoose from 'mongoose';

const eventoSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: true
    },
    descripcion: {
      type: String,
      required: true
    },
    fecha: {
      type: Date,
      required: true
    },
    creador: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuario',
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model('Evento', eventoSchema);
