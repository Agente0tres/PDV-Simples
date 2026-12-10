const express = require('express');
const router = express.Router();

// Acesso do operador: usuário/senha via variáveis de ambiente.
// Em produção, defina ADMIN_USER e ADMIN_PASSWORD no Render.
// O padrão admin/1234 existe só para desenvolvimento local — nunca use em produção.
const ADMIN_USER = (process.env.ADMIN_USER || 'admin').toLowerCase().trim();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '1234';

const cookieOptions = {
  httpOnly: true,
  sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
  secure: process.env.NODE_ENV === 'production',
  maxAge: 24 * 60 * 60 * 1000,
  path: '/',
};

// @route   POST api/auth/login
// @desc    Login e retornar token
// @access  Público
router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  const normalizedUsername = typeof username === 'string' ? username.toLowerCase().trim() : '';
  if (normalizedUsername !== ADMIN_USER || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ msg: 'Usuário ou senha inválidos' });
  }

  const user = { id: '000000000000000000000001', username: ADMIN_USER, role: 'admin' };
  res.json({ user });
});

// @route   GET api/auth/me
// @desc    Informar o operador da sessão pública
// @access  Público durante a fase sem login
router.get('/me', (req, res) => {
  res.json({ username: ADMIN_USER, role: 'admin' });
});

router.post('/logout', (req, res) => {
  const clearCookieOptions = { ...cookieOptions };
  delete clearCookieOptions.maxAge;
  res.clearCookie('pdv_token', clearCookieOptions);
  res.status(204).end();
});

module.exports = router;