#!/bin/bash

# GitHub Push Fix Script
# Run this after creating a new Personal Access Token

echo "🔧 Fixing GitHub Push..."
echo ""
echo "Step 1: Please create a new GitHub Personal Access Token"
echo "   Go to: https://github.com/settings/tokens"
echo "   Click 'Generate new token (classic)'"
echo "   Select scopes: repo, workflow"
echo "   Copy the token"
echo ""
read -p "Enter your new GitHub token: " TOKEN
echo ""

# Update remote URL
echo "Updating remote URL..."
git remote set-url origin https://${TOKEN}@github.com/shubh1996/digital-wardrobe.git

# Verify remote
echo "Remote URL updated!"
git remote -v

echo ""
echo "Attempting to push..."
git push -u origin main --force

echo ""
echo "✅ Done! Check if push was successful above."
