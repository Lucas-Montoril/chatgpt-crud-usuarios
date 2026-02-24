const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
app.use(cors());
app.use(express.json());

// Listar usuários
app.get('/users', (req, res) => {
  db.all('SELECT * FROM users', [], (err, rows) => {
    res.json(rows);
  });
});

// Criar usuário
app.post('/users', (req, res) => {
  const { name, email, password } = req.body;
  db.run(
    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    [name, email, password],
    () => res.json({ message: 'Usuário cadastrado com sucesso' })
  );
});

// Deletar usuário
app.delete('/users/:id', (req, res) => {
  db.run('DELETE FROM users WHERE id = ?', req.params.id, () => {
    res.json({ message: 'Usuário removido' });
  });
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});