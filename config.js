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

  jwtSecret: required('JWT_SECRET', {
    allowDefaultInDev: require('crypto').randomBytes(32).toString('hex'),
  }),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '2h',
  corsOrigins: (process.env.CORS_ORIGINS || 'http://localhost:3000')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),

  supabaseUrl: process.env.SUPABASE_URL || 'https://valqostqlfkrvrkqsfyn.supabase.co',
  supabaseKey: process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZhbHFvc3RxbGZrcnZya3FzZnluIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQyMDIxOTYsImV4cCI6MjA5OTc3ODE5Nn0.B0ktFd5s7ziLgbl-xkJMUI2bnVTOrETbFuAawZLcBeY',
};

module.exports = config;
