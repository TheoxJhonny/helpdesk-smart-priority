const categorias = ['hardware', 'software', 'red', 'cuenta', 'otro'];
const impactos = ['bajo', 'medio', 'alto'];
const urgencias = ['baja', 'media', 'alta'];
const estados = ['pendiente', 'en proceso', 'resuelto'];

function validarCorreo(correo) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

function validarTicket(req, res, next) {
  const { nombreSolicitante, correo, categoria, descripcion, impacto, urgencia, tiempoEstimado, estado } = req.body;
  const errores = [];

  if (!nombreSolicitante) errores.push('El nombre del solicitante es obligatorio.');
  if (!correo) errores.push('El correo es obligatorio.');
  else if (!validarCorreo(correo)) errores.push('El formato del correo no es válido.');
  if (!categoria) errores.push('La categoría es obligatoria.');
  else if (!categorias.includes(categoria)) errores.push('La categoría debe ser hardware, software, red, cuenta u otro.');
  if (!descripcion) errores.push('La descripción es obligatoria.');
  if (!impacto) errores.push('El impacto es obligatorio.');
  else if (!impactos.includes(impacto)) errores.push('El impacto debe ser bajo, medio o alto.');
  if (!urgencia) errores.push('La urgencia es obligatoria.');
  else if (!urgencias.includes(urgencia)) errores.push('La urgencia debe ser baja, media o alta.');
  if (tiempoEstimado === undefined || tiempoEstimado === '') errores.push('El tiempo estimado es obligatorio.');
  else if (Number(tiempoEstimado) <= 0) errores.push('El tiempo estimado debe ser mayor a 0.');
  if (estado && !estados.includes(estado)) errores.push('El estado debe ser pendiente, en proceso o resuelto.');

  if (errores.length > 0) return res.status(400).json({ mensaje: 'Error de validación', errores });
  next();
}

module.exports = validarTicket;
