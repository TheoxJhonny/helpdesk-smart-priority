function requiereLogin(req, res, next) {
  if (req.session && req.session.usuario) return next();
  return res.status(401).json({ mensaje: 'Acceso no autorizado. Inicie sesión primero.' });
}

module.exports = requiereLogin;
