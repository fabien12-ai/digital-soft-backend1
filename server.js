const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY || 'changez-moi';
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(cors());
app.use(express.json({ limit: '5mb' }));

function defaultData() {
  return {
    entreprises: [],
    transactions: [],
    depenses: [],
    stocks: [],
    creances: [],
    salaires: [],
    declarations: [],
    prospects: []
  };
}

function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData(), null, 2));
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function checkAuth(req, res, next) {
  const key = req.header('x-api-key');
  if (!key || key !== API_KEY) {
    return res.status(401).json({ error: 'Clé API invalide ou manquante' });
  }
  next();
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'digital-soft-api' });
});

app.get('/api/data', checkAuth, (req, res) => {
  res.json(readData());
});

app.put('/api/data', checkAuth, (req, res) => {
  if (!req.body || typeof req.body !== 'object') {
    return res.status(400).json({ error: 'Corps de requête invalide' });
  }
  writeData(req.body);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log('Digital Soft API en écoute sur le port ' + PORT);
});
