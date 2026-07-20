-- schema.sql
-- Ejecutá este script en el SQL Editor de tu proyecto en Supabase para inicializar la base de datos

-- Habilitar la extensión para UUID si fuera necesario
-- CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  firstName TEXT NOT NULL,
  lastName TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user',
  balance REAL NOT NULL DEFAULT 5000,
  status TEXT NOT NULL DEFAULT 'active',
  vip INTEGER NOT NULL DEFAULT 0,
  birthDate TEXT,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  lastLogin TIMESTAMP WITH TIME ZONE,
  totalDeposits REAL NOT NULL DEFAULT 5000,
  totalWithdrawals REAL NOT NULL DEFAULT 0,
  totalBets REAL NOT NULL DEFAULT 0,
  totalWins REAL NOT NULL DEFAULT 0,
  gamesPlayed INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS games (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  category TEXT NOT NULL,
  rtp REAL NOT NULL,
  minBet REAL NOT NULL,
  maxBet REAL NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  players INTEGER NOT NULL DEFAULT 0,
  description TEXT
);

CREATE TABLE IF NOT EXISTS transactions (
  id TEXT PRIMARY KEY,
  userId BIGINT NOT NULL,
  type TEXT NOT NULL,          -- deposit | withdrawal | bet | win
  amount REAL NOT NULL,
  gameId TEXT,
  status TEXT NOT NULL DEFAULT 'completed',
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS activity (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  message TEXT NOT NULL,
  color TEXT NOT NULL,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS config (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS employees (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  position TEXT NOT NULL,
  salary REAL NOT NULL,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed games
INSERT INTO games (id, name, icon, category, rtp, minBet, maxBet, active, players, description) 
VALUES 
('blackjack', 'Blackjack', '🃏', 'Mesa', 99.5, 10, 10000, 1, 342, 'El clásico juego de 21. Supera al dealer sin pasarte.'),
('roulette', 'Ruleta Europea', '🎰', 'Mesa', 97.3, 5, 50000, 1, 518, 'Apuesta al número, color o sección de tu preferencia.'),
('poker', 'Poker Texas Hold''em', '♠️', 'Mesa', 98.2, 25, 100000, 1, 205, 'Demuestra tu habilidad en el rey de los juegos de cartas.'),
('slots', 'Tragamonedas Premium', '🎰', 'Slots', 96.1, 1, 500, 1, 1247, 'Gira los rodillos y busca las combinaciones ganadoras.'),
('baccarat', 'Baccarat', '💎', 'Mesa', 98.9, 50, 200000, 1, 89, 'El juego favorito de la alta sociedad.'),
('craps', 'Dados', '🎯', 'Mesa', 98.6, 10, 25000, 1, 156, 'Lanza los dados y prueba tu suerte en la mesa más emocionante.')
ON CONFLICT (id) DO NOTHING;

-- Seed config
INSERT INTO config (key, value) VALUES 
('casinoName', 'Atlantic City'),
('currency', 'USD'),
('minAge', '18'),
('defaultBalance', '5000'),
('maintenanceMode', 'false'),
('registrationOpen', 'true')
ON CONFLICT (key) DO NOTHING;
