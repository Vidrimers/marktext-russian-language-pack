[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
# MarkText Russian Language Pack - Install Script for Windows (PowerShell)
$ErrorActionPreference = "Stop"

function Ok($msg)  { Write-Host "[OK] $msg" -ForegroundColor Green }
function Err($msg) { Write-Host "[ОШИБКА] $msg" -ForegroundColor Red; exit 1 }

function Run-WithSpinner($job, $msg) {
    $frames = "/-\|"
    $i = 0
    while (-not $job.AsyncWaitHandle.WaitOne(100)) {
        Write-Host "`r[$($frames[$i % 4])] $msg" -NoNewline
        $i++
    }
    Write-Host "`r" -NoNewline
    Write-Host (" " * ($msg.Length + 5)) -NoNewline
    Write-Host "`r" -NoNewline
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  MarkText - Установка русского языка" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$resourcesPath = "$env:LOCALAPPDATA\Programs\MarkText\resources"
if (-not (Test-Path $resourcesPath)) { Err "Папка MarkText не найдена: $resourcesPath" }
Ok "Найден MarkText: $resourcesPath"

if (-not (Get-Command node -ErrorAction SilentlyContinue)) { Err "Node.js не найден. Установите с https://nodejs.org" }
Ok "Node.js $(node --version)"

$asarCheck = npx asar --version 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "[/] Устанавливаю @electron/asar..." -NoNewline
    npm install -g @electron/asar | Out-Null
    Write-Host "`r" -NoNewline
    Ok "asar установлен."
} else {
    Ok "asar уже установлен."
}

$asarFile   = "$resourcesPath\app.asar"
$backupFile = "$resourcesPath\app.asar.backup"

if (-not (Test-Path $asarFile)) { Err "Файл app.asar не найден: $asarFile" }

if (-not (Test-Path $backupFile)) {
    Copy-Item $asarFile $backupFile
    Ok "Резервная копия создана."
} else {
    Ok "Резервная копия уже существует, пропускаю."
}

$unpackDir = "$resourcesPath\app_unpacked"
if (Test-Path $unpackDir) { Remove-Item $unpackDir -Recurse -Force }

Write-Host "[-] Распаковываю app.asar..." -NoNewline
npx asar extract $asarFile $unpackDir | Out-Null
Write-Host "`r" -NoNewline
Ok "Распаковано."

$scriptDir     = Split-Path -Parent $MyInvocation.MyCommand.Path
$translatedDir = "$scriptDir\translated"
if (-not (Test-Path $translatedDir)) { Err "Папка translated\ не найдена рядом со скриптом." }

if (Test-Path "$translatedDir\main.js") {
    Copy-Item "$translatedDir\main.js" "$unpackDir\dist\electron\main.js" -Force
    Ok "main.js заменён."
}
if (Test-Path "$translatedDir\renderer.js") {
    Copy-Item "$translatedDir\renderer.js" "$unpackDir\dist\electron\renderer.js" -Force
    Ok "renderer.js заменён."
}

Write-Host "[-] Упаковываю app.asar..." -NoNewline
npx asar pack $unpackDir $asarFile | Out-Null
Write-Host "`r" -NoNewline
Ok "app.asar обновлён!"

Remove-Item $unpackDir -Recurse -Force
Ok "Временные файлы удалены."

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Готово! Запустите MarkText." -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
