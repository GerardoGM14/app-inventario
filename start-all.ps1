# Arranca los 4 servicios del backend en ventanas separadas de PowerShell.
# Cada servicio queda en su propia ventana para ver sus logs por separado.
# Orden: Eureka -> (espera) -> Buscador, Operador, Zuul.

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$javaHome = Join-Path $root '.tools\jdk-17.0.13+11'
$javaExe = Join-Path $javaHome 'bin\java.exe'
$backend = Join-Path $root 'backend'

if (-not (Test-Path $javaExe)) {
    Write-Host "ERROR: no se encuentra java en $javaExe" -ForegroundColor Red
    exit 1
}

function Start-Service-Window {
    param([string]$Titulo, [string]$Jar, [string]$Color)

    if (-not (Test-Path $Jar)) {
        Write-Host "ERROR: no se encuentra $Jar" -ForegroundColor Red
        Write-Host "  Compila primero: cd backend\<servicio>; mvn -DskipTests package" -ForegroundColor Yellow
        return
    }

    $cmd = "`$Host.UI.RawUI.WindowTitle='$Titulo'; Write-Host '=== $Titulo ===' -ForegroundColor $Color; & '$javaExe' -jar '$Jar'"
    Start-Process powershell -ArgumentList '-NoExit','-Command',$cmd
}

Write-Host ""
Write-Host "Arrancando Eureka Server..." -ForegroundColor Cyan
Start-Service-Window -Titulo 'Eureka Server (8761)' -Jar "$backend\eureka-server\target\eureka-server-1.0.0.jar" -Color 'Cyan'

Write-Host "Esperando 25s para que Eureka este listo..." -ForegroundColor Yellow
Start-Sleep -Seconds 25

Write-Host "Arrancando ms-buscador..." -ForegroundColor Green
Start-Service-Window -Titulo 'ms-buscador (8081)' -Jar "$backend\ms-buscador\target\ms-buscador-1.0.0.jar" -Color 'Green'

Start-Sleep -Seconds 5
Write-Host "Arrancando ms-operador..." -ForegroundColor Green
Start-Service-Window -Titulo 'ms-operador (8082)' -Jar "$backend\ms-operador\target\ms-operador-1.0.0.jar" -Color 'Green'

Start-Sleep -Seconds 5
Write-Host "Arrancando Zuul Gateway..." -ForegroundColor Magenta
Start-Service-Window -Titulo 'Zuul Gateway (8080)' -Jar "$backend\zuul-gateway\target\zuul-gateway-1.0.0.jar" -Color 'Magenta'

Write-Host ""
Write-Host "==========================================" -ForegroundColor White
Write-Host "  Servicios iniciados" -ForegroundColor White
Write-Host "==========================================" -ForegroundColor White
Write-Host "  Eureka     -> http://localhost:8761"
Write-Host "  Zuul (API) -> http://localhost:8080"
Write-Host "  Buscador   -> http://localhost:8081"
Write-Host "  Operador   -> http://localhost:8082"
Write-Host "  H2 Console -> http://localhost:8081/h2-console"
Write-Host ""
Write-Host "Espera ~30s para que todos se registren en Eureka." -ForegroundColor Yellow
Write-Host "Cierra las ventanas de cada servicio para detenerlos." -ForegroundColor Yellow
