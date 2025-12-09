#!/bin/bash

# Digital Wardrobe - Quick Setup Script
# This script helps you set up Firebase and push to GitHub

set -e

echo "🎨 Digital Wardrobe - Quick Setup"
echo "=================================="
echo ""

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "⚠️  .env.local not found!"
    echo "📝 Creating .env.local from template..."
    cp .env.local.example .env.local
    echo ""
    echo "✅ Created .env.local"
    echo "⚠️  IMPORTANT: Edit .env.local and add your Firebase configuration!"
    echo "   Get your config from: https://console.firebase.google.com/"
    echo ""
    read -p "Press Enter after you've updated .env.local..."
fi

# Check if firebase is initialized
if [ ! -f .firebaserc ]; then
    echo ""
    echo "🔥 Firebase not initialized"
    echo "Let's set it up now..."
    echo ""
    
    read -p "Have you created a Firebase project? (y/n): " has_project
    
    if [ "$has_project" != "y" ]; then
        echo ""
        echo "Please create a Firebase project first:"
        echo "1. Go to https://console.firebase.google.com/"
        echo "2. Click 'Add project'"
        echo "3. Follow the setup wizard"
        echo "4. Enable Authentication, Firestore, and Storage"
        echo ""
        echo "Run this script again after creating your project."
        exit 0
    fi
    
    echo ""
    echo "Running: firebase login"
    npx firebase login
    
    echo ""
    echo "Running: firebase init hosting"
    npx firebase init hosting
else
    echo "✅ Firebase already initialized"
fi

# Check git remote
echo ""
echo "🔍 Checking Git configuration..."
REMOTE_URL=$(git remote get-url origin 2>/dev/null || echo "")

if [ -z "$REMOTE_URL" ]; then
    echo "❌ No git remote found!"
    echo "Setting up remote..."
    git remote add origin https://github.com/shubh1996/digital-wardrobe.git
else
    echo "✅ Git remote configured: $REMOTE_URL"
fi

# Check if we can push
echo ""
echo "🚀 Ready to push to GitHub?"
echo ""
echo "If you haven't set up GitHub authentication, you'll need to:"
echo "1. Create a Personal Access Token at:"
echo "   https://github.com/settings/tokens"
echo "2. Update the remote URL with:"
echo "   git remote set-url origin https://YOUR_TOKEN@github.com/shubh1996/digital-wardrobe.git"
echo ""
read -p "Try to push now? (y/n): " should_push

if [ "$should_push" = "y" ]; then
    echo ""
    echo "Pushing to GitHub..."
    git push origin main
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ Successfully pushed to GitHub!"
        echo ""
        echo "📋 Next steps:"
        echo "1. Set up GitHub Secrets for auto-deployment"
        echo "2. See DEPLOYMENT_SETUP.md for detailed instructions"
    else
        echo ""
        echo "❌ Push failed. Please check your GitHub authentication."
        echo "See DEPLOYMENT_SETUP.md for authentication setup instructions."
    fi
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "📚 Documentation:"
echo "   - README.md - General project information"
echo "   - DEPLOYMENT_SETUP.md - Detailed deployment guide"
echo ""
echo "🚀 Quick commands:"
echo "   npm run dev    - Start development server"
echo "   npm run build  - Build for production"
echo "   firebase deploy - Deploy to Firebase"
echo ""
