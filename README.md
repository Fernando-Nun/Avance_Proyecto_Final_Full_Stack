# Sistema de Gestión de Reclusos – API

Este proyecto es una API desarrollada con **Node.js y Express** que permite registrar y administrar información básica de personas ingresadas en un centro penitenciario. Está diseñado como un **MVP (Producto Mínimo Viable)** y funciona en entorno local sin base de datos, utilizando arreglos en memoria.

## 🧠 Objetivo del sistema

Digitalizar y simplificar el proceso de gestión de reclusos, ofreciendo una solución ligera y funcional para registrar, consultar, actualizar y eliminar datos de personas privadas de la libertad.

## 🧱 Tecnologías utilizadas

- Node.js
- Express
- Postman (para pruebas y documentación)

## 🚀 Cómo ejecutar el proyecto

1. Clona el repositorio:
   ```bash
   git clone https://github.com/Fernando-Nun/Avance_Proyecto_Final_Full_Stack.git
   ```
2. Instala las dependencias:
  ```bash
    npm install
  ```
3. Ejecuta el servidor:
  ```bash
    node index.js
  ```
4. El servidor estará activo en:
  ```bash
    http://localhost:3000
  ```
## 📌 Endpoints disponibles

### GET /reclusos
- Lista todos los reclusos registrados.  
- Permite filtrar por estado:  
  - `GET /reclusos?estado=Activo`  
  - `GET /reclusos?estado=Liberado`  

---

### POST /reclusos
- Registra un nuevo recluso.  
- **Body JSON de ejemplo:**
```json
{
  "nombre": "Juan",
  "delito": "Robo",
  "fechaIngreso": "31-01-2026"
}
```
### PUT /reclusos/:id
- Actualiza datos de un recluso existente.
- Permite actualizar uno o varios campos.

- **Body JSON de ejemplo:**

```json
{
  "estado": "Liberado"
}
```
### DELETE /reclusos/:id
- Elimina un recluso por ID.
- **Respuesta:** texto plano
  ```bash
  "Recluso eliminado correctamente"
  ```

## 🔎 Documentación en Postman
La API está documentada y probada en Postman. Puedes consultar la colección pública aquí:

👉 ([Documentación pública en Postman](https://documenter.getpostman.com/view/51906927/2sBXVoA8qE))

## 📂 Uso de .gitignore
Este proyecto incluye un archivo ```.gitignore``` para evitar subir al repositorio archivos innecesarios como ```node_modules```, archivos de log y variables de entorno.
Esto mantiene el repositorio ligero, limpio y profesional.
Para instalar las dependencias, basta con ejecutar:

```bash
npm install
```
