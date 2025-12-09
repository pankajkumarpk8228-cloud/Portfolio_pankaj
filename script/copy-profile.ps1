param(
  [string]$Source = "C:\\Users\\Hp\\OneDrive\\Desktop\\profile.jpg",
  [string]$Dest = "client\\public\\profile.jpg"
)

# Resolve full paths relative to repo root (run from repo root)
$SourcePath = Resolve-Path -LiteralPath $Source -ErrorAction SilentlyContinue
if (-not $SourcePath) {
  Write-Error "Source file '$Source' not found. Provide a valid path or copy the file manually."
  exit 1
}

$DestFull = Resolve-Path -LiteralPath $Dest -ErrorAction SilentlyContinue
if (-not $DestFull) {
  $destDir = Split-Path -Path $Dest -Parent
  if (-not (Test-Path $destDir)) {
    New-Item -ItemType Directory -Path $destDir -Force | Out-Null
  }
  Copy-Item -LiteralPath $SourcePath -Destination $Dest -Force
} else {
  Copy-Item -LiteralPath $SourcePath -Destination $DestFull -Force
}

Write-Output "Copied '$Source' -> '$Dest'"
