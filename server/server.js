const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
const PORT = 3000;
const SECRET_KEY = 'CHAVE_SECRETA_CURSO_ANGULAR';
const TOKEN_EXPIRATION = 300;

// Configuração CORS detalhada
app.use(cors({
  origin: 'http://localhost:59371',  // Origem autorizada
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Responder OPTIONS para todas as rotas com status 204 (No Content)
app.options('*', (req, res) => {
  res.sendStatus(204);
});

// Middleware para parsear JSON (substitui bodyParser)
app.use(express.json());

// Lista de usuários estática
const users = [
  {
    username: 'Mateus',
    password: 'user',
    scopes: ['dashboard', 'pagamentos'],
    walletStatus: 'active',
  },
  {
    username: 'Pedro',
    password: 'admin',
    scopes: ['dashboard', 'pagamentos', 'admin'],
    walletStatus: 'active',
  }
];

// Endpoint de login
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign({
    username,
    scopes: user.scopes,
    walletStatus: user.walletStatus,
  }, SECRET_KEY, { expiresIn: TOKEN_EXPIRATION });

  res.json({ token });
});

// Middleware de autenticação
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.sendStatus(401);
  }

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.sendStatus(403);
    }

    req.user = user;
    next();
  });
}

// Rotas protegidas
app.get('/verify-token', authenticateToken, (req, res) => {
  res.json({ valid: true, user: req.user });
});

app.get('/incidents', authenticateToken, (req, res) => {
  res.json({ day: 1 });
});

app.get('/pending-payments', authenticateToken, (req, res) => {
  res.json({ pending: 3 });
});

app.get('/new-accounts', authenticateToken, (req, res) => {
  res.json({ accounts: 100 });
});

app.get('/active-users', authenticateToken, (req, res) => {
  res.json({ users: 10000 });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

