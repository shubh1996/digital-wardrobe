# 🚀 Deployment Setup Guide

## Current Status ✅

Your Digital Wardrobe project is now **production-ready** with the following completed:

- ✅ Fixed all TypeScript compilation errors
- ✅ Updated `.gitignore` for Firebase deployment
- ✅ Created `.env.local.example` template
- ✅ Added GitHub Actions workflow for auto-deployment
- ✅ Updated comprehensive README with setup instructions
- ✅ Installed `firebase-tools` as dev dependency
- ✅ All changes committed to local git repository

## ⚠️ Next Steps Required

### 1. Push to GitHub

You need to authenticate with GitHub to push your code. Choose one of these methods:

#### Option A: Using Personal Access Token (Recommended)

1. **Create a Personal Access Token:**
   - Go to GitHub.com → Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Click "Generate new token (classic)"
   - Give it a name like "Digital Wardrobe"
   - Select scopes: `repo` (all), `workflow`
   - Click "Generate token" and **copy it immediately**

2. **Update Git Remote to use token:**
   ```bash
   cd /Users/shubh/Desktop/Projects/digital-wardrobe
   git remote set-url origin https://YOUR_TOKEN@github.com/shubh1996/digital-wardrobe.git
   ```
   Replace `YOUR_TOKEN` with the token you just created.

3. **Push to GitHub:**
   ```bash
   git push origin main
   ```

#### Option B: Using SSH (Alternative)

1. **Generate SSH key (if you don't have one):**
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```

2. **Add SSH key to GitHub:**
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```
   Copy the output and add it to GitHub → Settings → SSH and GPG keys → New SSH key

3. **Update Git Remote:**
   ```bash
   git remote set-url origin git@github.com:shubh1996/digital-wardrobe.git
   git push origin main
   ```

### 2. Set Up Firebase

#### Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select existing project
3. Follow the setup wizard

#### Enable Required Services

1. **Authentication:**
   - Go to Build → Authentication → Get Started
   - Enable "Email/Password" provider
   - Create your admin user: `admin@wardrobe.ai` with a password

2. **Firestore Database:**
   - Go to Build → Firestore Database → Create database
   - Start in **production mode** (we'll add rules later)
   - Choose a location close to your users

3. **Storage:**
   - Go to Build → Storage → Get Started
   - Start in **production mode**

#### Get Firebase Configuration

1. Go to Project Settings (gear icon) → General
2. Scroll to "Your apps" section
3. Click the web icon `</>` to add a web app
4. Register app with nickname "Digital Wardrobe"
5. Copy the configuration values

#### Create `.env.local` File

```bash
cd /Users/shubh/Desktop/Projects/digital-wardrobe
cp .env.local.example .env.local
```

Then edit `.env.local` and paste your Firebase config values:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
```

#### Initialize Firebase Hosting

```bash
npx firebase login
npx firebase init hosting
```

When prompted:
- **Use an existing project:** Select your Firebase project
- **What do you want to use as your public directory?** `.` (current directory)
- **Configure as a single-page app?** `Yes`
- **Set up automatic builds with GitHub?** `No` (we'll use our custom workflow)
- **File .next/server already exists. Overwrite?** `No`

This will create a `.firebaserc` file. Verify it contains:

```json
{
  "projects": {
    "default": "your-project-id"
  }
}
```

### 3. Test Locally

```bash
npm run dev
```

Visit http://localhost:3000 and verify:
- Login page works
- You can create the admin account
- Upload page is accessible

### 4. Set Up GitHub Actions for Auto-Deployment

#### Generate Firebase Service Account

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your Firebase project from the dropdown
3. Go to **IAM & Admin** → **Service Accounts**
4. Click **Create Service Account**
   - Name: `github-actions-deployer`
   - Description: `Service account for GitHub Actions to deploy to Firebase`
5. Click **Create and Continue**
6. Grant role: **Firebase Hosting Admin**
7. Click **Continue** → **Done**
8. Find your new service account in the list
9. Click the three dots → **Manage keys**
10. Click **Add Key** → **Create new key**
11. Choose **JSON** → **Create**
12. Save the downloaded JSON file securely

#### Add GitHub Secrets

1. Go to your GitHub repository: https://github.com/shubh1996/digital-wardrobe
2. Click **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret** for each:

   - **Name:** `FIREBASE_SERVICE_ACCOUNT`
     **Value:** Paste the **entire contents** of the JSON file you downloaded

   - **Name:** `NEXT_PUBLIC_FIREBASE_API_KEY`
     **Value:** Your Firebase API key

   - **Name:** `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
     **Value:** Your auth domain

   - **Name:** `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
     **Value:** Your project ID

   - **Name:** `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
     **Value:** Your storage bucket

   - **Name:** `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
     **Value:** Your sender ID

   - **Name:** `NEXT_PUBLIC_FIREBASE_APP_ID`
     **Value:** Your app ID

### 5. Deploy! 🎉

Once you've completed the above steps:

```bash
git add .firebaserc
git commit -m "Add Firebase configuration"
git push origin main
```

The GitHub Action will automatically:
1. Build your Next.js app
2. Deploy to Firebase Hosting
3. Your app will be live at: `https://your-project-id.web.app`

## 🔍 Troubleshooting

### Build fails locally

Make sure you have `.env.local` with valid Firebase credentials:
```bash
npm run build
```

### GitHub Action fails

1. Check the Actions tab in your GitHub repo
2. Verify all secrets are added correctly
3. Check that the Firebase service account has the right permissions

### Firebase deployment fails

```bash
# Test manual deployment
npm run build
npx firebase deploy
```

## 📝 Quick Reference Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Deploy manually
npx firebase deploy

# View Firebase projects
npx firebase projects:list

# View deployment history
npx firebase hosting:channel:list
```

## 🎯 What's Next?

After deployment, you can:

1. **Add Custom Domain:**
   - Firebase Console → Hosting → Add custom domain

2. **Set Up Firestore Security Rules:**
   - Edit `firestore.rules` to restrict access

3. **Add More Features:**
   - AI-powered outfit suggestions
   - Weather-based recommendations
   - Outfit history tracking

4. **Monitor Performance:**
   - Firebase Console → Performance
   - Set up Google Analytics

---

**Need Help?** Check the README.md for detailed documentation or create an issue on GitHub.
