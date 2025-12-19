# EduConnect Backend – Sprint 3

Backend del proyecto **EduConnect**, desarrollado con Node.js, Express y MongoDB, como parte del Sprint 3 del Proyecto Integrador.

## 🚀 Tecnologías usadas
- Node.js
- Express.js
- MongoDB + Mongoose
- JSON Web Tokens (JWT)
- Bcrypt
- Dotenv
- CORS

## 🔐 Autenticación y Roles
El sistema implementa autenticación mediante JWT y control de acceso por roles:
- Estudiante
- Docente
- Investigador
- Administrador

El registro solo permite correos institucionales.

## 📦 Funcionalidades principales

### 👤 Gestión de usuarios
- Registro de usuarios
- Inicio de sesión
- Autorización por roles
- Rutas protegidas con middleware

### 📝 Publicaciones
- Crear publicaciones con texto, enlaces, imágenes y archivos
- Listar publicaciones
- Comentarios en publicaciones
- Reacciones tipo “me gusta” (likes)

### 📅 Eventos académicos
- Creación de eventos académicos
- Inscripción a eventos
- Acceso controlado por rol

## 🧪 Seguridad
- Contraseñas encriptadas con Bcrypt
- Protección de rutas con JWT
- Validaciones básicas de datos

## ⚙️ Instalación y ejecución

1. Clonar el repositorio:

git clone https://github.com/TU_USUARIO/educonnect-backend.git

2. Instalar dependencias:
npm install

3. Crear archivo .env:

PORT=5000
MONGO_URI=tu_uri_de_mongodb
JWT_SECRET=tu_secreto
JWT_EXPIRES_IN=7d

4. Ejecutar en desarrollo:

npm run dev

📌 Endpoints principales
Auth

POST /api/auth/register

POST /api/auth/login

Publicaciones

POST /api/publicaciones

GET /api/publicaciones

POST /api/publicaciones/:id/like

POST /api/publicaciones/:id/comentario

Eventos

POST /api/eventos

GET /api/eventos

📄 Autor

Harold Mora Isaza  / Enyoi