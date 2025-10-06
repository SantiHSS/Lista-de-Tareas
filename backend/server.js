const express = require('express');
const cors = require('cors');
const tareasRoutes = require('./routes/tareas');
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/tareas', tareasRoutes);
app.listen(3001, () => {
console.log('Servidor backend escuchando en http://localhost:3001/api/tareas');
});