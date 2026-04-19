$ErrorActionPreference = "Stop"

$root = Resolve-Path "$PSScriptRoot\.."
$dist = Join-Path $root "dist"
$staging = Join-Path $dist "HydroSenseIA_Submission"
$zip = Join-Path $dist "HydroSenseIA_technical_submission.zip"

if (Test-Path $staging) {
  Remove-Item $staging -Recurse -Force
}

if (Test-Path $zip) {
  Remove-Item $zip -Force
}

New-Item -ItemType Directory -Force $staging | Out-Null

$include = @(
  "App.tsx",
  "app.json",
  "babel.config.js",
  "package.json",
  "package-lock.json",
  "tsconfig.json",
  "src",
  "assets",
  "ai",
  "backend",
  "docs"
)

foreach ($item in $include) {
  $source = Join-Path $root $item
  if (Test-Path $source) {
    Copy-Item $source -Destination $staging -Recurse -Force
  }
}

Compress-Archive -Path (Join-Path $staging "*") -DestinationPath $zip -Force
Write-Host "Created submission zip:"
Write-Host $zip
