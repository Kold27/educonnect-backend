import mongoose from 'mongoose';

const comentarioSchema = new mongoose.Schema({
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario'
  },
  texto: {
    type: String,
    required: true
  },
  fecha: {
    type: Date,
    default: Date.now
  }
});

const publicacionSchema = new mongoose.Schema({
  autor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true
  },
  texto: {
    type: String,
    required: true
  },
  enlaces: [{
    type: String
  }],
  imagenes: [{
    type: String
  }],
  archivos: [{
    nombre: String,
    url: String
  }],
  comentarios: [comentarioSchema],
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario'
  }]
}, { timestamps: true });

export default mongoose.model('Publicacion', publicacionSchema);
