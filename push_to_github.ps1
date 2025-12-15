# Deploy to GitHub Script
# This script automates the process of initializing git, committing changes, and pushing to GitHub.

$ErrorActionPreference = "Stop"

Write-Host "🚀 Starting Git Upload Process..." -ForegroundColor Cyan

# 1. Check if Git is installed
try {
    $gitVersion = git --version
    Write-Host "Found $gitVersion" -ForegroundColor Gray
} catch {
    Write-Host "❌ Git is not installed or not in your PATH." -ForegroundColor Red
    Write-Host "Please install Git from https://git-scm.com/downloads and try again."
    pause
    exit 1
}

# 2. Initialize Git Repository
if (-not (Test-Path ".git")) {
    Write-Host "Initializing new Git repository..." -ForegroundColor Yellow
    git init
} else {
    Write-Host "Git repository already exists." -ForegroundColor Gray
}

# 3. Add all files
Write-Host "Adding files..." -ForegroundColor Yellow
git add .

# 4. Commit changes
$commitMsg = "Deployment update " + (Get-Date -Format "yyyy-MM-dd HH:mm")
try {
    # Check if there are changes to commit
    $status = git status --porcelain
    if ($status) {
        git commit -m "$commitMsg"
        Write-Host "Changes committed." -ForegroundColor Green
    } else {
        Write-Host "No new changes to commit." -ForegroundColor Gray
    }
} catch {
    Write-Host "Error during commit (you may need to configure git user.email and user.name)." -ForegroundColor Red
    Write-Host "Run: git config --global user.email 'you@example.com'"
    Write-Host "Run: git config --global user.name 'Your Name'"
    exit 1
}

# 5. Handle Remote Origin
$remotes = git remote -v
if (-not $remotes) {
    Write-Host "⚠️  No remote GitHub repository linked yet." -ForegroundColor Yellow
    Write-Host "1. Go to https://github.com/new"
    Write-Host "2. Create a new repository (don't add README/gitignore)"
    $repoUrl = Read-Host "3. Paste the repository URL here (e.g., https://github.com/user/repo.git)"

    if ([string]::IsNullOrWhiteSpace($repoUrl)) {
        Write-Host "❌ No URL provided. Exiting." -ForegroundColor Red
        exit 1
    }

    git remote add origin $repoUrl
    Write-Host "Remote 'origin' added." -ForegroundColor Green
} else {
    Write-Host "Remote repository found." -ForegroundColor Gray
}

# 6. Push to GitHub
Write-Host "Pushing code to GitHub..." -ForegroundColor Cyan
try {
    git branch -M main
    git push -u origin main
    Write-Host "✅ Upload Successful!" -ForegroundColor Green
    Write-Host "---------------------------------------------------"
    Write-Host "Next Steps (from DEPLOYMENT.md):"
    Write-Host "1. Go to Render.com -> New Web Service -> Connect this repo."
    Write-Host "2. Go to Vercel.com -> New Project -> Connect this repo."
    Write-Host "---------------------------------------------------"
} catch {
    Write-Host "❌ Failed to push." -ForegroundColor Red
    Write-Host "Common reasons:"
    Write-Host "- You don't have permission to the repo."
    Write-Host "- You need to sign in (a browser window might have opened)."
    Write-Host "- The remote repo already has history (try 'git pull origin main --rebase' manually)."
}

pause
