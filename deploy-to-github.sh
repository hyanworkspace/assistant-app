#!/bin/bash

# Script to deploy Aegis-Omega System to GitHub
# Run this script from the assistant-app directory

set -e

echo "🚀 Deploying Aegis-Omega System to GitHub..."

# Initialize git repository if not already initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repository..."
    git init
fi

# Add all files
echo "📝 Staging files..."
git add .

# Check if there are changes to commit
if git diff --staged --quiet; then
    echo "ℹ️  No changes to commit."
else
    echo "💾 Committing changes..."
    git commit -m "Initial commit: Aegis-Omega System foundation

- Firebase initialization and configuration
- Google Antigravity Agent architecture (Gemini 3 Pro)
- User identity system (32yo INTJ)
- Metabolic module with weight target and half-marathon countdown
- Tailwind CSS dark theme setup
- TypeScript strict mode configuration"
fi

# Add remote if not exists
if ! git remote | grep -q "^origin$"; then
    echo "🔗 Adding remote repository (SSH)..."
    git remote add origin git@github.com:hyanworkspace/assistant-app.git
else
    echo "🔄 Updating remote to use SSH..."
    git remote set-url origin git@github.com:hyanworkspace/assistant-app.git
    echo "✅ Remote configured"
fi

# Push to GitHub
echo "⬆️  Pushing to GitHub..."
git branch -M main
git push -u origin main

echo "✅ Successfully deployed to GitHub!"
echo "🌐 Repository: https://github.com/hyanworkspace/assistant-app"
