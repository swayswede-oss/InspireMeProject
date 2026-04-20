$ErrorActionPreference = 'Stop'

Set-Location $PSScriptRoot
Set-Location ..

$remoteName = 'origin'
$currentBranch = git branch --show-current

if (-not $currentBranch) {
  Write-Error 'Unable to determine the current git branch.'
}

$remoteUrl = git remote get-url $remoteName

if (-not $remoteUrl) {
  Write-Error "Remote '$remoteName' is not configured."
}

git fetch $remoteName --prune | Out-Null

$statusLine = git status --short --branch | Select-Object -First 1
$aheadBehind = git rev-list --left-right --count HEAD..."$remoteName/$currentBranch"
$counts = $aheadBehind -split '\s+'

if ($counts.Count -lt 2) {
  Write-Error 'Unable to determine ahead/behind counts.'
}

$ahead = [int]$counts[0]
$behind = [int]$counts[1]
$workingTreeClean = [string]::IsNullOrWhiteSpace((git status --porcelain))

Write-Host "Remote: $remoteUrl"
Write-Host "Branch: $currentBranch"
Write-Host "Status: $statusLine"
Write-Host "Ahead: $ahead"
Write-Host "Behind: $behind"
Write-Host "Working tree clean: $workingTreeClean"

if ($ahead -eq 0 -and $behind -eq 0 -and $workingTreeClean) {
  Write-Host 'Sync check: local repo matches the remote branch.' -ForegroundColor Green
  exit 0
}

Write-Host 'Sync check: local repo differs from the remote branch or has local changes.' -ForegroundColor Yellow
exit 1