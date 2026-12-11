const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'TU_CONTRASEÑA',
  database: 'vigidgo'
});
db.connect(err => {
  if (err) {
    console.error('Error al conectar con MySQL:', err.message);
    return;
  }
  console.log('Conectado a MySQL');
});

app.get('/api/reportes', (req, res) => {
  db.query('SELECT * FROM reportes', (err, filas) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(filas);
  });
});

app.post('/api/reportes', (req, res) => {
  const { tipo, gravedad, zona, direccion, descripcion } = req.body;
  const sql = 'INSERT INTO reportes (tipo, gravedad, zona, direccion, descripcion) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [tipo, gravedad, zona, direccion, descripcion], (err, resultado) => {
    if (err) return res.status(500).json({ error: err.message });
    const folio = 'VG-' + String(resultado.insertId).padStart(4, '0');
    res.status(201).json({ folio });
  });
});

app.listen(3000, () => console.log('Servidor en http://localhost:3000'));