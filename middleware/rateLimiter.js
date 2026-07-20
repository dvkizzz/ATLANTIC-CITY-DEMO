// middleware/rateLimiter.js
// Limita intentos de login/registro para dificultar ataques de fuerza bruta.

const rateLimit = require('express-rate-limit');

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 10, // 10 intentos por IP en la ventana de tiempo
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Demasiados intentos. Probá de nuevo en unos minutos.' },
});

module.exports = { loginLimiter };
