# ==========================================================
# E2E Test - App Inventario Backend
# Requisitos: JDK 11 + Maven en PATH
# Uso: .\e2e-test.ps1
# ==========================================================

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$gateway = "http://localhost:8080"
$logs = Join-Path $root "logs"
New-Item -ItemType Directory -Force -Path $logs | Out-Null

function Wait-Url($url, $timeoutSec = 90) {
    $sw = [Diagnostics.Stopwatch]::StartNew()
    while ($sw.Elapsed.TotalSeconds -lt $timeoutSec) {
        try {
            $r = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 3
            if ($r.StatusCode -lt 500) { return $true }
        } catch { Start-Sleep -Seconds 2 }
    }
    return $false
}

function Start-Service($name, $dir, $healthUrl, $timeoutSec = 120) {
    Write-Host "==> Iniciando $name..." -ForegroundColor Cyan
    $log = Join-Path $logs "$name.log"
    $proc = Start-Process -FilePath "mvn" -ArgumentList "spring-boot:run", "-q" `
        -WorkingDirectory (Join-Path $root $dir) `
        -RedirectStandardOutput $log -RedirectStandardError "$log.err" `
        -PassThru -WindowStyle Hidden
    if (-not (Wait-Url $healthUrl $timeoutSec)) {
        Write-Host "ERROR: $name no respondió en $timeoutSec s. Ver $log" -ForegroundColor Red
        throw "Falló arranque de $name"
    }
    Write-Host "    $name OK (PID $($proc.Id))" -ForegroundColor Green
    return $proc
}

function Stop-All($procs) {
    Write-Host "`n==> Deteniendo servicios..." -ForegroundColor Yellow
    foreach ($p in $procs) {
        if ($p -and -not $p.HasExited) {
            try { Stop-Process -Id $p.Id -Force -ErrorAction SilentlyContinue } catch {}
        }
    }
    Get-Process java -ErrorAction SilentlyContinue | Where-Object {
        $_.MainWindowTitle -match "spring|inventario" -or $_.Path -match "maven"
    } | Stop-Process -Force -ErrorAction SilentlyContinue
}

function Assert($cond, $msg) {
    if ($cond) { Write-Host "  PASS  $msg" -ForegroundColor Green }
    else       { Write-Host "  FAIL  $msg" -ForegroundColor Red; $script:fails++ }
}

$procs = @()
$script:fails = 0

try {
    $procs += Start-Service "eureka"   "eureka-server" "http://localhost:8761"            120
    $procs += Start-Service "buscador" "ms-buscador"   "http://localhost:8081/api/buscador/productos" 120
    $procs += Start-Service "operador" "ms-operador"   "http://localhost:8082/api/operador/operaciones/entrada" 60
    $procs += Start-Service "zuul"     "zuul-gateway"  "http://localhost:8080"            120

    Write-Host "`n==> Esperando registro Eureka (30s)..." -ForegroundColor Cyan
    Start-Sleep -Seconds 30

    Write-Host "`n=========================================="
    Write-Host "  TESTS E2E (vía Zuul $gateway)"
    Write-Host "==========================================`n"

    # 1. Listar productos
    $r = Invoke-RestMethod "$gateway/api/buscador/productos"
    Assert ($r.Count -ge 10) "Listar productos devuelve >= 10 (got $($r.Count))"

    # 2. Buscar por categoria
    $r = Invoke-RestMethod "$gateway/api/buscador/productos?categoria=Herramientas"
    Assert ($r.Count -gt 0) "Filtro por categoria"

    # 3. Buscar por SKU
    $r = Invoke-RestMethod "$gateway/api/buscador/productos/sku/SKU-0001"
    Assert ($r.sku -eq "SKU-0001") "Obtener por SKU"
    $stockInicial = $r.stock
    $idProd = $r.id

    # 4. Crear producto
    $nuevo = @{ sku="SKU-9999"; nombre="Producto E2E"; categoria="Test"; precio=10.5; stock=100 } | ConvertTo-Json
    $r = Invoke-RestMethod "$gateway/api/buscador/productos" -Method POST -Body $nuevo -ContentType "application/json"
    Assert ($r.id -ne $null) "Crear producto"
    $nuevoId = $r.id

    # 5. Actualizar
    $upd = @{ sku="SKU-9999"; nombre="Producto E2E v2"; categoria="Test"; precio=12.0; stock=100 } | ConvertTo-Json
    $r = Invoke-RestMethod "$gateway/api/buscador/productos/$nuevoId" -Method PUT -Body $upd -ContentType "application/json"
    Assert ($r.nombre -eq "Producto E2E v2") "Actualizar producto"

    # 6. Operador: Entrada
    $body = @{ productoId=$idProd; cantidad=5; referencia="E2E-IN" } | ConvertTo-Json
    $r = Invoke-RestMethod "$gateway/api/operador/operaciones/entrada" -Method POST -Body $body -ContentType "application/json"
    Assert ($r.tipoOperacion -eq "ENTRADA") "Operación ENTRADA"
    Assert ($r.stockNuevo -eq ($stockInicial + 5)) "Stock incrementado correctamente"

    # 7. Operador: Salida
    $body = @{ productoId=$idProd; cantidad=2; referencia="E2E-OUT" } | ConvertTo-Json
    $r = Invoke-RestMethod "$gateway/api/operador/operaciones/salida" -Method POST -Body $body -ContentType "application/json"
    Assert ($r.tipoOperacion -eq "SALIDA") "Operación SALIDA"
    Assert ($r.stockNuevo -eq ($stockInicial + 3)) "Stock decrementado correctamente"

    # 8. Operador: Salida con stock insuficiente (debe fallar)
    $body = @{ productoId=$idProd; cantidad=999999 } | ConvertTo-Json
    try {
        Invoke-RestMethod "$gateway/api/operador/operaciones/salida" -Method POST -Body $body -ContentType "application/json"
        Assert $false "Salida con stock insuficiente debe fallar"
    } catch {
        Assert ($_.Exception.Response.StatusCode.value__ -eq 422) "Salida insuficiente devuelve 422"
    }

    # 9. Operador: Ajuste
    $body = @{ productoId=$idProd; stockReal=50; motivo="Inventario E2E" } | ConvertTo-Json
    $r = Invoke-RestMethod "$gateway/api/operador/operaciones/ajuste" -Method POST -Body $body -ContentType "application/json"
    Assert ($r.stockNuevo -eq 50) "Ajuste fija stock a 50"

    # 10. Operador valida producto inexistente (vía buscador)
    $body = @{ productoId=999999; cantidad=1 } | ConvertTo-Json
    try {
        Invoke-RestMethod "$gateway/api/operador/operaciones/entrada" -Method POST -Body $body -ContentType "application/json"
        Assert $false "Entrada con producto inexistente debe fallar"
    } catch {
        Assert ($_.Exception.Response.StatusCode.value__ -eq 404) "Producto inexistente devuelve 404"
    }

    # 11. Eliminar
    Invoke-RestMethod "$gateway/api/buscador/productos/$nuevoId" -Method DELETE
    try {
        Invoke-RestMethod "$gateway/api/buscador/productos/$nuevoId"
        Assert $false "Producto eliminado no debe existir"
    } catch {
        Assert ($_.Exception.Response.StatusCode.value__ -eq 404) "DELETE elimina correctamente"
    }

    Write-Host "`n=========================================="
    if ($script:fails -eq 0) {
        Write-Host "  TODOS LOS TESTS PASARON" -ForegroundColor Green
    } else {
        Write-Host "  FALLOS: $script:fails" -ForegroundColor Red
    }
    Write-Host "==========================================`n"

} finally {
    Stop-All $procs
}

exit $script:fails
