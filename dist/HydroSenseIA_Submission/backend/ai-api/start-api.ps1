$ErrorActionPreference = "Stop"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ScriptDir

$VenvPython = Join-Path $ScriptDir ".venv\Scripts\python.exe"
$VenvPip = Join-Path $ScriptDir ".venv\Scripts\pip.exe"

if (-not (Test-Path $VenvPython)) {
    Write-Host "Creating Python virtual environment for HydroSense IA API..."
    python -m venv .venv
}

Write-Host "Installing API dependencies..."
& $VenvPip install -r requirements.txt

Write-Host "Starting HydroSense IA AI API at http://localhost:8000"
& $VenvPython main.py
