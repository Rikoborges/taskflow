require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const app = express();

// Middlewares
app.use(express.json());

// CONECTAR MONGODB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB conectado!");
  })
  .catch((error) => {
    console.error("❌ Erro ao conectar MongoDB:", error.message);
    process.exit(1);
  });

// Importar rotas
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

// Usar rotas
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Rota principal (teste)
app.get("/", (req, res) => {
  res.set('Content-Type', 'text/plain; charset=utf-8');
  res.send("API TaskFlow com JWT en fonctionnement");
});

// Lancer le serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});