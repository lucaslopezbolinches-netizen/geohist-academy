require('dotenv').config();
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const { Pool } = require('pg');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const app = express();
app.use(express.json());
app.use(cors());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
}); 

// ---------- REGISTRO ----------
app.post('/register', async (req, res) => {
  const { email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  await pool.query(
    'INSERT INTO users(email, password) VALUES($1,$2)',
    [email, hashed]
  );

  res.json({ message: 'Usuario registrado' });
});

// ---------- LOGIN ----------
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const result = await pool.query(
    'SELECT * FROM users WHERE email=$1',
    [email]
  );

  if (!result.rows.length) {
    return res.status(400).send('Usuario no encontrado');
  }

  const user = result.rows[0];
  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    return res.status(400).send('Contraseña incorrecta');
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET
  );

  res.json({ token, premium: user.premium });
});

// ---------- CONTENIDO PREMIUM ----------
app.get('/premium', async (req, res) => {
  res.send('Backend funcionando correctamente');
});

app.listen(process.env.PORT || 3000, () => {
  console.log('Backend activo en puerto 3000');
});
