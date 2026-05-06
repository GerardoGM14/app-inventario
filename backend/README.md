# Backend - App Inventario

Sistema de inventario basado en microservicios con **Java 11 + Spring Boot + Spring Cloud (Eureka + Zuul)**.

## Componentes

| Componente | Puerto | Descripción |
|---|---|---|
| `eureka-server` | 8761 | Servidor de registro de servicios (Eureka) |
| `zuul-gateway` | 8080 | Gateway perimetral / API Gateway (Zuul) |
| `ms-buscador` | 8081 | Microservicio CRUD productos + H2 en memoria |
| `ms-operador` | 8082 | Microservicio operaciones (entrada/salida/ajuste/transferencia) |

## Arquitectura

```
Cliente
   │
   ▼
[Zuul :8080] ──► /api/buscador/** ──► ms-buscador (vía Eureka)
                /api/operador/** ──► ms-operador (vía Eureka)
                                           │
                                           ▼ (Feign + Eureka)
                                       ms-buscador (validación)
                                           │
                                           ▼
                                         H2 (memoria)
```

Las llamadas `operador → buscador` usan **OpenFeign** con el `service-id` registrado en Eureka (`ms-buscador`), **sin IP ni puerto**.

## Requisitos

- JDK 11+
- Maven 3.8+

## Orden de arranque

Abrir 4 terminales y levantar en este orden:

```powershell
# 1. Eureka
cd backend\eureka-server
mvn spring-boot:run

# 2. Zuul (esperar ~20s tras Eureka)
cd backend\zuul-gateway
mvn spring-boot:run

# 3. Buscador
cd backend\ms-buscador
mvn spring-boot:run

# 4. Operador
cd backend\ms-operador
mvn spring-boot:run
```

Verificar registro: http://localhost:8761

## Endpoints (vía Zuul → http://localhost:8080)

### Buscador

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/buscador/productos` | Listar / buscar (filtros: `sku`, `nombre`, `categoria`, `proveedor`, `ubicacion`, `precioMin`, `precioMax`, `stockMin`, `stockMax`) |
| GET | `/api/buscador/productos/{id}` | Obtener por id |
| GET | `/api/buscador/productos/sku/{sku}` | Obtener por SKU |
| POST | `/api/buscador/productos` | Crear |
| PUT | `/api/buscador/productos/{id}` | Actualizar |
| DELETE | `/api/buscador/productos/{id}` | Eliminar |
| PATCH | `/api/buscador/productos/{id}/stock/ajustar` | Body: `{"delta": 5}` |
| PATCH | `/api/buscador/productos/{id}/stock/fijar` | Body: `{"valor": 100}` |

### Operador

| Método | Ruta | Body |
|---|---|---|
| POST | `/api/operador/operaciones/entrada` | `{"productoId":1,"cantidad":10,"referencia":"OC-001"}` |
| POST | `/api/operador/operaciones/salida` | `{"productoId":1,"cantidad":3,"referencia":"VTA-001"}` |
| POST | `/api/operador/operaciones/ajuste` | `{"productoId":1,"stockReal":50,"motivo":"Inventario fisico"}` |
| POST | `/api/operador/operaciones/transferencia?productoId=1&cantidad=2&origen=A1&destino=B2` | — |

## Ejemplos rápidos (PowerShell)

```powershell
# Listar
curl http://localhost:8080/api/buscador/productos

# Buscar por categoría
curl "http://localhost:8080/api/buscador/productos?categoria=Herramientas"

# Registrar entrada
curl -X POST http://localhost:8080/api/operador/operaciones/entrada `
  -H "Content-Type: application/json" `
  -d '{"productoId":1,"cantidad":15,"referencia":"OC-2026-001"}'
```

## Datos de prueba

`ms-buscador/src/main/resources/data.sql` carga 10 productos de ferretería al iniciar.

## Consola H2

http://localhost:8081/h2-console
- JDBC URL: `jdbc:h2:mem:inventariodb`
- Usuario: `sa` (sin password)
