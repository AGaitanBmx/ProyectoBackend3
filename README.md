# Backend 3 - Entrega Final

## 📦 Imagen Docker

La imagen del proyecto se encuentra disponible en DockerHub:

https://hub.docker.com/r/gaitanagustindev/backend3

---

## 🐳 Cómo ejecutar el proyecto con Docker

### 1️⃣ Descargar la imagen

docker pull gaitanagustindev/backend3:latest

---

### 2️⃣ Ejecutar el contenedor

docker run -p 3000:8080 gaitanagustindev/backend3

---

## 🌐 Acceso a la API

Una vez ejecutado el contenedor:

http://localhost:3000

### Endpoints principales

- GET /api/users
- GET /api/pets
- GET /api/adoptions
- POST /api/adoptions

---

## 🧪 Tests

Los tests funcionales del router adoption.router.js se ejecutan con:

npm test

---

## 📌 Tecnologías utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- Mocha & Supertest
- Docker
