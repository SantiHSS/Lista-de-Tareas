# 📝 Todo App

Aplicación de gestión de tareas con **frontend en React** y **backend en Node.js + Express + SQLite3**.
Permite crear, leer, actualizar y eliminar tareas.

---

## 📂 Estructura del proyecto

```
todo-app/
│
├─ backend/
│   ├─ server.js
│   ├─ routes/
│   ├─ db.js
│   └─ package.json
│
└─ frontend/
    ├─ src/
    ├─ public/
    └─ package.json
```

---

## ⚙️ Backend

**Dependencias principales:**

| Dependencia | Uso                                                    |
| ----------- | ------------------------------------------------------ |
| `express`   | Framework para crear el servidor y manejar rutas HTTP. |
| `cors`      | Permite solicitudes desde otros dominios (frontend).   |
| `sqlite3`   | Base de datos ligera para almacenar tareas.            |

**Ejemplo de package.json:**

```json
{
  "name": "backend",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "sqlite3": "^5.1.6"
  }
}
```

**Instalación y ejecución:**

```bash
cd backend
npm install     # Instala las dependencias
npm start       # Inicia el servidor en http://localhost:5000
```

---

## ⚛️ Frontend

**Dependencias principales:**

| Dependencia          | Uso                                           |
| -------------------- | --------------------------------------------- |
| `react`              | Librería principal para construir la UI.      |
| `react-dom`          | Renderiza componentes React en el navegador.  |
| `react-scripts`      | Scripts para proyectos Create React App.      |
| `axios`              | Cliente HTTP para comunicarse con el backend. |
| `bootstrap`          | Estilos y componentes predefinidos.           |
| `web-vitals`         | Medición de rendimiento.                      |
| `@testing-library/*` | Librerías para pruebas.                       |

**Ejemplo de package.json:**

```json
{
  "name": "frontend",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "react": "^19.1.0",
    "react-dom": "^19.1.0",
    "react-scripts": "5.0.1",
    "axios": "^1.9.0",
    "bootstrap": "^5.3.6",
    "web-vitals": "^2.1.4"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  }
}
```

**Instalación y ejecución:**

```bash
cd frontend
npm install     # Instala las dependencias
npm start       # Inicia la app en http://localhost:3000
```

---

## 🔗 Conexión Frontend – Backend

* Frontend hace peticiones al backend usando Axios:

```javascript
axios.get("http://localhost:5000/tareas")
```

* Backend debe permitir CORS:

```javascript
const cors = require('cors');
app.use(cors());
```

---

art
```

* Backend: `http://localhost:5000`
* Frontend: `http://localhost:3000`
