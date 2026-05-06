# Docker — App Inventario Backend

## Arquitectura

4 contenedores en una red bridge `inventario-net`:

```
┌─────────────────────────────────────────────────┐
│  Host (Windows)                                 │
│                                                 │
│  :8761 ──► eureka-server   :8081 ──► buscador  │
│  :8080 ──► zuul-gateway    :8082 ──► operador  │
│                                                 │
│  Red interna Docker: inventario-net             │
│  Hostnames: eureka-server, ms-buscador,         │
│             ms-operador, zuul-gateway           │
└─────────────────────────────────────────────────┘
```

Cada microservicio se registra en Eureka usando el hostname de Docker (no `localhost`), gracias al perfil `application-docker.yml` que sobreescribe el `defaultZone`.

## Comandos

### Levantar todo

```powershell
docker compose up --build -d
```

Primera vez tarda ~5-10 min (descarga Maven + dependencias). Subsiguientes ~30s gracias a cache de capas.

### Ver logs en vivo

```powershell
docker compose logs -f
docker compose logs -f ms-buscador        # un solo servicio
```

### Estado

```powershell
docker compose ps
```

### Detener

```powershell
docker compose down                       # detiene y elimina contenedores
docker compose down -v --rmi local        # también borra imágenes y volúmenes
```

### Rebuild de un servicio

```powershell
docker compose build ms-buscador
docker compose up -d ms-buscador
```

## Endpoints disponibles

Tras `docker compose up`, espera ~60-90s a que todo se registre en Eureka y luego:

| URL | Descripción |
|---|---|
| http://localhost:8761 | Dashboard Eureka (debes ver los 3 servicios) |
| http://localhost:8080/api/buscador/productos | Listar productos vía Zuul |
| http://localhost:8080/api/operador/operaciones/entrada | Operación entrada (POST) |
| http://localhost:8081/h2-console | Consola H2 del buscador |
| http://localhost:8081/api/buscador/productos | Acceso directo al buscador (debug) |

## Prueba rápida E2E

```powershell
# 1. Ver Eureka registrado
curl http://localhost:8761

# 2. Listar productos
curl http://localhost:8080/api/buscador/productos

# 3. Hacer entrada de stock (operador → buscador vía Eureka)
curl -X POST http://localhost:8080/api/operador/operaciones/entrada `
  -H "Content-Type: application/json" `
  -d '{\"productoId\":1,\"cantidad\":10}'
```

## Troubleshooting

**"depends_on" no espera a que Eureka esté health:** los microservicios reintentan registro automáticamente con `restart: on-failure`. Si en los primeros 30s ves errores en buscador/operador, es normal — Spring Cloud reintenta hasta conectar.

**Puertos ocupados:** asegúrate de que 8761/8080/8081/8082 no estén en uso por los servicios locales (`start-all.ps1`). Para detenerlos cierra sus ventanas de PowerShell.

**Cambios en código:** después de modificar `.java` o `.yml`, reconstruye:
```powershell
docker compose up --build -d
```
