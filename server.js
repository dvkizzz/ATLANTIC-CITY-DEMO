// server.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');

const config = require('./config');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');

const app = express();

app.use(helmet({
  // Se desactiva CSP estricta por defecto porque el frontend usa HTML/JS/CSS
  // servidos como archivos estáticos simples, sin bundler ni nonces.
  contentSecurityPolicy: false,
}));

app.use(cors({ origin: config.corsOrigins }));
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));

app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

// 404 para rutas de API que no existen (antes del catch-all de SPA)
app.use('/api', (req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Manejador de errores centralizado (por si algún middleware llama a next(err))
app.use((err, req, res, next) => {
  console.error('Error no manejado:', err);
  res.status(500).json({ message: 'Error del servidor' });
});

app.listen(config.port, () => {
  console.log(`Servidor escuchando en el puerto ${config.port} (${config.nodeEnv})`);
});
