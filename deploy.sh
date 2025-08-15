#!/bin/bash

echo "🚀 Goal Tracker Deployment Script"
echo "=================================="

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📁 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit for Vercel deployment"
    echo "✅ Git repository initialized"
else
    echo "📁 Git repository already exists"
fi

# Check if remote origin exists
if ! git remote get-url origin > /dev/null 2>&1; then
    echo "🔗 Please add your GitHub repository as remote origin:"
    echo "   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git"
    echo "   git push -u origin main"
else
    echo "🔗 Remote origin already configured"
    echo "📤 Pushing latest changes..."
    git add .
    git commit -m "Update for Vercel deployment"
    git push
fi

echo ""
echo "🎯 Next Steps:"
echo "1. Go to https://vercel.com and sign in"
echo "2. Click 'New Project'"
echo "3. Import your GitHub repository"
echo "4. Configure:"
echo "   - Framework Preset: Vite"
echo "   - Build Command: npm run build"
echo "   - Output Directory: dist"
echo "5. Click 'Deploy'"
echo ""
echo "📚 For detailed instructions, see DEPLOYMENT.md"
echo ""
echo "🌐 After deployment, update src/config.js with your backend URLs"
echo ""
echo "�� Happy deploying!"
