function calcularPrioridad(ticket) {
  const impactoPuntos = { bajo: 1, medio: 2, alto: 3 };
  const urgenciaPuntos = { baja: 1, media: 2, alta: 3 };

  const impacto = impactoPuntos[ticket.impacto] || 0;
  const urgencia = urgenciaPuntos[ticket.urgencia] || 0;
  const bonusCategoria = ['red', 'cuenta'].includes(ticket.categoria) ? 1 : 0;
  const bonusTiempo = Number(ticket.tiempoEstimado) > 4 ? 1 : 0;

  const puntajeTotal = impacto + urgencia + bonusCategoria + bonusTiempo;

  let prioridad = 'Baja';
  if (puntajeTotal >= 7) prioridad = 'Crítica';
  else if (puntajeTotal === 6) prioridad = 'Alta';
  else if (puntajeTotal >= 4) prioridad = 'Media';

  return { prioridad, puntajePrioridad: puntajeTotal };
}

module.exports = { calcularPrioridad };
