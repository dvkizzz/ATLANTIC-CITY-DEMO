// routes/admin.js
const express = require('express');
const supabase = require('../db');
const { verifyToken, verifyAdmin } = require('../middleware/auth');
const { isNonEmptyString, isPositiveNumber } = require('../utils/validators');

const router = express.Router();

// Todas las rutas de este archivo requieren admin.
router.use(verifyToken, verifyAdmin);

function handleError(res, err, context) {
  console.error(`Error en ${context}:`, err);
  res.status(500).json({ message: 'Error del servidor' });
}

// ---------- Juegos ----------

router.get('/games', async (req, res) => {
  try {
    const { data, error } = await supabase.from('games').select('*');
    if (error) throw error;
    res.json(data);
  } catch (err) {
    handleError(res, err, 'GET /games');
  }
});

router.post('/games', async (req, res) => {
  const { id, name, description, minBet, maxBet } = req.body;

  if (!isNonEmptyString(id) || !isNonEmptyString(name)) {
    return res.status(400).json({ message: 'id y name son requeridos' });
  }
  if (!isPositiveNumber(minBet) || !isPositiveNumber(maxBet) || minBet > maxBet) {
    return res.status(400).json({ message: 'minBet y maxBet deben ser números válidos, con minBet <= maxBet' });
  }

  try {
    const { error } = await supabase.from('games').insert([
      {
        id,
        name,
        icon: req.body.icon || '🎮',
        category: req.body.category || 'General',
        rtp: req.body.rtp || 95,
        minBet,
        maxBet,
        active: 1,
        players: 0,
        description: description || ''
      }
    ]);
    
    if (error) {
      if (error.code === '23505') { // Postgres unique violation code
        return res.status(409).json({ message: 'Ya existe un juego con ese id' });
      }
      throw error;
    }
    
    res.status(201).json({ id });
  } catch (err) {
    handleError(res, err, 'POST /games');
  }
});

router.put('/games/:id', async (req, res) => {
  const { id } = req.params;
  const { name, description, minBet, maxBet } = req.body;

  if (!isNonEmptyString(name)) {
    return res.status(400).json({ message: 'name es requerido' });
  }
  if (!isPositiveNumber(minBet) || !isPositiveNumber(maxBet) || minBet > maxBet) {
    return res.status(400).json({ message: 'minBet y maxBet deben ser números válidos, con minBet <= maxBet' });
  }

  try {
    const { data, error } = await supabase
      .from('games')
      .update({ name, description: description || '', minBet, maxBet })
      .eq('id', id)
      .select();
      
    if (error) throw error;
    if (!data || data.length === 0) return res.status(404).json({ message: 'Juego no encontrado' });
    
    res.json({ updated: true });
  } catch (err) {
    handleError(res, err, 'PUT /games/:id');
  }
});

router.delete('/games/:id', async (req, res) => {
  try {
    const { data, error } = await supabase.from('games').delete().eq('id', req.params.id).select();
    if (error) throw error;
    if (!data || data.length === 0) return res.status(404).json({ message: 'Juego no encontrado' });
    res.json({ deleted: true });
  } catch (err) {
    handleError(res, err, 'DELETE /games/:id');
  }
});

// ---------- Empleados ----------

router.get('/employees', async (req, res) => {
  try {
    const { data, error } = await supabase.from('employees').select('*');
    if (error) throw error;
    res.json(data);
  } catch (err) {
    handleError(res, err, 'GET /employees');
  }
});

router.post('/employees', async (req, res) => {
  const { name, position, salary } = req.body;

  if (!isNonEmptyString(name) || !isNonEmptyString(position)) {
    return res.status(400).json({ message: 'name y position son requeridos' });
  }
  if (!isPositiveNumber(salary)) {
    return res.status(400).json({ message: 'salary debe ser un número válido' });
  }

  try {
    const { data, error } = await supabase
      .from('employees')
      .insert([{ name, position, salary }])
      .select('id')
      .single();
      
    if (error) throw error;
    res.status(201).json({ id: data.id });
  } catch (err) {
    handleError(res, err, 'POST /employees');
  }
});

router.put('/employees/:id', async (req, res) => {
  const { name, position, salary } = req.body;

  if (!isNonEmptyString(name) || !isNonEmptyString(position)) {
    return res.status(400).json({ message: 'name y position son requeridos' });
  }
  if (!isPositiveNumber(salary)) {
    return res.status(400).json({ message: 'salary debe ser un número válido' });
  }

  try {
    const { data, error } = await supabase
      .from('employees')
      .update({ name, position, salary })
      .eq('id', req.params.id)
      .select();
      
    if (error) throw error;
    if (!data || data.length === 0) return res.status(404).json({ message: 'Empleado no encontrado' });
    res.json({ updated: true });
  } catch (err) {
    handleError(res, err, 'PUT /employees/:id');
  }
});

router.delete('/employees/:id', async (req, res) => {
  try {
    const { data, error } = await supabase.from('employees').delete().eq('id', req.params.id).select();
    if (error) throw error;
    if (!data || data.length === 0) return res.status(404).json({ message: 'Empleado no encontrado' });
    res.json({ deleted: true });
  } catch (err) {
    handleError(res, err, 'DELETE /employees/:id');
  }
});

// ---------- Transacciones (solo lectura, con paginación) ----------

router.get('/transactions', async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit, 10) || 50, 200);
  const offset = Math.max(parseInt(req.query.offset, 10) || 0, 0);

  try {
    const { data: rows, error, count } = await supabase
      .from('transactions')
      .select('*', { count: 'exact' })
      .order('createdAt', { ascending: false })
      .range(offset, offset + limit - 1);
      
    if (error) throw error;
    res.json({ data: rows, total: count, limit, offset });
  } catch (err) {
    handleError(res, err, 'GET /transactions');
  }
});

module.exports = router;
