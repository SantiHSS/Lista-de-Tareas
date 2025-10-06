const express = require('express');
const router = express.Router();
const db = require('../db');
// Obtener todas las tareas
router.get('/', (req, res) => {
    db.all('SELECT * FROM tareas', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});
// Crear tarea
router.post('/', (req, res) => {
    const { titulo } = req.body;
    db.run('INSERT INTO tareas (titulo) VALUES (?)', [titulo],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });


            res.json({ id: this.lastID, titulo, completada: 0 });
        });
});
// Cambiar estado
router.put('/:id', (req, res) => {
    const { completada } = req.body;
    db.run('UPDATE tareas SET completada = ? WHERE id = ?',
        [completada ? 1 : 0, req.params.id], function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ updated: this.changes });
        });
});
// Eliminar tarea
router.delete('/:id', (req, res) => {
    db.run('DELETE FROM tareas WHERE id = ?', [req.params.id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ deleted: this.changes });
        });
});
module.exports = router;