(function () {

  const DEFAULT_CONFIG = {
    casinoName: 'Atlantic City',
    currency: 'USD',
    minAge: 18,
    defaultBalance: 5000,
    maintenanceMode: false,
    registrationOpen: true
  };

  const DEFAULT_GAMES = [
    { id: 'blackjack', name: 'Blackjack', icon: '🃏', category: 'Mesa', rtp: 99.5, minBet: 10, maxBet: 10000, active: true, players: 342, description: 'El clásico juego de 21. Supera al dealer sin pasarte.' },
    { id: 'roulette', name: 'Ruleta Europea', icon: '🎰', category: 'Mesa', rtp: 97.3, minBet: 5, maxBet: 50000, active: true, players: 518, description: 'Apuesta al número, color o sección de tu preferencia.' },
    { id: 'poker', name: 'Poker Texas Hold\'em', icon: '♠️', category: 'Mesa', rtp: 98.2, minBet: 25, maxBet: 100000, active: true, players: 205, description: 'Demuestra tu habilidad en el rey de los juegos de cartas.' },
    { id: 'slots', name: 'Tragamonedas Premium', icon: '🎰', category: 'Slots', rtp: 96.1, minBet: 1, maxBet: 500, active: true, players: 1247, description: 'Gira los rodillos y busca las combinaciones ganadoras.' },
    { id: 'baccarat', name: 'Baccarat', icon: '💎', category: 'Mesa', rtp: 98.9, minBet: 50, maxBet: 200000, active: true, players: 89, description: 'El juego favorito de la alta sociedad.' },
    { id: 'craps', name: 'Dados', icon: '🎯', category: 'Mesa', rtp: 98.6, minBet: 10, maxBet: 25000, active: true, players: 156, description: 'Lanza los dados y prueba tu suerte en la mesa más emocionante.' }
  ];

  const DEFAULT_USERS = [
    {
      id: 'user_admin',
      firstName: 'Administrador',
      lastName: 'Sistema',
      email: 'admin@atlanticcity.com',
      password: 'Admin123!',
      role: 'admin',
      balance: 0,
      status: 'active',
      vip: false,
      birthDate: '1985-03-15',
      createdAt: '2025-01-01T12:00:00Z',
      lastLogin: null,
      totalDeposits: 0,
      totalWithdrawals: 0,
      totalBets: 0,
      totalWins: 0,
      gamesPlayed: 0
    },
    {
      id: 'user_carlos',
      firstName: 'Carlos',
      lastName: 'Mendoza',
      email: 'carlos@email.com',
      password: 'User123!',
      role: 'user',
      balance: 12500,
      status: 'active',
      vip: true,
      birthDate: '1990-07-22',
      createdAt: '2025-06-15T10:30:00Z',
      lastLogin: null,
      totalDeposits: 25000,
      totalWithdrawals: 8000,
      totalBets: 45000,
      totalWins: 40500,
      gamesPlayed: 234
    },
    {
      id: 'user_maria',
      firstName: 'María',
      lastName: 'González',
      email: 'maria@email.com',
      password: 'User123!',
      role: 'user',
      balance: 3200,
      status: 'active',
      vip: false,
      birthDate: '1995-11-08',
      createdAt: '2025-08-20T09:15:00Z',
      lastLogin: null,
      totalDeposits: 10000,
      totalWithdrawals: 3000,
      totalBets: 18000,
      totalWins: 14200,
      gamesPlayed: 87
    },
    {
      id: 'user_alejandro',
      firstName: 'Alejandro',
      lastName: 'Ríos',
      email: 'alejandro@email.com',
      password: 'User123!',
      role: 'user',
      balance: 750,
      status: 'suspended',
      vip: false,
      birthDate: '1988-02-14',
      createdAt: '2025-09-01T12:00:00Z',
      lastLogin: null,
      totalDeposits: 5000,
      totalWithdrawals: 1000,
      totalBets: 12000,
      totalWins: 8750,
      gamesPlayed: 56
    }
  ];

  const DEFAULT_TRANSACTIONS = [
    { id: 'txn_001', userId: 'user_carlos', type: 'deposit', amount: 25000, gameId: null, status: 'completed', createdAt: '2025-06-15T11:00:00Z' },
    { id: 'txn_002', userId: 'user_carlos', type: 'bet', amount: 5000, gameId: 'blackjack', status: 'completed', createdAt: '2025-06-16T15:30:00Z' },
    { id: 'txn_003', userId: 'user_carlos', type: 'win', amount: 9800, gameId: 'blackjack', status: 'completed', createdAt: '2025-06-16T15:32:00Z' },
    { id: 'txn_004', userId: 'user_carlos', type: 'withdrawal', amount: 8000, gameId: null, status: 'completed', createdAt: '2025-06-20T10:00:00Z' },
    { id: 'txn_005', userId: 'user_maria', type: 'deposit', amount: 10000, gameId: null, status: 'completed', createdAt: '2025-08-20T09:30:00Z' },
    { id: 'txn_006', userId: 'user_maria', type: 'bet', amount: 2000, gameId: 'slots', status: 'completed', createdAt: '2025-08-21T18:45:00Z' },
    { id: 'txn_007', userId: 'user_maria', type: 'win', amount: 4500, gameId: 'slots', status: 'completed', createdAt: '2025-08-21T18:47:00Z' }
  ];

  const DEFAULT_ACTIVITY = [
    { id: 'act_001', type: 'registration', message: '<strong>María González</strong> se registró como nuevo usuario', color: 'gold', createdAt: new Date(Date.now() - 15 * 60000).toISOString() },
    { id: 'act_002', type: 'deposit', message: '<strong>Carlos Mendoza</strong> realizó un depósito de <strong>$5,000</strong>', color: 'green', createdAt: new Date(Date.now() - 32 * 60000).toISOString() },
    { id: 'act_003', type: 'win', message: '<strong>María González</strong> ganó <strong>$4,500</strong> en Slots', color: 'gold', createdAt: new Date(Date.now() - 48 * 60000).toISOString() }
  ];

  function getStorage(key, defaultValue) {
    const val = localStorage.getItem(key);
    if (!val) {
      localStorage.setItem(key, JSON.stringify(defaultValue));
      return defaultValue;
    }
    try {
      return JSON.parse(val);
    } catch (e) {
      console.error('Error parsing localStorage key:', key, e);
      return defaultValue;
    }
  }

  function setStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  getStorage('ac_config', DEFAULT_CONFIG);
  getStorage('ac_users', DEFAULT_USERS);
  getStorage('ac_games', DEFAULT_GAMES);
  getStorage('ac_transactions', DEFAULT_TRANSACTIONS);
  getStorage('ac_activity', DEFAULT_ACTIVITY);

  function logActivity(type, message, color) {
    const activities = getStorage('ac_activity', []);
    activities.unshift({
      id: 'act_' + Math.random().toString(36).substr(2, 9),
      type,
      message,
      color,
      createdAt: new Date().toISOString()
    });
    setStorage('ac_activity', activities.slice(0, 100));
  }

  // Escapa HTML para cuando SÍ necesitás insertar datos dinámicos (nombres,
  // emails, etc.) dentro de un template de innerHTML. Uso:
  //   `<strong>${CasinoApp.escapeHtml(user.firstName)}</strong>`
  // en vez de interpolar el dato crudo directamente.
  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  window.CasinoApp = {
    escapeHtml,

    toast(message, type = 'info') {
      let container = document.getElementById('toast-container');
      if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
      }
      const el = document.createElement('div');
      el.className = `toast toast-${type}`;
      // textContent, no innerHTML: los mensajes de toast son siempre texto
      // plano (pueden incluir datos como el nombre del usuario), nunca HTML.
      el.textContent = message;
      container.appendChild(el);

      setTimeout(() => {
        el.remove();
      }, 3000);
    },

    auth: {
      login(email, password) {
        const users = getStorage('ac_users', []);
        const user = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());

        if (!user) {
          return { success: false, error: 'Correo o contraseña incorrectos' };
        }
        if (user.status === 'suspended') {
          return { success: false, error: 'Cuenta suspendida. Contacte al administrador.' };
        }
        if (user.password !== password) {
          return { success: false, error: 'Correo o contraseña incorrectos' };
        }

        user.lastLogin = new Date().toISOString();
        setStorage('ac_users', users);

        const session = {
          userId: user.id,
          email: user.email,
          role: user.role,
          firstName: user.firstName,
          lastName: user.lastName
        };
        localStorage.setItem('ac_session', JSON.stringify(session));

        logActivity('login', `<strong>${escapeHtml(user.firstName)} ${escapeHtml(user.lastName)}</strong> inició sesión`, 'blue');

        return {
          success: true,
          user: user,
          redirect: user.role === 'admin' ? 'admin.html' : 'dashboard.html'
        };
      },

      register(userData) {
        const config = getStorage('ac_config', DEFAULT_CONFIG);
        if (config.registrationOpen === false) {
          return { success: false, error: 'El registro de nuevos usuarios está deshabilitado temporalmente.' };
        }

        const users = getStorage('ac_users', []);
        const emailExists = users.some(u => u.email.toLowerCase() === userData.email.trim().toLowerCase());
        if (emailExists) {
          return { success: false, error: 'El correo electrónico ya está registrado.' };
        }

        const welcomeBalance = config.defaultBalance || 5000;
        const newId = 'user_' + Math.random().toString(36).substr(2, 9);
        const newUser = {
          id: newId,
          firstName: userData.firstName,
          lastName: userData.lastName,
          email: userData.email.trim(),
          password: userData.password,
          role: 'user',
          balance: welcomeBalance,
          status: 'active',
          vip: false,
          birthDate: userData.birthDate || null,
          createdAt: new Date().toISOString(),
          lastLogin: null,
          totalDeposits: welcomeBalance,
          totalWithdrawals: 0,
          totalBets: 0,
          totalWins: 0,
          gamesPlayed: 0
        };

        users.push(newUser);
        setStorage('ac_users', users);

        const transactions = getStorage('ac_transactions', []);
        transactions.push({
          id: 'txn_' + Math.random().toString(36).substr(2, 9),
          userId: newId,
          type: 'deposit',
          amount: welcomeBalance,
          gameId: null,
          status: 'completed',
          createdAt: new Date().toISOString()
        });
        setStorage('ac_transactions', transactions);

        logActivity('registration', `<strong>${escapeHtml(newUser.firstName)} ${escapeHtml(newUser.lastName)}</strong> se registró como nuevo usuario`, 'gold');

        return { success: true, user: newUser };
      },

      logout() {
        const session = this.getSession();
        if (session) {
          logActivity('logout', `<strong>${escapeHtml(session.firstName)} ${escapeHtml(session.lastName)}</strong> cerró sesión`, 'blue');
        }
        localStorage.removeItem('ac_session');
        window.location.href = 'login.html';
      },

      getSession() {
        const sessionStr = localStorage.getItem('ac_session');
        if (!sessionStr) return null;
        try {
          return JSON.parse(sessionStr);
        } catch (e) {
          return null;
        }
      }
    },

    db: {
      users: {
        getAll() {
          return getStorage('ac_users', []);
        },
        getById(id) {
          const users = this.getAll();
          return users.find(u => u.id === id) || null;
        },
        getByEmail(email) {
          const users = this.getAll();
          return users.find(u => u.email.toLowerCase() === email.trim().toLowerCase()) || null;
        },
        add(user) {
          const users = this.getAll();
          const config = getStorage('ac_config', DEFAULT_CONFIG);
          const defaultUser = {
            id: user.id || 'user_' + Math.random().toString(36).substr(2, 9),
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email.trim(),
            password: user.password || 'User123!',
            role: user.role || 'user',
            balance: user.balance !== undefined ? user.balance : config.defaultBalance,
            status: user.status || 'active',
            vip: !!user.vip,
            birthDate: user.birthDate || null,
            createdAt: new Date().toISOString(),
            lastLogin: null,
            totalDeposits: user.totalDeposits !== undefined ? user.totalDeposits : (user.balance || config.defaultBalance),
            totalWithdrawals: user.totalWithdrawals || 0,
            totalBets: user.totalBets || 0,
            totalWins: user.totalWins || 0,
            gamesPlayed: user.gamesPlayed || 0
          };
          users.push(defaultUser);
          setStorage('ac_users', users);

          logActivity('admin_action', `Administrador creó usuario <strong>${escapeHtml(defaultUser.firstName)} ${escapeHtml(defaultUser.lastName)}</strong>`, 'blue');
          return defaultUser;
        },
        update(id, data) {
          const users = this.getAll();
          const idx = users.findIndex(u => u.id === id);
          if (idx === -1) return null;

          if (data.vip !== undefined) {
            data.vip = !!data.vip;
          }

          users[idx] = { ...users[idx], ...data };
          setStorage('ac_users', users);

          const sessionStr = localStorage.getItem('ac_session');
          if (sessionStr) {
            try {
              const session = JSON.parse(sessionStr);
              if (session.userId === id) {
                session.firstName = users[idx].firstName;
                session.lastName = users[idx].lastName;
                localStorage.setItem('ac_session', JSON.stringify(session));
              }
            } catch (e) { }
          }

          return users[idx];
        },
        remove(id) {
          const users = this.getAll();
          const user = users.find(u => u.id === id);
          const filtered = users.filter(u => u.id !== id);
          setStorage('ac_users', filtered);

          if (user) {
            logActivity('admin_action', `Administrador eliminó el usuario <strong>${escapeHtml(user.firstName)} ${escapeHtml(user.lastName)}</strong>`, 'red');
          }
        },
        countVIP() {
          const users = this.getAll();
          return users.filter(u => u.vip === true || u.vip === 1).length;
        }
      },

      transactions: {
        getAll() {
          return getStorage('ac_transactions', []);
        },
        getByUser(userId) {
          const txns = this.getAll();
          return txns.filter(t => t.userId === userId);
        },
        add(txn) {
          const txns = this.getAll();
          const newTxn = {
            id: txn.id || 'txn_' + Math.random().toString(36).substr(2, 9),
            userId: txn.userId,
            type: txn.type,
            amount: parseFloat(txn.amount) || 0,
            gameId: txn.gameId || null,
            status: txn.status || 'completed',
            createdAt: txn.createdAt || new Date().toISOString()
          };
          txns.push(newTxn);
          setStorage('ac_transactions', txns);

          const users = getStorage('ac_users', []);
          const user = users.find(u => u.id === txn.userId);
          const name = user ? `${user.firstName} ${user.lastName}` : `Usuario ${txn.userId}`;
          const formattedAmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: getStorage('ac_config', DEFAULT_CONFIG).currency || 'USD' }).format(newTxn.amount);

          if (newTxn.type === 'deposit') {
            logActivity('deposit', `<strong>${escapeHtml(name)}</strong> realizó un depósito de <strong>${formattedAmt}</strong>`, 'green');
          } else if (newTxn.type === 'withdrawal') {
            logActivity('withdrawal', `<strong>${escapeHtml(name)}</strong> realizó un retiro de <strong>${formattedAmt}</strong>`, 'red');
          } else if (newTxn.type === 'win') {
            const game = getStorage('ac_games', []).find(g => g.id === txn.gameId);
            const gameName = game ? game.name : (txn.gameId || 'Juego');
            logActivity('win', `<strong>${escapeHtml(name)}</strong> ganó <strong>${formattedAmt}</strong> en ${escapeHtml(gameName)}`, 'gold');
          }

          return newTxn;
        },
        totalRevenue() {
          const txns = this.getAll();
          const bets = txns.filter(t => t.type === 'bet').reduce((s, t) => s + t.amount, 0);
          const wins = txns.filter(t => t.type === 'win').reduce((s, t) => s + t.amount, 0);
          return bets - wins;
        },
        todayRevenue() {
          const txns = this.getAll();
          const today = new Date().toDateString();
          const todayTxns = txns.filter(t => new Date(t.createdAt).toDateString() === today);
          const bets = todayTxns.filter(t => t.type === 'bet').reduce((s, t) => s + t.amount, 0);
          const wins = todayTxns.filter(t => t.type === 'win').reduce((s, t) => s + t.amount, 0);
          return bets - wins;
        },
        revenueByDay(days) {
          const txns = this.getAll();
          const result = [];
          const today = new Date();

          for (let i = days - 1; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(today.getDate() - i);
            const dateStr = d.toDateString();

            const dayTxns = txns.filter(t => new Date(t.createdAt).toDateString() === dateStr);
            const bets = dayTxns.filter(t => t.type === 'bet').reduce((s, t) => s + t.amount, 0);
            const wins = dayTxns.filter(t => t.type === 'win').reduce((s, t) => s + t.amount, 0);
            const revenue = bets - wins;

            const label = d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' }).replace('.', '');

            result.push({ label, revenue, bets });
          }
          return result;
        }
      },

      games: {
        getAll() {
          return getStorage('ac_games', []);
        },
        getById(id) {
          const games = this.getAll();
          return games.find(g => g.id === id) || null;
        },
        update(id, data) {
          const games = this.getAll();
          const idx = games.findIndex(g => g.id === id);
          if (idx === -1) return null;

          games[idx] = { ...games[idx], ...data };
          setStorage('ac_games', games);

          logActivity('admin_action', `Administrador actualizó juego <strong>${escapeHtml(games[idx].name)}</strong>`, 'blue');
          return games[idx];
        },
        countActive() {
          const games = this.getAll();
          return games.filter(g => g.active === true || g.active === 1 || g.active === '1').length;
        }
      },

      activity: {
        getAll() {
          const acts = getStorage('ac_activity', []);
          return acts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        },
        add(log) {
          logActivity(log.type, log.message, log.color);
        }
      },

      config: {
        get() {
          return getStorage('ac_config', DEFAULT_CONFIG);
        },
        update(data) {
          const current = this.get();
          const updated = { ...current, ...data };
          setStorage('ac_config', updated);

          logActivity('admin_action', 'Administrador actualizó configuración del casino', 'blue');
          return updated;
        }
      }
    },

    utils: {
      getInitials(firstName, lastName) {
        const f = firstName ? firstName.charAt(0).toUpperCase() : '';
        const l = lastName ? lastName.charAt(0).toUpperCase() : '';
        return (f + l) || 'U';
      },

      avatarColor(firstName) {
        const colors = [
          '#c9a227',
          '#27ae60',
          '#2980b9',
          '#8e44ad',
          '#e74c3c',
          '#16a085',
          '#d35400'
        ];
        if (!firstName) return colors[0];
        let hash = 0;
        for (let i = 0; i < firstName.length; i++) {
          hash = firstName.charCodeAt(i) + ((hash << 5) - hash);
        }
        const index = Math.abs(hash) % colors.length;
        return colors[index];
      },

      formatCurrency(amount) {
        const cfg = getStorage('ac_config', DEFAULT_CONFIG);
        const currency = cfg.currency || 'USD';

        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: currency
        }).format(amount || 0);
      },

      timeAgo(dateString) {
        if (!dateString) return 'hace un momento';
        const now = new Date();
        const past = new Date(dateString);
        const diffMs = now - past;
        const diffMins = Math.floor(diffMs / 60000);

        if (diffMins < 1) return 'justo ahora';
        if (diffMins < 60) return `hace ${diffMins} min`;

        const diffHours = Math.floor(diffMins / 60);
        if (diffHours < 24) return `hace ${diffHours} h`;

        const diffDays = Math.floor(diffHours / 24);
        return `hace ${diffDays} d`;
      },

      formatDate(dateString) {
        if (!dateString) return 'N/A';
        const d = new Date(dateString);
        return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
      },

      formatDateTime(dateString) {
        if (!dateString) return 'N/A';
        const d = new Date(dateString);
        const date = d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
        const time = d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
        return `${date} ${time}`;
      },

      generateId(prefix) {
        const rand = Math.random().toString(36).substr(2, 9);
        return `${prefix}_${rand}`;
      },

      transactionLabel(type) {
        const labels = {
          deposit: 'Depósito',
          withdrawal: 'Retiro',
          bet: 'Apuesta',
          win: 'Ganancia'
        };
        return labels[type] || type;
      },

      statusBadge(status) {
        if (status === 'active') {
          return '<span class="badge badge-green">Activo</span>';
        }
        if (status === 'suspended') {
          return '<span class="badge badge-red">Suspendido</span>';
        }
        return `<span class="badge badge-gray">${status}</span>`;
      }
    }
  };
})();
