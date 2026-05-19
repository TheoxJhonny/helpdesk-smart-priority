const pool = require('./db');

async function obtenerTodos() {
  const [rows] = await pool.query('SELECT * FROM tickets ORDER BY fechaCreacion DESC');
  return rows;
}

async function obtenerPorId(id) {
  const [rows] = await pool.query('SELECT * FROM tickets WHERE id = ?', [id]);
  return rows[0];
}

async function crear(ticket) {
  const sql = `INSERT INTO tickets
    (nombreSolicitante, correo, categoria, descripcion, impacto, urgencia, tiempoEstimado, estado, prioridad, puntajePrioridad)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  const valores = [
    ticket.nombreSolicitante,
    ticket.correo,
    ticket.categoria,
    ticket.descripcion,
    ticket.impacto,
    ticket.urgencia,
    ticket.tiempoEstimado,
    ticket.estado || 'pendiente',
    ticket.prioridad,
    ticket.puntajePrioridad
  ];
  const [resultado] = await pool.query(sql, valores);
  return obtenerPorId(resultado.insertId);
}

async function actualizar(id, ticket) {
  const sql = `UPDATE tickets SET
    nombreSolicitante = ?, correo = ?, categoria = ?, descripcion = ?, impacto = ?, urgencia = ?,
    tiempoEstimado = ?, estado = ?, prioridad = ?, puntajePrioridad = ?
    WHERE id = ?`;
  const valores = [
    ticket.nombreSolicitante,
    ticket.correo,
    ticket.categoria,
    ticket.descripcion,
    ticket.impacto,
    ticket.urgencia,
    ticket.tiempoEstimado,
    ticket.estado,
    ticket.prioridad,
    ticket.puntajePrioridad,
    id
  ];
  const [resultado] = await pool.query(sql, valores);
  if (resultado.affectedRows === 0) return null;
  return obtenerPorId(id);
}

async function eliminar(id) {
  const [resultado] = await pool.query('DELETE FROM tickets WHERE id = ?', [id]);
  return resultado.affectedRows > 0;
}

module.exports = { obtenerTodos, obtenerPorId, crear, actualizar, eliminar };
