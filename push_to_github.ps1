# push_to_github.ps1
# Usage: run this script from the project root in PowerShell
# It will add/update the origin remote and push the current code to GitHub main branch.

param(
    [string]$RemoteUrl = 'https://github.com/JOWINJNALPAT/employee.git'
)

function AbortIf([string]$msg) {
    Write-Host "ERROR: $msg" -ForegroundColor Red
    exit 1
}

# Check git installed
$git = Get-Command git -ErrorAction SilentlyContinue
if (-not $git) {
    AbortIf "Git is not installed or not in PATH. Install Git for Windows: https://git-scm.com/download/win"
}

# Ensure we're in a git repo
$inRepo = (git rev-parse --is-inside-work-tree 2>$null) -eq 'true'
if (-not $inRepo) {
    Write-Host "No git repository detected. Initializing..."
    & git init
    if ($LASTEXITCODE -ne 0) { AbortIf "git init failed" }
}

# Ensure there is at least one commit
$hasCommit = (git rev-parse --verify HEAD 2>$null) -ne $null
if (-not $hasCommit) {
    Write-Host "Creating initial commit..."
    & git add .
    if ($LASTEXITCODE -ne 0) { AbortIf "git add failed" }
    & git commit -m "Initial commit"
    if ($LASTEXITCODE -ne 0) { AbortIf "git commit failed. Ensure your Git name/email are configured." }
}

# Add or update remote
$existing = git remote get-url origin 2>$null
if ($LASTEXITCODE -eq 0) {
    if ($existing -ne $RemoteUrl) {
        Write-Host "Updating existing 'origin' remote to $RemoteUrl"
        & git remote set-url origin $RemoteUrl
        if ($LASTEXITCODE -ne 0) { AbortIf "Failed to set remote URL" }
    } else {
        Write-Host "Remote 'origin' already set to $RemoteUrl"
    }
} else {
    Write-Host "Adding remote 'origin' -> $RemoteUrl"
    & git remote add origin $RemoteUrl
    if ($LASTEXITCODE -ne 0) { AbortIf "Failed to add remote" }
}

# Ensure branch name main
Write-Host "Setting branch to 'main'"
& git branch -M main
if ($LASTEXITCODE -ne 0) { AbortIf "Failed to rename current branch to main" }

# Push
Write-Host "Pushing to origin main (this may prompt for credentials)..."
& git push -u origin main
if ($LASTEXITCODE -ne 0) {
    AbortIf "git push failed. If you're using HTTPS and have 2FA enabled, use a Personal Access Token as password or configure SSH."
}

Write-Host "Push complete." -ForegroundColor Green
