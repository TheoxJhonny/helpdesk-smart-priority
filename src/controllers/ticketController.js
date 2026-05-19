const service = require('../services/ticketService');

async function listar(req, res, next) {
  try { res.status(200).json(await service.listarTickets()); } catch (e) { next(e); }
}
async function detalle(req, res, next) {
  try { res.status(200).json(await service.buscarTicket(req.params.id)); } catch (e) { next(e); }
}
async function crear(req, res, next) {
  try { res.status(201).json(await service.crearTicket(req.body)); } catch (e) { next(e); }
}
async function actualizar(req, res, next) {
  try { res.status(200).json(await service.actualizarTicket(req.params.id, req.body)); } catch (e) { next(e); }
}
async function eliminar(req, res, next) {
  try { await service.eliminarTicket(req.params.id); res.status(200).json({ mensaje: 'Ticket eliminado correctamente' }); } catch (e) { next(e); }
}

module.exports = { listar, detalle, crear, actualizar, eliminar };
