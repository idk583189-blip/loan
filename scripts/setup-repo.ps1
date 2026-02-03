<#
Usage examples:
# Run git init, commit, and push to remote, and run backend seed/migrations:
# .\scripts\setup-repo.ps1 -RemoteUrl "git@github.com:you/repo.git" -Name "Your Name" -Email "you@example.com" -RunSeed

# Only initialize git and commit locally:
# .\scripts\setup-repo.ps1

Parameters:
-RemoteUrl (optional) : Add remote and push to it
-Name (optional)      : Git user.name to set (if empty will prompt)
-Email (optional)     : Git user.email to set (if empty will prompt)
-RunSeed (switch)     : Run backend installation, migrate, and seed
#>

param(
  [string]$RemoteUrl = "",
  [string]$Name = "",
  [string]$Email = "",
  [switch]$RunSeed
)

function Require-Command($name, $installUrl) {
  if (-not (Get-Command $name -ErrorAction SilentlyContinue)) {
    Write-Error "$name is not installed. Please install it from: $installUrl"
    exit 1
  }
}

# Ensure Git is available
Require-Command git "https://git-scm.com/downloads"

# If running seed, ensure Node/npm are available
if ($RunSeed) {
  Require-Command node "https://nodejs.org/"
  Require-Command npm "https://nodejs.org/"
  Require-Command npx "https://nodejs.org/"
}

# Prompt for name/email if not provided
if (-not $Name) { $Name = Read-Host "Git user.name (press Enter to skip)" }
if (-not $Email) { $Email = Read-Host "Git user.email (press Enter to skip)" }

Write-Host "Starting repository setup..." -ForegroundColor Green

# Initialize git repository if needed
if (-not (Test-Path -Path .git)) {
  git init
  git checkout -b main
  Write-Host "Initialized new git repo and created branch 'main'."
} else {
  Write-Host ".git already exists; skipping git init." -ForegroundColor Yellow
}

if ($Name) { git config user.name "$Name"; Write-Host "Set git user.name to $Name" }
if ($Email) { git config user.email "$Email"; Write-Host "Set git user.email to $Email" }

# Stage & commit
git add .
try {
  git commit -m "Initial scaffold: frontend, backend, infra, prisma, seed"
  Write-Host "Committed changes." -ForegroundColor Green
} catch {
  Write-Host "No changes to commit or commit failed. Continuing..." -ForegroundColor Yellow
}

# Add remote and push if provided
if ($RemoteUrl) {
  try {
    git remote add origin $RemoteUrl
  } catch {
    Write-Host "Remote 'origin' may already exist; setting URL instead." -ForegroundColor Yellow
    git remote set-url origin $RemoteUrl
  }
  Write-Host "Pushing to remote origin main..."
  git push -u origin main
}

# Optionally run backend seed/migrations
if ($RunSeed) {
  if (-not (Test-Path -Path "backend")) {
    Write-Error "backend folder not found; aborting seed step."
    exit 1
  }

  Push-Location backend
  try {
    Write-Host "Installing backend dependencies..."
    npm ci
    Write-Host "Generating Prisma client and running migrations..."
    npx prisma generate
    npx prisma migrate dev --name init
    Write-Host "Running seed script..."
    node prisma/seed.js
    Write-Host "Backend seed complete." -ForegroundColor Green
  } catch {
    Write-Error "Backend seed/migration step failed: $_"
  } finally {
    Pop-Location
  }
}

Write-Host "Setup script finished. Follow README.md for remaining local dev steps (docker-compose, starting backend/frontend)." -ForegroundColor Cyan
