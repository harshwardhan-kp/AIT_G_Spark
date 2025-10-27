#!/bin/bash

# AI Oilseed Yield Advisory Platform - Deployment Preparation Script
# This script prepares your project for Vercel deployment

echo "🌾 AI Oilseed Yield Advisory Platform"
echo "======================================"
echo "📦 Deployment Preparation Tool"
echo ""

# Color codes for better output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Step 1: Check if Git is initialized
echo "🔍 Step 1: Checking Git repository..."
if [ ! -d ".git" ]; then
    echo -e "${YELLOW}⚠️  Git not initialized. Initializing now...${NC}"
    git init
    echo -e "${GREEN}✓ Git initialized${NC}"
else
    echo -e "${GREEN}✓ Git repository found${NC}"
fi
echo ""

# Step 2: Clean build
echo "🧹 Step 2: Cleaning previous builds..."
rm -rf .next
rm -rf out
echo -e "${GREEN}✓ Clean complete${NC}"
echo ""

# Step 3: Install dependencies
echo "📦 Step 3: Checking dependencies..."
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
else
    echo -e "${GREEN}✓ Dependencies already installed${NC}"
fi
echo ""

# Step 4: Run tests
echo "🧪 Step 4: Running build test..."
if npm run build; then
    echo -e "${GREEN}✓ Build successful!${NC}"
else
    echo -e "${RED}✗ Build failed. Please fix errors before deploying.${NC}"
    exit 1
fi
echo ""

# Step 5: Check for environment variables
echo "🔑 Step 5: Checking environment configuration..."
if [ -f ".env.local" ]; then
    echo -e "${GREEN}✓ .env.local found${NC}"
    echo -e "${YELLOW}⚠️  Remember to add these variables in Vercel Dashboard:${NC}"
    echo "   - NEXT_PUBLIC_GEMINI_API_KEY"
elif [ -f ".env.example" ]; then
    echo -e "${YELLOW}⚠️  .env.local not found${NC}"
    echo "   The app will work with mock data without API keys"
    echo "   To add API keys later, set them in Vercel Dashboard"
else
    echo -e "${YELLOW}⚠️  No environment files found${NC}"
    echo "   App will run with mock data"
fi
echo ""

# Step 6: Check .gitignore
echo "📝 Step 6: Verifying .gitignore..."
if [ -f ".gitignore" ]; then
    if grep -q "node_modules" .gitignore && grep -q ".env" .gitignore && grep -q ".next" .gitignore; then
        echo -e "${GREEN}✓ .gitignore properly configured${NC}"
    else
        echo -e "${YELLOW}⚠️  .gitignore might be incomplete${NC}"
    fi
else
    echo -e "${RED}✗ .gitignore not found${NC}"
fi
echo ""

# Step 7: Git status
echo "📊 Step 7: Current Git status..."
if [ -d ".git" ]; then
    git status --short

    # Check if there are uncommitted changes
    if [[ -n $(git status --porcelain) ]]; then
        echo ""
        echo -e "${YELLOW}⚠️  You have uncommitted changes${NC}"
        read -p "Do you want to commit all changes now? (y/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            git add .
            read -p "Enter commit message: " commit_message
            git commit -m "${commit_message:-Update for deployment}"
            echo -e "${GREEN}✓ Changes committed${NC}"
        fi
    else
        echo -e "${GREEN}✓ Working tree clean${NC}"
    fi
else
    echo -e "${YELLOW}⚠️  Not a git repository${NC}"
fi
echo ""

# Step 8: Check for remote
echo "🌐 Step 8: Checking Git remote..."
if [ -d ".git" ]; then
    if git remote -v | grep -q "origin"; then
        echo -e "${GREEN}✓ Git remote 'origin' configured${NC}"
        git remote -v
    else
        echo -e "${YELLOW}⚠️  No remote repository configured${NC}"
        echo ""
        echo "To add a remote repository:"
        echo "  1. Create a new repository on GitHub"
        echo "  2. Run: git remote add origin https://github.com/USERNAME/REPO.git"
        echo "  3. Run: git push -u origin main"
    fi
else
    echo -e "${YELLOW}⚠️  Not a git repository${NC}"
fi
echo ""

# Step 9: Deployment checklist
echo "======================================"
echo "📋 Deployment Checklist"
echo "======================================"
echo ""
echo "Before deploying to Vercel, ensure:"
echo ""
echo "1. ✓ Build completes successfully (tested above)"
echo "2. [ ] GitHub repository created and pushed"
echo "3. [ ] Vercel account created (https://vercel.com)"
echo "4. [ ] Environment variables ready (optional)"
echo ""
echo "======================================"
echo "🚀 Next Steps"
echo "======================================"
echo ""
echo "Option A: Deploy via Vercel Dashboard (Recommended)"
echo "  1. Go to https://vercel.com"
echo "  2. Click 'Add New Project'"
echo "  3. Import your GitHub repository"
echo "  4. Click 'Deploy'"
echo ""
echo "Option B: Deploy via Vercel CLI"
echo "  1. Install: npm install -g vercel"
echo "  2. Login: vercel login"
echo "  3. Deploy: vercel --prod"
echo ""
echo "======================================"
echo ""
echo -e "${GREEN}✅ Your project is ready for deployment!${NC}"
echo ""
echo "📖 For detailed instructions, see: VERCEL_DEPLOYMENT.md"
echo ""

# Final recommendation
if [ ! -d ".git" ]; then
    echo -e "${YELLOW}⚠️  IMPORTANT: Initialize Git and push to GitHub first!${NC}"
elif ! git remote -v | grep -q "origin"; then
    echo -e "${YELLOW}⚠️  IMPORTANT: Add GitHub remote and push your code!${NC}"
    echo ""
    echo "Quick setup:"
    echo "  git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git"
    echo "  git branch -M main"
    echo "  git push -u origin main"
else
    echo -e "${GREEN}✨ All checks passed! Ready to import to Vercel.${NC}"
fi

echo ""
echo "======================================"
