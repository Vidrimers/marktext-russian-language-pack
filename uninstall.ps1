# MarkText Russian Language Pack - Восстановление оригинала (Windows)
# Run as: pwsh -ExecutionPolicy Bypass -File uninstall.ps1

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

$resourcesPath = "$env:LOCALAPPDATA\Programs\MarkText\resources"
$asarFile = "$resourcesPath\app.asar"
$backupFile = "$resourcesPath\app.asar.backup"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  MarkText - Восстановление оригинала" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

if (-Not (Test-Path $backupFile)) {
    Write-Host "[ОШИБКА] Резервная копия не найдена: $backupFile" -ForegroundColor Red
    exit 1
}

Copy-Item $backupFile $asarFile -Force
Write-Host "[OK] Оригинальный app.asar восстановлен." -ForegroundColor Green
Write-Host "Запустите MarkText." -ForegroundColor Cyan
Write-Host ""
