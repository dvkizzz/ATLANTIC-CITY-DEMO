// routes/auth.js
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const supabase = require('../db');
const { jwtSecret, jwtExpiresIn } = require('../config');
const { loginLimiter } = require('../middleware/rateLimiter');
const { isValidEmail, isStrongPassword, isNonEmptyString } = require('../utils/validators');

const router = express.Router();

router.post('/register', loginLimiter, async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  if (!isNonEmptyString(firstName) || !isNonEmptyString(lastName)) {
    return res.status(400).json({ message: 'Nombre y apellido son requeridos' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ message: 'El email no tiene un formato válido' });
  }
  if (!isStrongPassword(password)) {
    return res.status(400).json({
      message: 'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número',
    });
  }

  try {
    const { data: existing, error: existError } = await supabase
      .from('users')
      .select('id')
      .eq('email', email.trim().toLowerCase())
      .maybeSingle();
      
    if (existError) throw existError;
    
    if (existing) {
      return res.status(409).json({ message: 'Ya existe una cuenta con ese email' });
    }

    const hash = await bcrypt.hash(password, 12);
    const { error: insertError } = await supabase
      .from('users')
      .insert([
        {
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim().toLowerCase(),
          password_hash: hash,
          role: 'user',
        }
      ]);
      
    if (insertError) throw insertError;

    res.status(201).json({ message: 'Usuario creado correctamente' });
  } catch (err) {
    console.error('Error en /register:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

router.post('/login', loginLimiter, async (req, res) => {
  const { email, password } = req.body;

  if (!isValidEmail(email) || !isNonEmptyString(password, { maxLength: 200 })) {
    return res.status(400).json({ message: 'Email y contraseña son requeridos' });
  }

  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email.trim().toLowerCase())
      .maybeSingle();
      
    if (error) throw error;

    // Respuesta genérica: no revelamos si falló por email o por contraseña.
    const invalidCredentials = () => res.status(401).json({ message: 'Credenciales inválidas' });

    if (!user) return invalidCredentials();
    if (user.status === 'suspended') {
      return res.status(403).json({ message: 'Esta cuenta está suspendida' });
    }

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return invalidCredentials();

    const token = jwt.sign({ id: user.id, role: user.role }, jwtSecret, { expiresIn: jwtExpiresIn });

    await supabase
      .from('users')
      .update({ lastLogin: new Date().toISOString() })
      .eq('id', user.id);

    res.json({
      token,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('Error en /login:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

module.exports = router;
