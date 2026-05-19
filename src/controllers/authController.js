require('dotenv').config();

function login(req, res) {
  const { usuario, password } = req.body;
  const adminUser = process.env.ADMIN_USER || 'admin';
  const adminPass = process.env.ADMIN_PASSWORD || '1234';

  if (usuario === adminUser && password === adminPass) {
    req.session.usuario = usuario;
    return res.status(200).json({ mensaje: 'Login correcto', usuario });
  }
  return res.status(401).json({ mensaje: 'Credenciales inválidas' });
}

function logout(req, res) {
  req.session.destroy(() => res.status(200).json({ mensaje: 'Sesión cerrada correctamente' }));
}

function estadoSesion(req, res) {
  res.json({ autenticado: Boolean(req.session && req.session.usuario), usuario: req.session?.usuario || null });
}

module.exports = { login, logout, estadoSesion };
