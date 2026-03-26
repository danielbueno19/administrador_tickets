# Administrador de Tickets 🎟️

Plataforma fullstack para la venta y gestión de tickets para eventos. Permite a organizadores crear y administrar eventos, a usuarios comprar tickets con código QR, y al staff validar entradas en tiempo real.

---

## Arquitectura del Proyecto

```
administrador_tickets/
├── backend_ticket/     # API REST - Spring Boot 3
├── frontend_ticket/    # SPA - React + Vite
└── docker-compose.yml  # Infraestructura (MySQL, Keycloak, Adminer)
```

---

## Stack Tecnológico

### Backend
| Tecnología | Versión | Uso |
|---|---|---|
| Java | 17 | Lenguaje |
| Spring Boot | 3.5.9 | Framework principal |
| Spring Security + OAuth2 | - | Autenticación JWT/Keycloak |
| Spring Data JPA | - | Persistencia |
| MySQL | latest | Base de datos producción |
| H2 | - | Base de datos en tests |
| MapStruct | 1.6.3 | Mapeo de DTOs |
| Lombok | - | Reducción de boilerplate |
| ZXing | 3.5.2 | Generación de códigos QR |
| Maven | - | Gestión de dependencias |

### Frontend
| Tecnología | Versión | Uso |
|---|---|---|
| React | 19 | UI |
| Vite | 6 | Bundler |
| Redux Toolkit | 2 | Estado global |
| React Router DOM | 7 | Enrutamiento |
| Axios | 1 | Cliente HTTP |
| Keycloak JS | 26 | Autenticación |
| Tailwind CSS | 3 | Estilos |
| React Hot Toast | 2 | Notificaciones |

### Infraestructura (Docker)
- **MySQL** — Base de datos (puerto `3307`)
- **Keycloak** — Identity Provider / OAuth2 (puerto `9090`)
- **Adminer** — Administrador de base de datos (puerto `8888`)

---

## Requisitos Previos

- Docker y Docker Compose
- Java 17+
- Node.js 18+
- Maven 3.8+

---

## Instalación y Ejecución

### 1. Levantar la infraestructura

```bash
docker-compose up -d
```

Esto inicia MySQL, Keycloak y Adminer. Espera unos segundos a que Keycloak esté disponible en `http://localhost:9090`.

### 2. Configurar Keycloak

1. Accede a `http://localhost:9090` con usuario `admin` / contraseña `admin`
2. Crea un nuevo **Realm** llamado `event-ticket-platform`
3. Crea un **Client** con ID `event-ticket-platform-app`
4. Crea los **Roles** de realm: `ORGANIZER`, `STAFF`
5. Asigna los roles a los usuarios según su función

### 3. Ejecutar el Backend

```bash
cd backend_ticket
./mvnw spring-boot:run
```

La API queda disponible en `http://localhost:8080`.

> La base de datos se configura automáticamente con `spring.jpa.hibernate.ddl-auto=update`. El índice FULLTEXT de MySQL se aplica desde `schema.sql` al iniciar.

### 4. Ejecutar el Frontend

```bash
cd frontend_ticket
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:5173`.

---

## Configuración

### Backend — `application.properties`

```properties
# Base de datos
spring.datasource.url=jdbc:mysql://localhost:3306/administrar_data_ticket
spring.datasource.username=root
spring.datasource.password=@12345

# Keycloak (JWT issuer)
spring.security.oauth2.resourceserver.jwt.issuer-uri=http://localhost:9090/realms/event-ticket-platform
```

### Frontend — `.env`

```env
VITE_BASE_URL=http://localhost:5173
```

---

## API REST — Endpoints

Base URL: `http://localhost:8080/api/v1`

### Eventos (Organizador) — requiere rol `ORGANIZER`

| Método | Endpoint | Descripción |
|---|---|---|
| `POST` | `/events` | Crear evento |
| `GET` | `/events` | Listar eventos propios (paginado) |
| `GET` | `/events/{eventId}` | Obtener detalle de un evento |
| `PUT` | `/events/{eventId}` | Actualizar evento |
| `DELETE` | `/events/{eventId}` | Eliminar evento |

### Eventos Publicados — público

| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/published-events?q={query}` | Listar/buscar eventos publicados |
| `GET` | `/published-events/{eventId}` | Detalle de evento publicado |

### Tipos de Ticket — autenticado

| Método | Endpoint | Descripción |
|---|---|---|
| `POST` | `/events/{eventId}/ticket-types/{ticketTypeId}/tickets` | Comprar ticket |

### Tickets del Usuario — autenticado

| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/tickets` | Listar mis tickets (paginado) |
| `GET` | `/tickets/{ticketId}` | Detalle de un ticket |
| `GET` | `/tickets/{ticketId}/qr-codes` | Obtener imagen QR del ticket (PNG) |

### Validación de Tickets — requiere rol `STAFF`

| Método | Endpoint | Descripción |
|---|---|---|
| `POST` | `/ticket-validations` | Validar ticket (manual o por QR) |

**Body de validación:**
```json
{
  "id": "uuid-del-ticket-o-qr",
  "method": "MANUAL"
}
```
`method` puede ser `MANUAL` o `QR_CODE`.

---

## Modelo de Datos

```
User
 ├── organiza → Event (1:N)
 ├── asiste   → Event (N:M)
 └── staff    → Event (N:M)

Event
 └── TicketType (1:N)
      └── Ticket (1:N)
           └── QrCode (1:1)
                └── TicketValidation (1:N)
```

### Estados

**Event:** `DRAFT` → `PUBLISHED` → `CANCELLED`

**Ticket:** `ACTIVE` | `USED` | `CANCELLED`

**QrCode:** `ACTIVE` | `USED`

**TicketValidation:** `SUCCESS` | `FAILED`

---

## Seguridad

- Autenticación mediante **JWT Bearer Token** emitido por Keycloak
- Roles mapeados desde el claim `realm_access.roles` del JWT
- El filtro `UserProvisioningFilter` crea automáticamente el usuario en la BD local al primer login
- Endpoints públicos: solo `GET /api/v1/published-events/**`
- Sesión **stateless** (sin cookies de sesión)

---

## Estructura del Backend

```
com.ticket/
├── config/         # SecurityConfig, JPA, Keycloak, QR
├── controller/     # REST Controllers
├── domain/
│   ├── entities/   # Entidades JPA
│   └── dtos/       # Request/Response DTOs
├── exceptions/     # Excepciones de negocio
├── filters/        # UserProvisioningFilter
├── mappers/        # MapStruct mappers
├── repository/     # Spring Data JPA repositories
├── service/        # Interfaces e implementaciones
└── utils/          # JwtUtil
```

## Estructura del Frontend

```
src/
├── apis/
│   ├── connectors/ # Llamadas específicas por dominio
│   ├── apiCaller.js
│   └── urls.js
├── components/     # Navbar, TicketModal
├── config/         # KeycloakService.js
├── pages/          # Vistas de la aplicación
├── slices/         # Redux slices (EventSlice, EventListSlice)
├── store.js
└── App.jsx
```

---

## Páginas del Frontend

| Ruta | Página | Acceso |
|---|---|---|
| `/` | HomePage | Público |
| `/events` | ListEvent | Organizador |
| `/events/create` | CreateEvent | Organizador |
| `/events/:id/edit` | EditEvent | Organizador |
| `/events/:id` | EventDetails | Organizador |
| `/public-events` | PublicEvents | Público |
| `/my-tickets` | MyTickets | Autenticado |
| `/validate` | ValidateTicket | Staff |

---

## Búsqueda de Eventos

La búsqueda de eventos publicados utiliza un índice **FULLTEXT de MySQL** sobre los campos `name` y `venue` de la tabla `event`, habilitado mediante:

```sql
ALTER TABLE event ADD FULLTEXT(name, venue);
```

Se activa pasando el parámetro `?q=texto` al endpoint `/api/v1/published-events`.

---

## Servicios Docker

| Servicio | Puerto local | Credenciales |
|---|---|---|
| MySQL | `3307` | root / @12345 |
| Adminer | `8888` | — |
| Keycloak | `9090` | admin / admin |
