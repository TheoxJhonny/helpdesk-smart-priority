CREATE DATABASE IF NOT EXISTS helpdesk_smart_priority;
USE helpdesk_smart_priority;

CREATE TABLE IF NOT EXISTS tickets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombreSolicitante VARCHAR(120) NOT NULL,
  correo VARCHAR(150) NOT NULL,
  categoria ENUM('hardware','software','red','cuenta','otro') NOT NULL,
  descripcion TEXT NOT NULL,
  impacto ENUM('bajo','medio','alto') NOT NULL,
  urgencia ENUM('baja','media','alta') NOT NULL,
  tiempoEstimado DECIMAL(5,2) NOT NULL,
  estado ENUM('pendiente','en proceso','resuelto') NOT NULL DEFAULT 'pendiente',
  prioridad ENUM('Baja','Media','Alta','Crítica') NOT NULL,
  puntajePrioridad INT NOT NULL,
  fechaCreacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO tickets
(nombreSolicitante, correo, categoria, descripcion, impacto, urgencia, tiempoEstimado, estado, prioridad, puntajePrioridad)
VALUES
('María López', 'maria.lopez@institucion.cl', 'red', 'No puede conectarse a la red del laboratorio.', 'alto', 'alta', 2, 'pendiente', 'Alta', 7),
('Carlos Rojas', 'carlos.rojas@institucion.cl', 'software', 'El programa de clases no abre correctamente.', 'medio', 'media', 5, 'en proceso', 'Media', 5);
