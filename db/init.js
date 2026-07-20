const Database = require('better-sqlite3');
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.resolve(__dirname, 'casino.db');
const db = new Database(dbPath);

db.exec(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  firstName TEXT NOT NULL,
  lastName TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user',
  balance REAL NOT NULL DEFAULT 5000,
  status TEXT NOT NULL DEFAULT 'active',
  vip INTEGER NOT NULL DEFAULT 0,
  birthDate TEXT,
  createdAt DATETIME DEFAULT (datetime('now')),
  lastLogin DATETIME,
  totalDeposits REAL NOT NULL DEFAULT 5000,
  totalWithdrawals REAL NOT NULL DEFAULT 0,
  totalBets REAL NOT NULL DEFAULT 0,
  totalWins REAL NOT NULL DEFAULT 0,
  gamesPlayed INTEGER NOT NULL DEFAULT 0
);`);

db.exec(`CREATE TABLE IF NOT EXISTS games (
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
);`);


db.exec(`CREATE TABLE IF NOT EXISTS transactions (
  id TEXT PRIMARY KEY,
  userId INTEGER NOT NULL,
  type TEXT NOT NULL,          -- deposit | withdrawal | bet | win
  amount REAL NOT NULL,
  gameId TEXT,
  status TEXT NOT NULL DEFAULT 'completed',
  createdAt DATETIME DEFAULT (datetime('now')),
  FOREIGN KEY (userId) REFERENCES users(id)
);`);

db.exec(`CREATE TABLE IF NOT EXISTS activity (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  message TEXT NOT NULL,
  color TEXT NOT NULL,
  createdAt DATETIME DEFAULT (datetime('now'))
);`);

db.exec(`CREATE TABLE IF NOT EXISTS config (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);`);

// NOTA: esta tabla faltaba en el schema original aunque routes/admin.js
// ya tenía endpoints /employees que la usaban (rompía con "no such table").
db.exec(`CREATE TABLE IF NOT EXISTS employees (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  position TEXT NOT NULL,
  salary REAL NOT NULL,
  createdAt DATETIME DEFAULT (datetime('now'))
);`);
const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;
if (userCount === 0) {
  console.log('Seeding initial users...');
  const salt = bcrypt.genSaltSync(10);
  const adminHash = bcrypt.hashSync('Admin123!', salt);
  const userHash = bcrypt.hashSync('User123!', salt);

  db.prepare(`INSERT INTO users (firstName, lastName, email, password_hash, role, balance, totalDeposits, birthDate) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(
    'Administrador', 'Sistema', 'admin@atlanticcity.com', adminHash, 'admin', 0, 0, '1985-03-15'
  );


  db.prepare(`INSERT INTO users (firstName, lastName, email, password_hash, role, balance, vip, totalDeposits, totalWithdrawals, totalBets, totalWins, gamesPlayed, birthDate, createdAt) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
    'Carlos', 'Mendoza', 'carlos@email.com', userHash, 'user', 12500, 1, 25000, 8000, 45000, 40500, 234, '1990-07-22', '2025-06-15T10:30:00Z'
  );

  db.prepare(`INSERT INTO users (firstName, lastName, email, password_hash, role, balance, vip, totalDeposits, totalWithdrawals, totalBets, totalWins, gamesPlayed, birthDate, createdAt) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
    'María', 'González', 'maria@email.com', userHash, 'user', 3200, 0, 10000, 3000, 18000, 14200, 87, '1995-11-08', '2025-08-20T09:15:00Z'
  )

  db.prepare(`INSERT INTO users (firstName, lastName, email, password_hash, role, balance, status, vip, totalDeposits, totalWithdrawals, totalBets, totalWins, gamesPlayed, birthDate, createdAt) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
    'Alejandro', 'Ríos', 'alejandro@email.com', userHash, 'user', 750, 'suspended', 0, 5000, 1000, 12000, 8750, 56, '1988-02-14', '2025-09-01T12:00:00Z'
  );
}

const gameCount = db.prepare('SELECT COUNT(*) as count FROM games').get().count;
if (gameCount === 0) {
  console.log('Seeding games...');
  const games = [
    { id: 'blackjack', name: 'Blackjack', icon: '🃏', category: 'Mesa', rtp: 99.5, minBet: 10, maxBet: 10000, active: 1, players: 342, description: 'El clásico juego de 21. Supera al dealer sin pasarte.' },
    { id: 'roulette', name: 'Ruleta Europea', icon: '🎰', category: 'Mesa', rtp: 97.3, minBet: 5, maxBet: 50000, active: 1, players: 518, description: 'Apuesta al número, color o sección de tu preferencia.' },
    { id: 'poker', name: 'Poker Texas Hold\'em', icon: '♠️', category: 'Mesa', rtp: 98.2, minBet: 25, maxBet: 100000, active: 1, players: 205, description: 'Demuestra tu habilidad en el rey de los juegos de cartas.' },
    { id: 'slots', name: 'Tragamonedas Premium', icon: '🎰', category: 'Slots', rtp: 96.1, minBet: 1, maxBet: 500, active: 1, players: 1247, description: 'Gira los rodillos y busca las combinaciones ganadoras.' },
    { id: 'baccarat', name: 'Baccarat', icon: '💎', category: 'Mesa', rtp: 98.9, minBet: 50, maxBet: 200000, active: 1, players: 89, description: 'El juego favorito de la alta sociedad.' },
    { id: 'craps', name: 'Dados', icon: '🎯', category: 'Mesa', rtp: 98.6, minBet: 10, maxBet: 25000, active: 1, players: 156, description: 'Lanza los dados y prueba tu suerte en la mesa más emocionante.' },
  ];

  const insertGame = db.prepare(`INSERT INTO games (id, name, icon, category, rtp, minBet, maxBet, active, players, description) 
                                 VALUES (@id, @name, @icon, @category, @rtp, @minBet, @maxBet, @active, @players, @description)`);
  games.forEach(g => insertGame.run(g));
}

const txnCount = db.prepare('SELECT COUNT(*) as count FROM transactions').get().count;
if (txnCount === 0) {
  console.log('Seeding transactions...');
  const txns = [
    { id: 'txn-001', userId: 2, type: 'deposit', amount: 25000, gameId: null, status: 'completed', createdAt: '2025-06-15T11:00:00Z' },
    { id: 'txn-002', userId: 2, type: 'bet', amount: 5000, gameId: 'blackjack', status: 'completed', createdAt: '2025-06-16T15:30:00Z' },
    { id: 'txn-003', userId: 2, type: 'win', amount: 9800, gameId: 'blackjack', status: 'completed', createdAt: '2025-06-16T15:32:00Z' },
    { id: 'txn-004', userId: 2, type: 'withdrawal', amount: 8000, gameId: null, status: 'completed', createdAt: '2025-06-20T10:00:00Z' },
    { id: 'txn-005', userId: 3, type: 'deposit', amount: 10000, gameId: null, status: 'completed', createdAt: '2025-08-20T09:30:00Z' },
    { id: 'txn-006', userId: 3, type: 'bet', amount: 2000, gameId: 'slots', status: 'completed', createdAt: '2025-08-21T18:45:00Z' },
    { id: 'txn-007', userId: 3, type: 'win', amount: 4500, gameId: 'slots', status: 'completed', createdAt: '2025-08-21T18:47:00Z' },
  ];

  const insertTxn = db.prepare(`INSERT INTO transactions (id, userId, type, amount, gameId, status, createdAt) 
                                 VALUES (@id, @userId, @type, @amount, @gameId, @status, @createdAt)`);
  txns.forEach(t => insertTxn.run(t));
}

const actCount = db.prepare('SELECT COUNT(*) as count FROM activity').get().count;
if (actCount === 0) {
  console.log('Seeding activity logs...');
  const logs = [
    { id: 'act-001', type: 'registration', message: '<strong>María González</strong> se registró como nuevo usuario', color: 'gold', createdAt: new Date(Date.now() - 15 * 60000).toISOString() },
    { id: 'act-002', type: 'deposit', message: '<strong>Carlos Mendoza</strong> realizó un depósito de <strong>$5,000</strong>', color: 'green', createdAt: new Date(Date.now() - 32 * 60000).toISOString() },
    { id: 'act-003', type: 'win', message: '<strong>María González</strong> ganó <strong>$4,500</strong> en Slots', color: 'gold', createdAt: new Date(Date.now() - 48 * 60000).toISOString() },
  ];

  const insertAct = db.prepare(`INSERT INTO activity (id, type, message, color, createdAt) VALUES (@id, @type, @message, @color, @createdAt)`);
  logs.forEach(l => insertAct.run(l));
}

const cfgCount = db.prepare('SELECT COUNT(*) as count FROM config').get().count;
if (cfgCount === 0) {
  console.log('Seeding casino config...');
  const configs = [
    { key: 'casinoName', value: 'Atlantic City' },
    { key: 'currency', value: 'USD' },
    { key: 'minAge', value: '18' },
    { key: 'defaultBalance', value: '5000' },
    { key: 'maintenanceMode', value: 'false' },
    { key: 'registrationOpen', value: 'true' },
  ];

  const insertCfg = db.prepare(`INSERT INTO config (key, value) VALUES (?, ?)`);
  configs.forEach(c => insertCfg.run(c.key, c.value));
}

console.log('Database initialised at', dbPath);

module.exports = db;
