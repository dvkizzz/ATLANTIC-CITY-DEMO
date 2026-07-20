// config.js
// Punto único de configuración. Lee variables de entorno y falla rápido
// si falta algo crítico, en vez de arrancar con valores inseguros por defecto.

require('dotenv').config();

function required(name, { allowDefaultInDev = null } = {}) {
  const value = process.env[name];
  if (value) return value;

  if (process.env.NODE_ENV !== 'production' && allowDefaultInDev !== null) {
    console.warn(`[config] ${name} no está definido, usando valor de desarrollo.`);
    return allowDefaultInDev;
  }

  throw new Error(
    `[config] Falta la variable de entorno obligatoria "${name}". Revisá tu archivo .env (mirá .env.example).`
  );
}

const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',

  // En desarrollo se genera un secreto aleatorio si no existe, para que el
  // proyecto arranque sin fricción, pero en producción es obligatorio definirlo.
  jwtSecret: required('JWT_SECRET', {
    allowDefaultInDev: require('crypto').randomBytes(32).toString('hex'),
  }),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '2h',

  // Orígenes permitidos para CORS, separados por coma. Ej: "https://miapp.com,https://admin.miapp.com"
  corsOrigins: (process.env.CORS_ORIGINS || 'http://localhost:3000')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),

  // Supabase
  supabaseUrl: required('SUPABASE_URL'),
  supabaseKey: required('SUPABASE_ANON_KEY'),
};

module.exports = config;
