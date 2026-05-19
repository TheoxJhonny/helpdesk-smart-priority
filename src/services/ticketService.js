const repo = require('../data/ticketRepository');
const { calcularPrioridad } = require('./priorityService');

async function listarTickets() { return repo.obtenerTodos(); }

async function buscarTicket(id) {
  const ticket = await repo.obtenerPorId(id);
  if (!ticket) {
    const error = new Error('Ticket no encontrado');
    error.status = 404;
    throw error;
  }
  return ticket;
}

async function crearTicket(datos) {
  const prioridad = calcularPrioridad(datos);
  return repo.crear({ ...datos, ...prioridad, estado: datos.estado || 'pendiente' });
}

async function actualizarTicket(id, datos) {
  const actual = await buscarTicket(id);
  const mezclado = { ...actual, ...datos };
  const prioridad = calcularPrioridad(mezclado);
  const actualizado = await repo.actualizar(id, { ...mezclado, ...prioridad });
  return actualizado;
}

async function eliminarTicket(id) {
  await buscarTicket(id);
  return repo.eliminar(id);
}

module.exports = { listarTickets, buscarTicket, crearTicket, actualizarTicket, eliminarTicket };
