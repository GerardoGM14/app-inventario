# App Inventario - Full Stack

Aplicación de inventario con backend de microservicios (Java + Spring Cloud) y frontend en React.

## Estructura

```
app-inventario/
├── .tools/              # JDK 17 + Maven 3.9.9 portables (no requiere instalación global)
├── backend/
│   ├── eureka-server/   # Servidor de registro (puerto 8761)
│   ├── zuul-gateway/    # Gateway perimetral (puerto 8080)
│   ├── ms-buscador/     # Microservicio buscador + H2 (puerto 8081)
│   └── ms-operador/     # Microservicio operador (puerto 8082)
├── frontend/            # React 18 + Vite + React Router (puerto 5173)
├── docs/                # Word con las indicaciones
├── start-all.ps1        # Arranca los 4 servicios del backend
└── start-frontend.ps1   # Arranca el frontend
```

## Requisitos previos

- Windows con PowerShell
- Node 18+ (ya disponible)
- **No necesitas instalar Java ni Maven**: están en `.tools/` (portables)

## Arranque

### Backend completo

```powershell
.\start-all.ps1
```

Abre 4 ventanas (una por servicio). Espera ~30s a que todos se registren en Eureka.

URLs:
- Eureka:        http://localhost:8761
- Zuul (API):    http://localhost:8080
- Buscador:      http://localhost:8081
- Operador:      http://localhost:8082
- H2 Console:    http://localhost:8081/h2-console

### Frontend

En otra ventana:

```powershell
.\start-frontend.ps1
```

Abre http://localhost:5173

## Recompilar el backend

Si modificas código:

```powershell
. .\.tools\activate.ps1
cd backend\<servicio>
mvn -DskipTests package
```

## Endpoints del backend (vía Zuul - puerto 8080)

### Buscador (CRUD productos)

- `GET    /api/buscador/productos` - lista con filtros (sku, nombre, categoria, proveedor, ubicacion, precioMin, precioMax, stockMin, stockMax)
- `GET    /api/buscador/productos/{id}`
- `GET    /api/buscador/productos/sku/{sku}`
- `POST   /api/buscador/productos`
- `PUT    /api/buscador/productos/{id}`
- `DELETE /api/buscador/productos/{id}`
- `PATCH  /api/buscador/productos/{id}/stock/ajustar`  body: `{ "delta": 5 }`
- `PATCH  /api/buscador/productos/{id}/stock/fijar`    body: `{ "valor": 100 }`

### Operador

- `POST /api/operador/operaciones/entrada`  body: `{ "productoId": 1, "cantidad": 10 }`
- `POST /api/operador/operaciones/salida`   body: `{ "productoId": 1, "cantidad": 5 }`
- `POST /api/operador/operaciones/ajuste`   body: `{ "productoId": 1, "stockReal": 50 }`

## Verificación rápida

Tras arrancar todo, prueba:

```powershell
# Ver Eureka registrados
curl http://localhost:8761

# Listar productos vía Zuul
curl http://localhost:8080/api/buscador/productos

# Hacer una entrada de stock
curl -X POST http://localhost:8080/api/operador/operaciones/entrada `
  -H "Content-Type: application/json" `
  -d '{"productoId":1,"cantidad":10}'
```
