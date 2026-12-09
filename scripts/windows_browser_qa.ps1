# Run from any PowerShell directory. Uses an isolated test profile.
param([string]$Python = 'py', [string]$Browser = '')
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
if (!$Browser) {
    $candidates = @(
        "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
        "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe"
        "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
        "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
        "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
    )
    $Browser = $candidates | Where-Object { Test-Path -LiteralPath $_ -PathType Leaf } | Select-Object -First 1
}
if (!$Browser -or !(Test-Path -LiteralPath $Browser -PathType Leaf)) {
    Write-Error 'NOT TESTED: Chrome or Edge executable not found. Pass -Browser with the full executable path.'
    exit 2
}
$pythonArgs = @()
if ($Python -eq 'py') { $pythonArgs += '-3' }
& $Python @pythonArgs -c "import playwright.sync_api"
if ($LASTEXITCODE -ne 0) {
    Write-Error 'NOT TESTED: Playwright unavailable. See docs/WINDOWS_ACCEPTANCE.md for isolated setup.'
    exit 2
}
& $Python @pythonArgs -B (Join-Path $root 'tests\browser_qa.py') $Browser
$code = $LASTEXITCODE
Write-Host "Browser test exit code: $code"
Write-Host "If successful, screenshots are in $root\test-results\browser"
exit $code
