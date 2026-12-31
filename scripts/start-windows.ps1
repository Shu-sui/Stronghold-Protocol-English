<#
  Stronghold Protocol: Alliance · Windows start script (PowerShell version). Docs: docs\DEPLOY.md
  To run: right-click → "Run with PowerShell", or
        powershell -ExecutionPolicy Bypass -File scripts\start-windows.ps1 [-Port 3001] [other launch.mjs options]
  Checks Node.js (can install it with winget) → npm ci on first run → tools\setup.mjs → starts the server and opens the browser.
#>
# PositionalBinding off: a bare launch.mjs option (.\start-windows.ps1 --no-local) must land in $Rest, not in [int]$Port.
[CmdletBinding(PositionalBinding = $false)]
param(
  [int]$Port = 0,
  [Parameter(ValueFromRemainingArguments = $true)][string[]]$Rest = @()
)
$ErrorActionPreference = 'Continue'   # native tools report through $LASTEXITCODE
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch { }
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root
$Host.UI.RawUI.WindowTitle = 'Stronghold Protocol: Alliance'

function Pause-Exit([int]$code) {
  Write-Host ''
  Read-Host 'Press Enter to close' | Out-Null
  exit $code
}

function Test-Node {
  $cmd = Get-Command node -ErrorAction SilentlyContinue
  if (-not $cmd) { return $null }
  $v = (& node -v) -replace '^v', ''
  return [pscustomobject]@{ Path = $cmd.Source; Version = $v; Major = [int]($v.Split('.')[0]) }
}

$node = Test-Node
if (-not $node) {
  Write-Host 'Node.js not found. Version 22 or later is required (22 / 24 LTS).' -ForegroundColor Yellow
  $winget = Get-Command winget -ErrorAction SilentlyContinue
  if ($winget) {
    Write-Host 'You can install it with winget, which comes with Windows:  winget install OpenJS.NodeJS.LTS'
    $ans = Read-Host 'Install now? [Y/n]'
    if ($ans -eq '' -or $ans -match '^(y|yes|是)$') {
      & winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements
      $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')
      $node = Test-Node
    }
  } else {
    Write-Host 'Download the installer: https://nodejs.org/en/download'
  }
  if (-not $node) {
    Write-Host 'After installing, run this script again in a new window so it sees the new PATH.'
    Pause-Exit 1
  }
}
if ($node.Major -lt 22) {
  Write-Host "Node.js $($node.Version) is too old; version 22 or later is required: winget upgrade OpenJS.NodeJS.LTS  or  https://nodejs.org/en/download" -ForegroundColor Red
  Pause-Exit 1
}

if (-not (Test-Path (Join-Path $Root 'node_modules\ws\package.json'))) {
  Write-Host '[First run] Installing dependencies with npm ci ...' -ForegroundColor Cyan
  & npm.cmd ci --no-audit --no-fund
  if ($LASTEXITCODE -ne 0) {
    & npm.cmd install --no-audit --no-fund
    if ($LASTEXITCODE -ne 0) { Write-Host 'npm could not install the dependencies (network?).' -ForegroundColor Red; Pause-Exit 1 }
  }
}

$launchArgs = @('scripts\launch.mjs')
if ($Port -gt 0) { $launchArgs += @('--port', "$Port") }
if ($Rest) { $launchArgs += $Rest }
& node @launchArgs
if ($LASTEXITCODE -ne 0) {
  Write-Host "`nStart failed - see the messages above. Diagnose with: node tools\doctor.mjs" -ForegroundColor Red
  Pause-Exit $LASTEXITCODE
}
