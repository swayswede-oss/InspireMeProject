$ErrorActionPreference = 'Stop'

$javaHome = 'C:\Program Files\Eclipse Adoptium\jdk-17.0.18.8-hotspot'
$mavenHome = 'C:\Tools\apache-maven-3.9.9'

if (!(Test-Path $javaHome)) {
  Write-Error "JAVA_HOME not found at $javaHome"
}

if (!(Test-Path $mavenHome)) {
  Write-Error "Maven not found at $mavenHome"
}

$pg = Test-NetConnection -ComputerName 'localhost' -Port 5432 -WarningAction SilentlyContinue
if (-not $pg.TcpTestSucceeded) {
  Write-Host 'PostgreSQL is not reachable on localhost:5432.' -ForegroundColor Yellow
  Write-Host 'Start PostgreSQL (db: inspireme_db, user: postgres, pass: postgres), then run this script again.' -ForegroundColor Yellow
  exit 1
}

$env:JAVA_HOME = $javaHome
$env:M2_HOME = $mavenHome
$env:Path = "$javaHome\bin;$mavenHome\bin;$env:Path"

Set-Location $PSScriptRoot
Set-Location ../backend
mvn spring-boot:run
