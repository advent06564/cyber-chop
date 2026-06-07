#!/usr/bin/env bash
# =============================================================================
# CyberSkills Kali Linux — GitHub Pages Deployment Script (MANUAL USE)
# Pushes the web/ directory to a gh-pages branch for GitHub Pages hosting.
#
# ⚠️  NOTE: This script is superseded by .github/workflows/deploy.yml
# The CI workflow auto-deploys on push + auto-replaces YOUR_USERNAME/YOUR_REPO.
# Use this script only for local testing before pushing to main.
#
# Usage:
#   ./deploy.sh                          # Deploy with existing remote
#   ./deploy.sh git@github.com:user/repo.git  # Set remote + deploy
#
# Prerequisites:
#   - Git installed
#   - A GitHub repository created (can be empty)
#   - Push access to the repository
#
# What it does:
#   1. Initializes git if needed
#   2. Creates/updates orphan gh-pages branch
#   3. Copies web/ files to branch root
#   4. Ensures .nojekyll and 404.html are present
#   5. Commits and force-pushes to origin/gh-pages
#   6. Switches back to your working branch
# =============================================================================

set -e  # Exit on any error

# --- Colors ---
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# --- Configuration ---
DEPLOY_DIR="web"
SOURCE_BRANCH=""       # Will be detected automatically
TARGET_BRANCH="gh-pages"
COMMIT_MSG="Deploy to GitHub Pages — $(date '+%Y-%m-%d %H:%M')"

echo -e "${BLUE}╔══════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║  🔐 CyberSkills — GitHub Pages Deploy   ║${NC}"
echo -e "${BLUE}╚══════════════════════════════════════════╝${NC}"
echo ""

# --- Ensure we're in the repo root ---
if [ ! -d "$DEPLOY_DIR" ]; then
    echo -e "${RED}✗ Error: '$DEPLOY_DIR' directory not found.${NC}"
    echo "  Run this script from the course root directory (cybersecurity-kali-course/)."
    exit 1
fi

# --- Check for git ---
if ! command -v git &> /dev/null; then
    echo -e "${RED}✗ Git is not installed. Please install Git first:${NC}"
    echo "  https://git-scm.com/downloads"
    exit 1
fi

# --- Initialize git if needed ---
if [ ! -d ".git" ]; then
    echo -e "${YELLOW}⚠ No git repo found — initializing...${NC}"
    git init
    echo -e "${GREEN}✓ Git repository initialized.${NC}"
    echo ""
fi

# --- Save current branch ---
# Note: if no commits exist yet, we'll re-detect after the initial commit below
SOURCE_BRANCH=$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo "")

# --- Check for remote ---
REMOTE_URL=$(git remote get-url origin 2>/dev/null || echo "")

if [ -z "$REMOTE_URL" ]; then
    if [ -n "$1" ]; then
        REMOTE_URL="$1"
        echo -e "${YELLOW}⚠ Adding remote origin: ${REMOTE_URL}${NC}"
        git remote add origin "$REMOTE_URL"
        echo -e "${GREEN}✓ Remote added.${NC}"
    else
        echo -e "${RED}✗ No git remote 'origin' configured.${NC}"
        echo ""
        echo "  Provide your GitHub repo URL as an argument:"
        echo -e "    ${GREEN}./deploy.sh git@github.com:YOUR_USERNAME/YOUR_REPO.git${NC}"
        echo ""
        echo "  Or set it manually first:"
        echo "    git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO.git"
        exit 1
    fi
fi

echo ""
echo -e "${BLUE}──────────────────────────────────────────${NC}"
echo -e "  Source Branch : ${GREEN}${SOURCE_BRANCH}${NC}"
echo -e "  Target Branch : ${GREEN}${TARGET_BRANCH}${NC}"
echo -e "  Remote        : ${GREEN}${REMOTE_URL}${NC}"
echo -e "${BLUE}──────────────────────────────────────────${NC}"
echo ""

# --- Stash any uncommitted changes on source branch ---
STASHED=false
if ! git diff-index --quiet HEAD -- 2>/dev/null; then
    echo -e "${YELLOW}⚠ Uncommitted changes detected — stashing temporarily...${NC}"
    git stash push -m "gh-pages-deploy-auto-stash" 2>/dev/null || true
    STASHED=true
fi

# --- Ensure web/ files are tracked (at least temporarily) ---
# If source branch is new, add and commit files first
if ! git rev-parse HEAD >/dev/null 2>&1; then
    echo -e "${YELLOW}⚠ No commits yet — creating initial commit...${NC}"
    git add -A
    git commit -m "Initial commit — CyberSkills Kali Linux course"
    SOURCE_BRANCH=$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo "main")
    echo -e "${GREEN}✓ Initial commit created on ${SOURCE_BRANCH}.${NC}"
fi

# If SOURCE_BRANCH is still empty (unlikely), set a default
if [ -z "$SOURCE_BRANCH" ]; then
    SOURCE_BRANCH="main"
fi

# --- Create/update the gh-pages branch ---
echo -e "${YELLOW}→ Preparing gh-pages branch...${NC}"

# Delete local gh-pages if it exists (we'll recreate cleanly)
git branch -D "$TARGET_BRANCH" 2>/dev/null || true

# Create a fresh orphan branch
git checkout --orphan "$TARGET_BRANCH"

# Clear everything except .git
git rm -rf . 2>/dev/null || true

# --- Copy web/ contents to root ---
echo -e "${YELLOW}→ Copying ${DEPLOY_DIR}/ contents to branch root...${NC}"
git checkout "$SOURCE_BRANCH" -- "$DEPLOY_DIR" 2>/dev/null || true

# Move files from web/ to root
if [ -d "$DEPLOY_DIR" ]; then
    # Copy regular files
    shopt -s nullglob 2>/dev/null || true
    cp -r "$DEPLOY_DIR"/* . 2>/dev/null || true
    # Copy dotfiles (.nojekyll, etc.)
    for dotfile in "$DEPLOY_DIR"/.[!.]*; do
        [ -e "$dotfile" ] && cp -r "$dotfile" . 2>/dev/null || true
    done
    shopt -u nullglob 2>/dev/null || true
    rm -rf "$DEPLOY_DIR"
fi

# --- Ensure .nojekyll exists ---
touch .nojekyll
echo -e "${GREEN}✓ .nojekyll present (Jekyll processing disabled).${NC}"

# --- Ensure 404.html exists ---
if [ ! -f "404.html" ]; then
    echo -e "${RED}✗ Warning: 404.html not found in web/ directory.${NC}"
    echo "  GitHub Pages will use its default 404 page."
else
    echo -e "${GREEN}✓ 404.html present.${NC}"
fi

# --- Stage everything ---
git add -A

# --- Check if there are changes to commit ---
if git diff-index --quiet HEAD -- 2>/dev/null && git diff --cached --quiet 2>/dev/null; then
    echo -e "${YELLOW}⚠ No changes to deploy — gh-pages is already up to date.${NC}"
else
    git commit -m "$COMMIT_MSG"
    echo -e "${GREEN}✓ Changes committed.${NC}"
fi

# --- Push to GitHub ---
echo ""
echo -e "${YELLOW}→ Force-pushing to origin/${TARGET_BRANCH}...${NC}"
git push -f origin "$TARGET_BRANCH"

echo ""
echo -e "${GREEN}╔══════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║  ✅ Deployed successfully!              ║${NC}"
echo -e "${GREEN}╚══════════════════════════════════════════╝${NC}"
echo ""

# Extract the GitHub Pages URL from the remote
if [[ "$REMOTE_URL" =~ github\.com[:/]([^/]+)/([^/]+?)(\.git)?$ ]]; then
    GH_USER="${BASH_REMATCH[1]}"
    GH_REPO="${BASH_REMATCH[2]}"
    PAGES_URL="https://${GH_USER}.github.io/${GH_REPO}"
    echo -e "  🌐 Your site will be live at:"
    echo -e "     ${BLUE}${PAGES_URL}${NC}"
    echo ""
    echo "  Note: It may take 1-2 minutes for GitHub Pages to update."
    echo ""
    echo "  Verify deployment:"
    echo "     Settings → Pages → https://github.com/${GH_USER}/${GH_REPO}/settings/pages"
fi

# --- Switch back to source branch ---
echo -e "${YELLOW}→ Switching back to ${SOURCE_BRANCH}...${NC}"
git checkout "$SOURCE_BRANCH"

# Restore stashed changes
if $STASHED; then
    echo -e "${YELLOW}→ Restoring stashed changes...${NC}"
    git stash pop 2>/dev/null || true
fi

echo ""
echo -e "${GREEN}✓ Done. Back on ${SOURCE_BRANCH} branch.${NC}"
