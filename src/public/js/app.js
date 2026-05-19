const API = '/api';
const $ = (id) => document.getElementById(id);
let tickets = [];

function mostrar(view) {
  $('loginView').classList.toggle('hidden', view !== 'login');
  $('adminView').classList.toggle('hidden', view !== 'admin');
}

async function request(url, options = {}) {
  const res = await fetch(API + url, { credentials: 'include', headers: { 'Content-Type': 'application/json' }, ...options });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.errores ? data.errores.join(' ') : data.mensaje || 'Error en la solicitud');
  return data;
}

$('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('loginMsg').textContent = '';
  try {
    await request('/login', { method: 'POST', body: JSON.stringify({ usuario: $('usuario').value, password: $('password').value }) });
    mostrar('admin');
    cargarTickets();
  } catch (error) { $('loginMsg').textContent = error.message; }
});

$('logoutBtn').addEventListener('click', async () => { await request('/logout', { method: 'POST' }); mostrar('login'); });

function datosFormulario() {
  return {
    nombreSolicitante: $('nombreSolicitante').value.trim(),
    correo: $('correo').value.trim(),
    categoria: $('categoria').value,
    descripcion: $('descripcion').value.trim(),
    impacto: $('impacto').value,
    urgencia: $('urgencia').value,
    tiempoEstimado: Number($('tiempoEstimado').value),
    estado: $('estado').value
  };
}

$('ticketForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('formMsg').textContent = '';
  const id = $('ticketId').value;
  try {
    if (id) await request(`/tickets/${id}`, { method: 'PUT', body: JSON.stringify(datosFormulario()) });
    else await request('/tickets', { method: 'POST', body: JSON.stringify(datosFormulario()) });
    limpiarFormulario();
    cargarTickets();
  } catch (error) { $('formMsg').textContent = error.message; }
});

$('cancelEdit').addEventListener('click', limpiarFormulario);
$('searchInput').addEventListener('input', renderTickets);

async function cargarTickets() {
  tickets = await request('/tickets');
  $('totalTickets').textContent = tickets.length;
  renderTickets();
}

function renderTickets() {
  const filtro = $('searchInput').value.toLowerCase();
  const filtrados = tickets.filter(t => `${t.nombreSolicitante} ${t.correo} ${t.categoria} ${t.estado}`.toLowerCase().includes(filtro));
  $('ticketsList').innerHTML = filtrados.map(t => `
    <article class="ticket-card">
      <div class="ticket-top"><h3>#${t.id} ${t.nombreSolicitante}</h3><span class="pill ${t.prioridad}">${t.prioridad} · ${t.puntajePrioridad} pts</span></div>
      <div class="meta"><span>${t.correo}</span><span>${t.categoria}</span><span>${t.impacto}/${t.urgencia}</span><span>${t.tiempoEstimado}h</span><span>${t.estado}</span></div>
      <p class="description">${t.descripcion}</p>
      <div class="card-actions"><button class="ghost-btn" onclick='editarTicket(${JSON.stringify(t).replace(/'/g, '&apos;')})'>Actualizar</button><button class="ghost-btn danger" onclick="eliminarTicket(${t.id})">Eliminar</button></div>
    </article>`).join('') || '<p>No hay tickets registrados.</p>';
}

window.editarTicket = (t) => {
  $('ticketId').value = t.id;
  $('nombreSolicitante').value = t.nombreSolicitante;
  $('correo').value = t.correo;
  $('categoria').value = t.categoria;
  $('descripcion').value = t.descripcion;
  $('impacto').value = t.impacto;
  $('urgencia').value = t.urgencia;
  $('tiempoEstimado').value = t.tiempoEstimado;
  $('estado').value = t.estado;
  $('formTitle').textContent = `Actualizar ticket #${t.id}`;
  scrollTo({ top: 0, behavior: 'smooth' });
};

window.eliminarTicket = async (id) => {
  if (!confirm('¿Eliminar este ticket?')) return;
  await request(`/tickets/${id}`, { method: 'DELETE' });
  cargarTickets();
};

function limpiarFormulario() {
  $('ticketForm').reset();
  $('ticketId').value = '';
  $('formTitle').textContent = 'Registrar ticket';
  $('formMsg').textContent = '';
}

(async function init() {
  try {
    const sesion = await request('/session');
    if (sesion.autenticado) { mostrar('admin'); cargarTickets(); }
    else mostrar('login');
  } catch { mostrar('login'); }
})();
