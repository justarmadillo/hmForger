$ErrorActionPreference = 'Stop'
$name = 'com.forger.database'
$directory = Join-Path $env:LOCALAPPDATA 'Forger\FolderHelper'
$exe = Join-Path $directory 'DatabaseFolder.exe'
$manifest = Join-Path $directory "$name.json"
$compiler = Join-Path $env:WINDIR 'Microsoft.NET\Framework\v4.0.30319\csc.exe'
New-Item -ItemType Directory -Force -Path $directory | Out-Null
& $compiler /nologo /target:exe /reference:System.Web.Extensions.dll "/out:$exe" (Join-Path $PSScriptRoot 'DatabaseFolder.cs')
if ($LASTEXITCODE -ne 0) { throw 'Could not compile the Forger folder helper.' }
$config = @{
    name = $name
    description = 'Open the Forger database folder in Explorer'
    path = $exe
    type = 'stdio'
    allowed_origins = @('chrome-extension://almiakmbepejhcjnfhhjkcfabeepefno/')
}
[IO.File]::WriteAllText($manifest, ($config | ConvertTo-Json))
foreach ($browser in 'Google\Chrome', 'Microsoft\Edge', 'BraveSoftware\Brave-Browser') {
    $key = "HKCU:\Software\$browser\NativeMessagingHosts\$name"
    New-Item -Path $key -Force | Out-Null
    Set-Item -LiteralPath $key -Value $manifest
}
Write-Output "Installed Forger folder helper for the current user in $directory"
