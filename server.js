const express = require('express');
const db = require('./db');

const app = express();
app.use(express.json());

// GET todos
app.get('/productos', (req, res) => {
  db.all('SELECT * FROM productos', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// GET por id
app.get('/productos/:id', (req, res) => {
  db.get('SELECT * FROM productos WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'No encontrado' });
    res.json(row);
  });
});

// POST crear
app.post('/productos', (req, res) => {
  const { nombre, precio } = req.body;
  db.run('INSERT INTO productos (nombre, precio) VALUES (?, ?)', [nombre, precio], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: this.lastID, nombre, precio });
  });
});

// PUT actualizar
app.put('/productos/:id', (req, res) => {
  const { nombre, precio } = req.body;
  db.run('UPDATE productos SET nombre = ?, precio = ? WHERE id = ?', [nombre, precio, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'No encontrado' });
    res.json({ id: req.params.id, nombre, precio });
  });
});

// DELETE
app.delete('/productos/:id', (req, res) => {
  db.run('DELETE FROM productos WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'No encontrado' });
    res.status(204).send();
  });
});

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API corriendo en http://0.0.0.0:${PORT}`);
});