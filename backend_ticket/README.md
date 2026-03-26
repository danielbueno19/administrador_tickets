# Backend Ticket - Plataforma de Venta de Tickets para Eventos

## 📋 Descripción General

**Backend Ticket** es una aplicación backend desarrollada con **Spring Boot 3.5.9** que proporciona una plataforma completa para la gestión, venta y validación de tickets para eventos. El sistema implementa autenticación OAuth2 con Keycloak, gestión de Código QR, búsqueda de texto completo y una arquitectura por capas siguiendo patrones RESTful.

### Características Principales

- ✅ Gestión completa de eventos (crear, actualizar, obtener, listar)
- ✅ Sistema de tipos de tickets con control de inventario
- ✅ Generación automática de códigos QR para cada ticket
- ✅ Validación de tickets con métodos flexibles
- ✅ Autenticación y autorización con OAuth2/JWT (Keycloak)
- ✅ Búsqueda de texto completo en eventos
- ✅ Control de roles (ORGANIZER, STAFF, USER)
- ✅ Paginación en listados
- ✅ Manejo centralizado de excepciones
- ✅ Mapeo de DTOs automático con MapStruct

---

## 🛠️ Tecnologías y Dependencias

### Framework y Base

- **Spring Boot**: 3.5.9
- **Java**: 17
- **Maven**: Gestor de dependencias

### Dependencias Principales

| Dependencia | Versión | Propósito |
|-------------|---------|----------|
| spring-boot-starter-data-jpa | - | ORM y persistencia con JPA |
| spring-boot-starter-web | - | REST API y servidor web |
| spring-boot-starter-security | - | Seguridad y autenticación |
| spring-boot-starter-oauth2-resource-server | - | Servidor de recursos OAuth2 |
| spring-boot-starter-validation | - | Validación de datos |
| mysql-connector-j | - | Driver de conexión MySQL |
| h2 | - | Base de datos embebida (desarrollo) |
| lombok | - | Reducción de boilerplate con anotaciones |
| mapstruct | 1.6.3 | Mapeo automático de DTOs |
| google-zxing (core) | 3.5.2 | Generación de códigos QR |
| google-zxing (javase) | 3.5.2 | Generación de imágenes QR |

---

## 📁 Estructura del Proyecto

```
backend_ticket/
├── src/
│   ├── main/
│   │   ├── java/com/ticket/
│   │   │   ├── BackendTicketApplication.java        # Punto de entrada
│   │   │   ├── config/                              # Configuración
│   │   │   │   ├── SecurityConfig.java              # Configuración OAuth2/JWT
│   │   │   │   ├── JwtAuthenticationConverter.java  # Conversor de JWT
│   │   │   │   ├── JpaConfiguration.java            # Configuración JPA
│   │   │   │   ├── FulltextIndexInitializer.java    # Inicializador de índices
│   │   │   │   └── QrCodeConf.java                  # Configuración QR
│   │   │   ├── controller/                          # Controladores REST
│   │   │   │   ├── EventController.java             # Gestión de eventos
│   │   │   │   ├── TicketController.java            # Gestión de tickets
│   │   │   │   ├── TicketTypeController.java        # Gestión de tipos
│   │   │   │   ├── TicketValidationController.java  # Validación de tickets
│   │   │   │   ├── PublishedEventController.java    # Eventos públicos
│   │   │   │   └── GlobalExceptionHandler.java      # Manejo de excepciones
│   │   │   ├── service/                             # Lógica de negocio
│   │   │   │   ├── EventService.java
│   │   │   │   ├── TicketService.java
│   │   │   │   ├── TicketTypeService.java
│   │   │   │   ├── TicketValidationService.java
│   │   │   │   ├── QrCodeService.java
│   │   │   │   └── impl/                            # Implementaciones
│   │   │   ├── repository/                          # Acceso a datos
│   │   │   │   └── (Interfaces JPA)
│   │   │   ├── domain/                              # Entidades y DTOs
│   │   │   │   ├── entities/                        # Entidades JPA
│   │   │   │   │   ├── Event.java
│   │   │   │   │   ├── Ticket.java
│   │   │   │   │   ├── TicketType.java
│   │   │   │   │   ├── TicketValidation.java
│   │   │   │   │   ├── QrCode.java
│   │   │   │   │   └── User.java
│   │   │   │   └── dtos/                            # Data Transfer Objects
│   │   │   │       └── (Múltiples DTOs para endpoints)
│   │   │   ├── mappers/                             # Mapeo de entidades a DTOs
│   │   │   │   └── EventMapper.java, TicketMapper.java...
│   │   │   ├── filters/                             # Filtros HTTP
│   │   │   │   └── UserProvisioningFilter.java      # Provisión de usuarios
│   │   │   ├── exceptions/                          # Excepciones personalizadas
│   │   │   │   ├── EventNotFoundException.java
│   │   │   │   ├── TicketNotFoundException.java
│   │   │   │   ├── TicketSoldOutException.java
│   │   │   │   └── (otras excepciones)
│   │   │   └── utils/                               # Utilidades
│   │   │       └── JwtUtil.java
│   │   └── resources/
│   │       ├── application.properties               # Configuración de la app
│   │       ├── schema.sql                           # Scripts SQL
│   │       └── META-INF/orm.xml                     # Mapeo de objetos
│   └── test/
│       └── java/com/ticket/                         # Pruebas unitarias
│
├── pom.xml                                           # Archivo de configuración Maven
├── mvnw / mvnw.cmd                                  # Maven wrapper
└── README.md                                        # Este archivo
```

---

## 🚀 Instalación y Configuración

### Requisitos Previos

- **Java 17** o superior
- **MySQL 8.0** o superior
- **Maven 3.8.1** o superior
- **Keycloak** (para autenticación OAuth2)

### Pasos de Instalación

#### 1. Clonar el Repositorio
```bash
git clone <url-del-repositorio>
cd backend_ticket
```

#### 2. Configurar Base de Datos

Crear la base de datos MySQL:
```sql
CREATE DATABASE administrar_data_ticket;
USE administrar_data_ticket;
```

#### 3. Configurar application.properties

Editar `src/main/resources/application.properties`:

```properties
# Configuración de la Aplicación
spring.application.name=backend-ticket

# Configuración MySQL
spring.datasource.url=jdbc:mysql://localhost:3306/administrar_data_ticket
spring.datasource.username=root
spring.datasource.password=@12345
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# Configuración JPA/Hibernate
spring.jpa.show-sql=true                                    # Mostrar SQL en consola
spring.jpa.hibernate.ddl-auto=update                        # Actualizar esquema automáticamente
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

# Configuración Keycloak OAuth2
spring.security.oauth2.resourceserver.jwt.issuer-uri=http://localhost:9090/realms/event-ticket-platform
```

#### 4. Instalar Dependencias

```bash
mvn clean install
```

#### 5. Ejecutar la Aplicación

**Opción 1: Desde Maven**
```bash
mvn spring-boot:run
```

**Opción 2: Desde Java (después de compilar)**
```bash
java -jar target/backend_ticket-0.0.1-SNAPSHOT.jar
```

**Opción 3: Usar Maven Wrapper (Windows)**
```bash
mvnw.cmd spring-boot:run
```

La aplicación estará disponible en: `http://localhost:8080`

---

## 🔐 Autenticación y Autorización

### Sistema OAuth2 con Keycloak

El backend utiliza **OAuth2 Resource Server** con tokens JWT de Keycloak.

#### Configuración de Seguridad (SecurityConfig.java)

```
┌─────────────────────────────────────────────────────────────┐
│             Configuración de Autorización                   │
├─────────────────────────────────────────────────────────────┤
│ GET /api/v1/published-events/**  → PERMITIDO (Público)      │
│ POST /api/v1/events              → ROLE: ORGANIZER          │
│ GET /api/v1/ticket-validations   → ROLE: STAFF              │
│ Todas las demás                  → AUTHENTICATED             │
└─────────────────────────────────────────────────────────────┘
```

#### Roles y Permisos

| Rol | Permisos |
|-----|----------|
| **ORGANIZER** | Crear, leer, actualizar, eliminar eventos propios |
| **STAFF** | Validar tickets, consultar validaciones |
| **USER** | Comprar tickets, ver tickets personales |
| **ADMIN** | Acceso completo (si aplica) |

#### Token JWT

Todo endpoint protegido requiere un token Bearer en el header:

```http
Authorization: Bearer <jwt_token>
```

---

## 📚 Endpoints de la API

### 1. Eventos (EventController)

#### Crear Evento
```http
POST /api/v1/events
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Concierto 2024",
  "description": "Concierto memorable",
  "venue": "Estadio Central",
  "date": "2024-12-25T20:00:00",
  "ticketTypes": [
    {
      "name": "General",
      "price": 50.00,
      "quantity": 1000
    }
  ]
}
```

**Respuesta (201 Created):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "Concierto 2024",
  "organizerId": "user-id",
  "status": "CREATED"
}
```

#### Listar Eventos del Organizador
```http
GET /api/v1/events?page=0&size=10&sort=date,desc
Authorization: Bearer <token>
```

#### Obtener Detalles del Evento
```http
GET /api/v1/events/{eventId}
Authorization: Bearer <token>
```

#### Actualizar Evento
```http
PUT /api/v1/events/{eventId}
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Concierto Modificado",
  "description": "Nueva descripción"
}
```

#### Eliminar Evento
```http
DELETE /api/v1/events/{eventId}
Authorization: Bearer <token>
```

### 2. Eventos Publicados (PublishedEventController)

#### Listar Eventos Públicos
```http
GET /api/v1/published-events?page=0&size=20
```

#### Obtener Detalles Evento Público
```http
GET /api/v1/published-events/{eventId}
```

### 3. Tickets (TicketController)

#### Listar Tickets del Usuario
```http
GET /api/v1/tickets?page=0&size=10
Authorization: Bearer <token>
```

#### Obtener Detalles del Ticket
```http
GET /api/v1/tickets/{ticketId}
Authorization: Bearer <token>
```

#### Descargar QR del Ticket
```http
GET /api/v1/tickets/{ticketId}/qr
Authorization: Bearer <token>
```

### 4. Validación de Tickets (TicketValidationController)

#### Validar Ticket
```http
POST /api/v1/ticket-validations
Authorization: Bearer <token>
Content-Type: application/json

{
  "ticketId": "ticket-uuid",
  "validationMethod": "QR_SCAN",
  "staffId": "staff-uuid"
}
```

#### Listar Validaciones
```http
GET /api/v1/ticket-validations?eventId=event-uuid&page=0&size=20
Authorization: Bearer <token>
```

### 5. Tipos de Tickets (TicketTypeController)

#### Crear Tipo de Ticket
```http
POST /api/v1/ticket-types
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "VIP",
  "price": 150.00,
  "quantity": 100,
  "eventId": "event-uuid"
}
```

#### Listar Tipos de Ticket
```http
GET /api/v1/ticket-types?eventId=event-uuid
Authorization: Bearer <token>
```

#### Actualizar Tipo de Ticket
```http
PUT /api/v1/ticket-types/{ticketTypeId}
Authorization: Bearer <token>

{
  "name": "VIP Plus",
  "price": 200.00,
  "quantity": 150
}
```

---

## 📊 Modelo de Datos

### Entidades Principales

#### Event (Evento)
```
┌─────────────────────────────┐
│        Event                │
├─────────────────────────────┤
│ id (UUID)                   │
│ name (String) [FULLTEXT]    │
│ description (Text)          │
│ venue (String) [FULLTEXT]   │
│ date (DateTime)             │
│ organizerId (UUID)          │
│ status (EventStatusEnum)    │
│ createdAt (DateTime)        │
│ updatedAt (DateTime)        │
└─────────────────────────────┘
```

#### Ticket (Ticket)
```
┌─────────────────────────────┐
│        Ticket               │
├─────────────────────────────┤
│ id (UUID)                   │
│ ticketTypeId (FK)           │
│ userId (FK)                 │
│ eventId (FK)                │
│ qrCodeId (FK)               │
│ status (TicketStatusEnum)   │
│ purchaseDate (DateTime)     │
│ validationDate (DateTime)   │
└─────────────────────────────┘
```

#### TicketType (Tipo de Ticket)
```
┌──────────────────────────────┐
│       TicketType             │
├──────────────────────────────┤
│ id (UUID)                    │
│ eventId (FK)                 │
│ name (String)                │
│ description (Text)           │
│ price (Decimal)              │
│ quantity (Integer)           │
│ availableQuantity (Integer)  │
│ createdAt (DateTime)         │
└──────────────────────────────┘
```

#### QrCode (Código QR)
```
┌──────────────────────────────┐
│       QrCode                 │
├──────────────────────────────┤
│ id (UUID)                    │
│ ticketId (FK)                │
│ qrCodeData (String)          │
│ qrCodeImage (BLOB)           │
│ status (QrCodeStatusEnum)    │
│ generatedAt (DateTime)       │
└──────────────────────────────┘
```

#### TicketValidation (Validación de Ticket)
```
┌──────────────────────────────┐
│    TicketValidation          │
├──────────────────────────────┤
│ id (UUID)                    │
│ ticketId (FK)                │
│ eventId (FK)                 │
│ staffId (FK)                 │
│ method (ValidationMethodEnum)│
│ status (ValidationStatusEnum)│
│ validatedAt (DateTime)       │
└──────────────────────────────┘
```

#### User (Usuario)
```
┌──────────────────────────────┐
│        User                  │
├──────────────────────────────┤
│ id (UUID)                    │
│ keycloakId (String)          │
│ email (String)               │
│ firstName (String)           │
│ lastName (String)            │
│ role (String)                │
│ createdAt (DateTime)         │
└──────────────────────────────┘
```

### Enumeraciones

| Entidad | Enum | Valores |
|---------|------|---------|
| Event | EventStatusEnum | DRAFT, PUBLISHED, CANCELLED, COMPLETED |
| Ticket | TicketStatusEnum | AVAILABLE, SOLD, USED, CANCELLED |
| TicketValidation | TicketValidationStatusEnum | PENDING, VALIDATED, REJECTED |
| TicketValidation | TicketValidationMethodEnum | QR_SCAN, MANUAL, API |
| QrCode | QrCodeStatusEnum | GENERATED, SCANNED, EXPIRED |

---

## 🔧 Servicios Principales

### EventService

**Funcionalidad:**
- Crear eventos con validaciones
- Listar eventos del organizador
- Obtener detalles del evento
- Actualizar eventos
- Eliminar eventos
- Publicar/despublicar eventos

**Métodos Clave:**
```java
Event createEvent(UUID organizerId, CreateEventRequest request);
Page<Event> listEventsForOrganizer(UUID organizerId, Pageable pageable);
Event getEventById(UUID eventId);
Event updateEvent(UUID eventId, UpdateEventRequest request);
void deleteEvent(UUID eventId);
```

### TicketService

**Funcionalidad:**
- Generar tickets
- Listar tickets del usuario
- Obtener detalles del ticket
- Validar disponibilidad
- Controlar inventario

**Métodos Clave:**
```java
Page<Ticket> listTicketsForUser(UUID userId, Pageable pageable);
Ticket getTicketById(UUID ticketId);
Ticket createTicket(UUID userId, UUID ticketTypeId);
void validateTicketAvailability(UUID ticketTypeId);
```

### QrCodeService

**Funcionalidad:**
- Generar códigos QR en formato PNG
- Codificar datos del ticket
- Gestionar estados del QR

**Métodos Clave:**
```java
byte[] generateQrCode(String data);
QrCode createQrCodeForTicket(UUID ticketId);
byte[] getQrCodeImage(UUID ticketId);
```

### TicketValidationService

**Funcionalidad:**
- Validar tickets mediante QR o manual
- Registrar validaciones
- Listar historial de validaciones
- Controlar estado de validación

**Métodos Clave:**
```java
TicketValidation validateTicket(UUID ticketId, TicketValidationRequestDto request);
Page<TicketValidation> listValidations(UUID eventId, Pageable pageable);
```

### TicketTypeService

**Funcionalidad:**
- Crear tipos de tickets
- Listar tipos de tickets
- Actualizar precios y cantidades
- Controlar inventario disponible

**Métodos Clave:**
```java
TicketType createTicketType(CreateTicketTypeRequest request);
List<TicketType> listTicketTypesByEvent(UUID eventId);
TicketType updateTicketType(UUID ticketTypeId, UpdateTicketTypeRequest request);
```

---

## ⚙️ Configuración Avanzada

### SearchConfig - Búsqueda de Texto Completo

La aplicación implementa búsqueda fulltext en eventos:

```sql
ALTER TABLE event ADD FULLTEXT(name, venue);
```

**Características:**
- Búsqueda rápida en nombres y lugares de eventos
- Indexación automática de nuevos eventos
- Compatible con MySQL FULLTEXT INDEX

### QrCodeConf - Configuración de QR

**Parámetros:**
- Tamaño: 300x300 píxeles (por defecto)
- Formato: PNG
- Capacidad: Datos del ticket (UUID + timestamp)

### JwtAuthenticationConverter

Convierte tokens JWT de Keycloak a Authentication:
- Extrae roles de los claims del JWT
- Asigna autoridades basadas en roles
- Valida la firma del token

### UserProvisioningFilter

Filtro que provisiona usuarios automáticamente:
- Crea/actualiza usuario en base de datos
- Sincroniza información de Keycloak
- Ejecuta después de la autenticación del token bearer

---

## 🚨 Manejo de Excepciones

### Excepciones Personalizadas

| Excepción | Código HTTP | Descripción |
|-----------|-------------|-------------|
| EventNotFoundException | 404 | Evento no encontrado |
| TicketNotFoundException | 404 | Ticket no encontrado |
| TicketTypeNotFoundException | 404 | Tipo de ticket no encontrado |
| TicketSoldOutException | 400 | Tickets agotados |
| QrCodeNotFoundException | 404 | Código QR no encontrado |
| QrCodeGenerationException | 500 | Error al generar QR |
| UserNotFoundException | 404 | Usuario no encontrado |
| EventTicketException | 400 | Error en relación evento-ticket |
| EventUpdateException | 400 | Error al actualizar evento |

### GlobalExceptionHandler

Maneja todas las excepciones y retorna respuestas consistentes:

```json
{
  "timestamp": "2024-03-26T10:30:00",
  "status": 404,
  "error": "Not Found",
  "message": "El evento no fue encontrado",
  "path": "/api/v1/events/123"
}
```

---

## 📝 DTOs Principales

### Event DTOs

**CreateEventRequestDto:**
- name, description, venue, date, ticketTypes[]

**CreateEventResponseDto:**
- id, name, organizerId, status

**ListEventResponseDto:**
- id, name, venue, date, status, ticketTypes[]

**GetEventDetailsResponseDto:**
- Información completa del evento + tickets vendidos

**UpdateEventRequestDto:**
- name, description, venue, date (campos opcionales)

### Ticket DTOs

**ListTicketResponseDto:**
- id, ticketType, event, purchaseDate, status

**GetTicketResponseDto:**
- Información completa del ticket + QR

### TicketValidation DTOs

**TicketValidationRequestDto:**
- ticketId, validationMethod, staffId

**TicketValidationResponseDto:**
- id, ticketId, validatedAt, status

---

## 🧪 Testing

### Ejecutar Tests

```bash
# Todos los tests
mvn test

# Tests de una clase específica
mvn test -Dtest=EventControllerMappingTest

# Con cobertura
mvn test jacoco:report
```

### Test Disponibles

- **BackendTicketApplicationTests**: Tests de contexto
- **TicketTypeControllerMappingTest**: Tests de mapping de tipos de ticket
- Tests en `src/test/java/com/ticket/controller/`

---

## 🐛 Troubleshooting

### Error: "No qualifying bean of type 'Jwt' found"

**Causa:** Token JWT no proporcionado o no válido
```bash
# Solución: Asegurar que el token está en el header
Authorization: Bearer <valid_jwt_token>
```

### Error: "Can't resolve url to 'http://localhost:9090/realms/event-ticket-platform'"

**Causa:** Keycloak no está corriendo
```bash
# Solución: Iniciar Keycloak
docker run -p 9090:8080 \
  -e KEYCLOAK_ADMIN=admin \
  -e KEYCLOAK_ADMIN_PASSWORD=admin \
  quay.io/keycloak/keycloak:latest start-dev
```

### Error: "Communications link failure (Connection refused)"

**Causa:** MySQL no está corriendo
```bash
# Solución: Iniciar MySQL
mysql.server start  # macOS
# o
sudo service mysql start  # Linux
# o usar Docker
docker run -p 3306:3306 -e MYSQL_ROOT_PASSWORD=@12345 mysql:8.0
```

### Errores de Validación

Los campos requeridos son validados con anotaciones `@NotNull`, `@NotBlank`, `@Min`, etc.

**Response en caso de error:**
```json
{
  "timestamp": "2024-03-26T10:30:00",
  "status": 400,
  "error": "Validation Error",
  "message": "Validation failed",
  "errors": {
    "name": "debe no estar vacío",
    "price": "debe ser mayor a 0"
  }
}
```

---

## 📈 Guía de Escalabilidad

### Optimizaciones Recomendadas

1. **Base de Datos**
   - Implementar índices adicionales en campos frecuentemente consultados
   - Usar particionamiento para tablas grandes
   - Configurar réplicas para alta disponibilidad

2. **Caché**
   - Implementar Redis para eventos publicados
   - Cachear información de tickets disponibles
   - Usar Spring Cache abstractions

3. **Asincronía**
   - Implementar procesamiento async para generación de QR
   - Usar mensajería (RabbitMQ, Kafka) para eventos
   - Procesamiento de reportes en background

4. **API Gateway**
   - Implementar tasa de limitación (rate limiting)
   - Cacheo en API Gateway
   - Compresión de respuestas

---

## 📦 Compilación y Despliegue

### Compilar JAR

```bash
mvn clean package
```

Genera: `target/backend_ticket-0.0.1-SNAPSHOT.jar`

### Variables de Entorno para Producción

```bash
export SPRING_DATASOURCE_URL=jdbc:mysql://prod-db:3306/administrar_data_ticket
export SPRING_DATASOURCE_USERNAME=prod_user
export SPRING_DATASOURCE_PASSWORD=secure_password
export SPRING_SECURITY_OAUTH2_RESOURCESERVER_JWT_ISSUER_URI=https://prod-keycloak/realms/event-ticket-platform
export SPRING_JPA_HIBERNATE_DDL_AUTO=validate
```

### Ejecutar en Producción

```bash
java -jar backend_ticket-0.0.1-SNAPSHOT.jar \
  --spring.datasource.url=jdbc:mysql://prod-db:3306/administrar_data_ticket \
  --spring.datasource.username=prod_user \
  --spring.datasource.password=secure_password
```

---
