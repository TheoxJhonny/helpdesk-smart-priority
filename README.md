# HelpDesk Smart Priority

Sistema web para registrar, visualizar, actualizar y eliminar tickets de soporte técnico. El proyecto usa Node.js, Express, MySQL Workbench y una interfaz HTML/CSS/JavaScript conectada al backend con Fetch API.

## Tecnologías utilizadas

- Node.js
- Express
- MySQL / MySQL Workbench
- HTML5
- CSS3
- JavaScript
- Fetch API
- express-session
- dotenv

## Credenciales de prueba

Usuario: `admin`  
Contraseña: `1234`

Estas credenciales se pueden cambiar en el archivo `.env`.

## Instalación

1. Instalar Node.js.
2. Abrir el proyecto en Visual Studio Code.
3. Abrir una terminal en la carpeta del proyecto.
4. Ejecutar:

```bash
npm install
```

5. Copiar `.env.example` y renombrarlo como `.env`.
6. Editar los datos de conexión a MySQL:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password_de_mysql
DB_NAME=helpdesk_smart_priority
```

## Base de datos en MySQL Workbench

1. Abrir MySQL Workbench.
2. Crear una nueva pestaña SQL.
3. Abrir el archivo `database/schema.sql`.
4. Ejecutar todo el script.
5. Verificar que se haya creado la base de datos `helpdesk_smart_priority` y la tabla `tickets`.

## Ejecución

```bash
npm start
```

Luego abrir:

```text
http://localhost:3000
```

## Endpoints

| Método | Endpoint | Función |
|---|---|---|
| POST | /api/login | Inicio de sesión |
| POST | /api/logout | Cerrar sesión |
| GET | /api/session | Revisar sesión activa |
| GET | /api/tickets | Listar tickets |
| GET | /api/tickets/:id | Obtener ticket por ID |
| POST | /api/tickets | Crear ticket |
| PUT | /api/tickets/:id | Actualizar ticket |
| DELETE | /api/tickets/:id | Eliminar ticket |

## Ejemplo de ticket en JSON

```json
{
  "nombreSolicitante": "Ana Torres",
  "correo": "ana.torres@institucion.cl",
  "categoria": "red",
  "descripcion": "No tiene conexión a internet en la sala de clases.",
  "impacto": "alto",
  "urgencia": "alta",
  "tiempoEstimado": 2,
  "estado": "pendiente"
}
```

## Algoritmo de prioridad

El sistema calcula la prioridad automáticamente usando:

- Impacto: bajo = 1, medio = 2, alto = 3.
- Urgencia: baja = 1, media = 2, alta = 3.
- Si la categoría es `red` o `cuenta`, suma 1 punto.
- Si el tiempo estimado es mayor a 4 horas, suma 1 punto.

Resultado:

- 1 a 3: Baja
- 4 a 5: Media
- 6: Alta
- 7 o más: Crítica

## Seguridad básica

El proyecto utiliza cookies de sesión mediante `express-session`. Los endpoints de tickets están protegidos, por lo que el usuario debe iniciar sesión antes de crear, listar, actualizar o eliminar tickets.

### ¿Qué es HTTPS?

HTTPS es una versión segura del protocolo HTTP. Permite que la información enviada entre el navegador y el servidor viaje cifrada.

### ¿Qué riesgos ayuda a mitigar?

Ayuda a reducir riesgos como robo de credenciales, interceptación de datos y manipulación de información durante la comunicación entre cliente y servidor.

### ¿Por qué es importante?

Es importante porque una aplicación con login maneja datos sensibles como usuario, contraseña, correos y solicitudes. En producción, siempre debería usarse HTTPS para proteger esa información.

